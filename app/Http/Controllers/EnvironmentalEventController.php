<?php

namespace App\Http\Controllers;

use App\Enums\OrganizationRole;
use App\Models\EnvironmentalEvent;
use App\Services\ActivityLogger;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class EnvironmentalEventController extends WorkspaceController
{
    public function index(Request $request): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'location_id' => ['nullable', 'integer', Rule::exists('locations', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organization->id))],
            'category' => ['nullable', 'string', 'max:80'],
            'status' => ['nullable', Rule::in(['recorded', 'resolved'])],
            'from_date' => ['nullable', 'date'],
            'to_date' => ['nullable', 'date', 'after_or_equal:from_date'],
            'per_page' => ['nullable', 'integer', 'between:1,100'],
        ]);

        $events = EnvironmentalEvent::query()
            ->forOrganization($organization->id)
            ->with(['location:id,name', 'creator:id,name'])
            ->when($filters['location_id'] ?? null, fn ($query, int $locationId) => $query->where('location_id', $locationId))
            ->when($filters['category'] ?? null, fn ($query, string $category) => $query->where('category', $category))
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['from_date'] ?? null, fn ($query, string $date) => $query->whereDate('started_at', '>=', $date))
            ->when($filters['to_date'] ?? null, fn ($query, string $date) => $query->whereDate('started_at', '<=', $date))
            ->when($filters['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('title', 'like', '%'.$search.'%')
                        ->orWhere('category', 'like', '%'.$search.'%')
                        ->orWhere('description', 'like', '%'.$search.'%')
                        ->orWhereHas('location', fn ($locationQuery) => $locationQuery->where('name', 'like', '%'.$search.'%'));
                });
            })
            ->orderByDesc('started_at')
            ->paginate($filters['per_page'] ?? 25);

        return response()->json($events);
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
        $this->ensureValidPeriod($validated['started_at'], $validated['ended_at'] ?? null);
        $event = EnvironmentalEvent::query()->create([
            ...$validated,
            'organization_id' => $organization->id,
            'created_by_id' => $request->user()->id,
            'severity' => $validated['severity'] ?? 'unspecified',
            'status' => 'recorded',
        ]);
        $activityLogger->record(
            $organization,
            $request->user(),
            'environmental_event.created',
            $event,
            'Recorded environmental event “'.$event->title.'”',
        );

        return response()->json(['data' => $event->load('location:id,name')], 201);
    }

    public function show(Request $request, int $environmentalEvent): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $event = EnvironmentalEvent::query()
            ->forOrganization($organization->id)
            ->with(['location:id,name', 'creator:id,name'])
            ->findOrFail($environmentalEvent);

        return response()->json(['data' => $event]);
    }

    public function update(
        Request $request,
        int $environmentalEvent,
        ActivityLogger $activityLogger,
    ): JsonResponse {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [
            OrganizationRole::Administrator,
            OrganizationRole::WeatherAnalyst,
        ]);
        $event = EnvironmentalEvent::query()
            ->forOrganization($organization->id)
            ->findOrFail($environmentalEvent);
        $validated = $request->validate($this->rules($organization->id, true));
        $this->ensureValidPeriod(
            $validated['started_at'] ?? $event->started_at,
            $validated['ended_at'] ?? $event->ended_at,
        );

        $fields = array_keys($validated);
        $before = $event->only($fields);
        $event->update($validated);
        $activityLogger->record(
            $organization,
            $request->user(),
            'environmental_event.updated',
            $event,
            'Updated environmental event “'.$event->title.'”',
            ['before' => $before, 'after' => $event->only($fields)],
        );

        return response()->json(['data' => $event->fresh()->load('location:id,name')]);
    }

    public function destroy(
        Request $request,
        int $environmentalEvent,
        ActivityLogger $activityLogger,
    ): JsonResponse {
        $organization = $this->currentOrganization($request);
        $this->authorizeWorkspaceRole($request, $organization, [OrganizationRole::Administrator]);
        $event = EnvironmentalEvent::query()
            ->forOrganization($organization->id)
            ->findOrFail($environmentalEvent);

        $activityLogger->record(
            $organization,
            $request->user(),
            'environmental_event.deleted',
            $event,
            'Removed environmental event “'.$event->title.'”',
        );
        $event->delete();

        return response()->json(['message' => 'Environmental event removed.']);
    }

    /**
     * @return array<string, array<mixed>>
     */
    private function rules(int $organizationId, bool $partial = false): array
    {
        $sometimes = $partial ? ['sometimes'] : [];

        return [
            'location_id' => [...$sometimes, 'nullable', 'integer', Rule::exists('locations', 'id')->where(fn (QueryBuilder $query) => $query->where('organization_id', $organizationId))],
            'title' => [...$sometimes, 'required', 'string', 'max:180'],
            'category' => [...$sometimes, 'required', 'string', 'max:80'],
            'description' => [...$sometimes, 'nullable', 'string', 'max:5000'],
            'severity' => [...($partial ? ['sometimes'] : []), 'nullable', Rule::in(['unspecified', 'low', 'moderate', 'high', 'extreme'])],
            'started_at' => [...$sometimes, 'required', 'date'],
            'ended_at' => [...$sometimes, 'nullable', 'date'],
            'source_name' => [...$sometimes, 'nullable', 'string', 'max:160'],
            'source_reference' => [...$sometimes, 'nullable', 'string', 'max:255'],
            'status' => [...($partial ? ['sometimes'] : []), Rule::in(['recorded', 'resolved'])],
        ];
    }

    private function ensureValidPeriod(mixed $startedAt, mixed $endedAt): void
    {
        if ($endedAt === null || Carbon::parse($endedAt)->greaterThanOrEqualTo(Carbon::parse($startedAt))) {
            return;
        }

        throw ValidationException::withMessages([
            'ended_at' => 'The end time must be on or after the start time.',
        ]);
    }
}
