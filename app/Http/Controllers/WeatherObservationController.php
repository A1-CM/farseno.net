<?php

namespace App\Http\Controllers;

use App\Enums\OrganizationRole;
use App\Models\WeatherObservation;
use App\Services\ActivityLogger;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class WeatherObservationController extends WorkspaceController
{
    private const MEASUREMENT_FIELDS = [
        'temperature_c',
        'rainfall_mm',
        'wind_speed_mps',
        'wind_direction_degrees',
    ];

    public function index(Request $request): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'location_id' => ['nullable', 'integer', Rule::exists('locations', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'from_date' => ['nullable', 'date'],
            'to_date' => ['nullable', 'date', 'after_or_equal:from_date'],
            'review_status' => ['nullable', Rule::in(['pending', 'reviewed', 'approved'])],
            'per_page' => ['nullable', 'integer', 'between:1,100'],
        ]);

        $observations = WeatherObservation::query()
            ->forOrganization($organization->id)
            ->with(['location:id,name'])
            ->when($filters['location_id'] ?? null, fn ($query, int $locationId) => $query->where('location_id', $locationId))
            ->when($filters['from_date'] ?? null, fn ($query, string $date) => $query->whereDate('observed_at', '>=', $date))
            ->when($filters['to_date'] ?? null, fn ($query, string $date) => $query->whereDate('observed_at', '<=', $date))
            ->when($filters['review_status'] ?? null, fn ($query, string $status) => $query->where('review_status', $status))
            ->when($filters['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('source_name', 'like', '%'.$search.'%')
                        ->orWhere('notes', 'like', '%'.$search.'%')
                        ->orWhereHas('location', fn ($locationQuery) => $locationQuery->where('name', 'like', '%'.$search.'%'));
                });
            })
            ->orderByDesc('observed_at')
            ->paginate($filters['per_page'] ?? 25);

        return response()->json($observations);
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
        $this->ensureMeasurementProvided($validated);

        $observation = WeatherObservation::query()->create([
            ...$validated,
            'organization_id' => $organization->id,
            'created_by_id' => $request->user()->id,
            'review_status' => 'pending',
        ]);

        $activityLogger->record(
            $organization,
            $request->user(),
            'observation.created',
            $observation,
            'Recorded weather observation at '.$observation->location->name,
        );

        return response()->json(['data' => $observation->load('location:id,name')], 201);
    }

    public function show(Request $request, int $observation): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $record = WeatherObservation::query()
            ->forOrganization($organization->id)
            ->with(['location:id,name', 'creator:id,name', 'reviewer:id,name'])
            ->findOrFail($observation);

        return response()->json(['data' => $record]);
    }

    public function update(
        Request $request,
        int $observation,
        ActivityLogger $activityLogger,
    ): JsonResponse {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [
            OrganizationRole::Administrator,
            OrganizationRole::WeatherAnalyst,
        ]);

        $record = WeatherObservation::query()
            ->forOrganization($organization->id)
            ->findOrFail($observation);
        $validated = $request->validate($this->rules($organization->id, true));
        $measurements = array_intersect_key($record->getAttributes(), array_flip(self::MEASUREMENT_FIELDS));
        $this->ensureMeasurementProvided(array_merge($measurements, $validated));

        $changedFields = array_keys($validated);
        $before = $record->only($changedFields);

        if (isset($validated['review_status'])) {
            $validated['reviewed_by_id'] = $validated['review_status'] === 'pending' ? null : $request->user()->id;
            $validated['reviewed_at'] = $validated['review_status'] === 'pending' ? null : now();
            $changedFields = array_merge($changedFields, ['reviewed_by_id', 'reviewed_at']);
        }

        $record->update($validated);
        $activityLogger->record(
            $organization,
            $request->user(),
            'observation.updated',
            $record,
            'Updated weather observation at '.$record->location->name,
            ['before' => $before, 'after' => $record->only($changedFields)],
        );

        return response()->json(['data' => $record->fresh()->load('location:id,name')]);
    }

    public function destroy(
        Request $request,
        int $observation,
        ActivityLogger $activityLogger,
    ): JsonResponse {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [OrganizationRole::Administrator]);
        $record = WeatherObservation::query()
            ->forOrganization($organization->id)
            ->with('location:id,name')
            ->findOrFail($observation);

        $activityLogger->record(
            $organization,
            $request->user(),
            'observation.deleted',
            $record,
            'Removed weather observation at '.$record->location->name,
        );
        $record->delete();

        return response()->json(['message' => 'Weather observation removed.']);
    }

    /**
     * @return array<string, array<mixed>>
     */
    private function rules(int $organizationId, bool $partial = false): array
    {
        $sometimes = $partial ? ['sometimes'] : [];

        return [
            'location_id' => [...$sometimes, 'required', 'integer', Rule::exists('locations', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organizationId))],
            'observed_at' => [...$sometimes, 'required', 'date'],
            'temperature_c' => [...$sometimes, 'nullable', 'numeric', 'between:-100,70'],
            'rainfall_mm' => [...$sometimes, 'nullable', 'numeric', 'between:0,5000'],
            'wind_speed_mps' => [...$sometimes, 'nullable', 'numeric', 'between:0,200'],
            'wind_direction_degrees' => [...$sometimes, 'nullable', 'integer', 'between:0,359'],
            'source_name' => [...$sometimes, 'required', 'string', 'max:160'],
            'source_reference' => [...$sometimes, 'nullable', 'string', 'max:255'],
            'review_status' => [...($partial ? ['sometimes'] : []), Rule::in(['pending', 'reviewed', 'approved'])],
            'notes' => [...$sometimes, 'nullable', 'string', 'max:5000'],
        ];
    }

    /**
     * @param  array<string, mixed>  $values
     *
     * @throws ValidationException
     */
    private function ensureMeasurementProvided(array $values): void
    {
        foreach (self::MEASUREMENT_FIELDS as $field) {
            if (isset($values[$field]) && $values[$field] !== '') {
                return;
            }
        }

        throw ValidationException::withMessages([
            'temperature_c' => 'Enter at least one weather measurement.',
        ]);
    }
}
