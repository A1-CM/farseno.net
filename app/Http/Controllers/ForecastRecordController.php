<?php

namespace App\Http\Controllers;

use App\Enums\OrganizationRole;
use App\Models\ForecastRecord;
use App\Services\ActivityLogger;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class ForecastRecordController extends WorkspaceController
{
    public function index(Request $request): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'location_id' => ['nullable', 'integer', Rule::exists('locations', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'from_date' => ['nullable', 'date'],
            'to_date' => ['nullable', 'date', 'after_or_equal:from_date'],
            'status' => ['nullable', Rule::in(['draft', 'reviewed', 'archived'])],
            'per_page' => ['nullable', 'integer', 'between:1,100'],
        ]);

        $records = ForecastRecord::query()
            ->forOrganization($organization->id)
            ->with(['location:id,name', 'creator:id,name'])
            ->when($filters['location_id'] ?? null, fn ($query, int $locationId) => $query->where('location_id', $locationId))
            ->when($filters['from_date'] ?? null, fn ($query, string $date) => $query->whereDate('period_start', '>=', $date))
            ->when($filters['to_date'] ?? null, fn ($query, string $date) => $query->whereDate('period_end', '<=', $date))
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('title', 'like', '%'.$search.'%')
                        ->orWhere('source_name', 'like', '%'.$search.'%')
                        ->orWhere('summary', 'like', '%'.$search.'%')
                        ->orWhereHas('location', fn ($locationQuery) => $locationQuery->where('name', 'like', '%'.$search.'%'));
                });
            })
            ->orderByDesc('period_start')
            ->paginate($filters['per_page'] ?? 25);

        return response()->json($records);
    }

    public function store(Request $request, ActivityLogger $activityLogger): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [
            OrganizationRole::Administrator,
            OrganizationRole::WeatherAnalyst,
            OrganizationRole::Researcher,
        ]);

        $validated = $request->validate($this->rules($organization->id));
        $this->ensureValidPeriod($validated['period_start'], $validated['period_end']);
        $record = ForecastRecord::query()->create([
            ...$validated,
            'organization_id' => $organization->id,
            'created_by_id' => $request->user()->id,
            'status' => 'draft',
        ]);

        $activityLogger->record(
            $organization,
            $request->user(),
            'forecast.created',
            $record,
            'Added forecast record “'.$record->title.'” for '.$record->location->name,
        );

        return response()->json(['data' => $record->load('location:id,name')], 201);
    }

    public function show(Request $request, int $forecastRecord): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $record = ForecastRecord::query()
            ->forOrganization($organization->id)
            ->with(['location:id,name', 'creator:id,name'])
            ->findOrFail($forecastRecord);

        return response()->json(['data' => $record]);
    }

    public function update(
        Request $request,
        int $forecastRecord,
        ActivityLogger $activityLogger,
    ): JsonResponse {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [
            OrganizationRole::Administrator,
            OrganizationRole::WeatherAnalyst,
        ]);
        $record = ForecastRecord::query()
            ->forOrganization($organization->id)
            ->findOrFail($forecastRecord);
        $validated = $request->validate($this->rules($organization->id, true));
        $this->ensureValidPeriod(
            $validated['period_start'] ?? $record->period_start,
            $validated['period_end'] ?? $record->period_end,
        );

        $fields = array_keys($validated);
        $before = $record->only($fields);
        $record->update($validated);
        $activityLogger->record(
            $organization,
            $request->user(),
            'forecast.updated',
            $record,
            'Updated forecast record “'.$record->title.'”',
            ['before' => $before, 'after' => $record->only($fields)],
        );

        return response()->json(['data' => $record->fresh()->load('location:id,name')]);
    }

    public function destroy(
        Request $request,
        int $forecastRecord,
        ActivityLogger $activityLogger,
    ): JsonResponse {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [OrganizationRole::Administrator]);
        $record = ForecastRecord::query()
            ->forOrganization($organization->id)
            ->findOrFail($forecastRecord);

        $activityLogger->record(
            $organization,
            $request->user(),
            'forecast.deleted',
            $record,
            'Removed forecast record “'.$record->title.'”',
        );
        $record->delete();

        return response()->json(['message' => 'Forecast record removed.']);
    }

    /**
     * @return array<string, array<mixed>>
     */
    private function rules(int $organizationId, bool $partial = false): array
    {
        $sometimes = $partial ? ['sometimes'] : [];

        return [
            'location_id' => [...$sometimes, 'required', 'integer', Rule::exists('locations', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organizationId))],
            'title' => [...$sometimes, 'required', 'string', 'max:180'],
            'period_start' => [...$sometimes, 'required', 'date'],
            'period_end' => [...$sometimes, 'required', 'date'],
            'source_name' => [...$sometimes, 'required', 'string', 'max:160'],
            'source_reference' => [...$sometimes, 'nullable', 'string', 'max:255'],
            'summary' => [...$sometimes, 'required', 'string', 'max:10000'],
            'notes' => [...$sometimes, 'nullable', 'string', 'max:5000'],
            'status' => [...($partial ? ['sometimes'] : []), Rule::in(['draft', 'reviewed', 'archived'])],
        ];
    }

    private function ensureValidPeriod(mixed $periodStart, mixed $periodEnd): void
    {
        if (Carbon::parse($periodEnd)->greaterThan(Carbon::parse($periodStart))) {
            return;
        }

        throw ValidationException::withMessages([
            'period_end' => 'The forecast period must end after it starts.',
        ]);
    }
}
