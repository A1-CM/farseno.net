<?php

namespace App\Http\Controllers;

use App\Enums\OrganizationRole;
use App\Models\ClimateDataset;
use App\Models\ClimateMeasurement;
use App\Services\ActivityLogger;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ClimateDataController extends WorkspaceController
{
    public function datasets(Request $request): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::in(['catalogued', 'ready', 'archived'])],
            'per_page' => ['nullable', 'integer', 'between:1,100'],
        ]);

        $datasets = ClimateDataset::query()
            ->forOrganization($organization->id)
            ->withCount('measurements')
            ->when($filters['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('name', 'like', '%'.$search.'%')
                        ->orWhere('source_name', 'like', '%'.$search.'%')
                        ->orWhere('description', 'like', '%'.$search.'%');
                });
            })
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->orderBy('name')
            ->paginate($filters['per_page'] ?? 25);

        return response()->json($datasets);
    }

    public function storeDataset(Request $request, ActivityLogger $activityLogger): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [
            OrganizationRole::Administrator,
            OrganizationRole::WeatherAnalyst,
            OrganizationRole::Researcher,
        ]);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:180', Rule::unique('climate_datasets', 'name')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'description' => ['nullable', 'string', 'max:5000'],
            'source_name' => ['required', 'string', 'max:160'],
            'source_reference' => ['nullable', 'string', 'max:255'],
            'period_start' => ['nullable', 'date'],
            'period_end' => ['nullable', 'date'],
        ]);

        if (($validated['period_start'] ?? null) && ($validated['period_end'] ?? null) && $validated['period_end'] < $validated['period_start']) {
            return response()->json(['message' => 'The dataset end date must be on or after its start date.'], 422);
        }

        $dataset = ClimateDataset::query()->create([
            ...$validated,
            'organization_id' => $organization->id,
            'created_by_id' => $request->user()->id,
            'status' => 'catalogued',
        ]);
        $activityLogger->record(
            $organization,
            $request->user(),
            'climate_dataset.created',
            $dataset,
            'Catalogued climate dataset “'.$dataset->name.'”',
        );

        return response()->json(['data' => $dataset], 201);
    }

    public function measurements(Request $request): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $filters = $request->validate([
            'dataset_id' => ['nullable', 'integer', Rule::exists('climate_datasets', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'location_id' => ['nullable', 'integer', Rule::exists('locations', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'measurement_type' => ['nullable', 'string', 'max:80'],
            'from_date' => ['nullable', 'date'],
            'to_date' => ['nullable', 'date', 'after_or_equal:from_date'],
            'per_page' => ['nullable', 'integer', 'between:1,100'],
        ]);

        $measurements = ClimateMeasurement::query()
            ->forOrganization($organization->id)
            ->with(['dataset:id,name,source_name', 'location:id,name'])
            ->when($filters['dataset_id'] ?? null, fn ($query, int $datasetId) => $query->where('climate_dataset_id', $datasetId))
            ->when($filters['location_id'] ?? null, fn ($query, int $locationId) => $query->where('location_id', $locationId))
            ->when($filters['measurement_type'] ?? null, fn ($query, string $type) => $query->where('measurement_type', $type))
            ->when($filters['from_date'] ?? null, fn ($query, string $date) => $query->whereDate('measured_at', '>=', $date))
            ->when($filters['to_date'] ?? null, fn ($query, string $date) => $query->whereDate('measured_at', '<=', $date))
            ->orderByDesc('measured_at')
            ->paginate($filters['per_page'] ?? 25);

        return response()->json($measurements);
    }

    public function storeMeasurement(Request $request, ActivityLogger $activityLogger): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [
            OrganizationRole::Administrator,
            OrganizationRole::WeatherAnalyst,
            OrganizationRole::Researcher,
        ]);

        $validated = $request->validate([
            'dataset_id' => ['required', 'integer', Rule::exists('climate_datasets', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'location_id' => ['nullable', 'integer', Rule::exists('locations', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'measured_at' => ['required', 'date'],
            'measurement_type' => ['required', Rule::in(['temperature_mean', 'temperature_min', 'temperature_max', 'precipitation', 'wind_speed', 'wind_direction', 'relative_humidity', 'sea_level_pressure', 'other'])],
            'value' => ['required', 'numeric', 'between:-1000000,1000000'],
            'unit' => ['required', 'string', 'max:32'],
            'source_reference' => ['nullable', 'string', 'max:255'],
        ]);

        $dataset = ClimateDataset::query()
            ->forOrganization($organization->id)
            ->findOrFail($validated['dataset_id']);
        $measurement = ClimateMeasurement::query()->create([
            ...$validated,
            'organization_id' => $organization->id,
            'climate_dataset_id' => $dataset->id,
            'source_reference' => $validated['source_reference'] ?? $dataset->source_reference,
        ]);
        $activityLogger->record(
            $organization,
            $request->user(),
            'climate_measurement.created',
            $measurement,
            'Added '.$measurement->measurement_type.' measurement to “'.$dataset->name.'”',
        );

        return response()->json(['data' => $measurement->load(['dataset:id,name', 'location:id,name'])], 201);
    }
}
