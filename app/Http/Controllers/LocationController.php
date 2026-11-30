<?php

namespace App\Http\Controllers;

use App\Enums\OrganizationRole;
use App\Models\Location;
use App\Services\ActivityLogger;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class LocationController extends WorkspaceController
{
    public function index(Request $request): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:80'],
            'status' => ['nullable', Rule::in(['active', 'inactive'])],
            'per_page' => ['nullable', 'integer', 'between:1,100'],
        ]);

        $locations = Location::query()
            ->forOrganization($organization->id)
            ->withCount(['observations', 'forecasts', 'environmentalEvents'])
            ->when($filters['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('name', 'like', '%'.$search.'%')
                        ->orWhere('description', 'like', '%'.$search.'%');
                });
            })
            ->when($filters['category'] ?? null, fn ($query, string $category) => $query->where('category', $category))
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->orderBy('name')
            ->paginate($filters['per_page'] ?? 25);

        return response()->json($locations);
    }

    public function store(Request $request, ActivityLogger $activityLogger): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [
            OrganizationRole::Administrator,
            OrganizationRole::WeatherAnalyst,
            OrganizationRole::Researcher,
        ]);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:160', Rule::unique('locations', 'name')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'category' => ['required', 'string', 'max:80'],
            'description' => ['nullable', 'string', 'max:5000'],
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
            'timezone' => ['nullable', 'timezone'],
            'status' => ['nullable', Rule::in(['active', 'inactive'])],
        ]);

        $location = Location::query()->create([
            ...$validated,
            'organization_id' => $organization->id,
            'created_by_id' => $request->user()->id,
            'status' => $validated['status'] ?? 'active',
        ]);

        $activityLogger->record($organization, $request->user(), 'location.created', $location, 'Added location '.$location->name);

        return response()->json(['data' => $location], 201);
    }

    public function show(Request $request, int $location): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $record = Location::query()
            ->forOrganization($organization->id)
            ->withCount(['observations', 'forecasts', 'environmentalEvents'])
            ->findOrFail($location);

        return response()->json(['data' => $record]);
    }

    public function update(Request $request, int $location, ActivityLogger $activityLogger): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [
            OrganizationRole::Administrator,
            OrganizationRole::WeatherAnalyst,
        ]);

        $record = $this->locationInOrganization($organization, $location);
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:160', Rule::unique('locations', 'name')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))->ignore($record->id)],
            'category' => ['sometimes', 'required', 'string', 'max:80'],
            'description' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'latitude' => ['sometimes', 'nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['sometimes', 'nullable', 'numeric', 'between:-180,180'],
            'timezone' => ['sometimes', 'nullable', 'timezone'],
            'status' => ['sometimes', 'required', Rule::in(['active', 'inactive'])],
        ]);

        $original = $record->only(array_keys($validated));
        $record->update($validated);
        $activityLogger->record(
            $organization,
            $request->user(),
            'location.updated',
            $record,
            'Updated location '.$record->name,
            ['before' => $original, 'after' => $record->only(array_keys($validated))],
        );

        return response()->json(['data' => $record->fresh()]);
    }

    public function destroy(Request $request, int $location, ActivityLogger $activityLogger): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [OrganizationRole::Administrator]);
        $record = $this->locationInOrganization($organization, $location);

        abort_if(
            $record->observations()->exists() || $record->forecasts()->exists() || $record->environmentalEvents()->exists(),
            409,
            'Locations with weather records cannot be removed. Mark the location inactive instead.',
        );

        $activityLogger->record($organization, $request->user(), 'location.deleted', $record, 'Removed location '.$record->name);
        $record->delete();

        return response()->json(['message' => 'Location removed.']);
    }
}
