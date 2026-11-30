<?php

namespace App\Http\Controllers;

use App\Models\ActivityEntry;
use App\Models\ClimateDataset;
use App\Models\EnvironmentalEvent;
use App\Models\ForecastRecord;
use App\Models\Location;
use App\Models\WeatherObservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WorkspaceOverviewController extends WorkspaceController
{
    public function show(Request $request): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $organizationId = $organization->id;

        return response()->json([
            'data' => [
                'organization' => $organization->name,
                'counts' => [
                    'locations' => Location::query()->forOrganization($organizationId)->where('status', 'active')->count(),
                    'observations' => WeatherObservation::query()->forOrganization($organizationId)->count(),
                    'forecasts' => ForecastRecord::query()->forOrganization($organizationId)->count(),
                    'datasets' => ClimateDataset::query()->forOrganization($organizationId)->count(),
                    'events' => EnvironmentalEvent::query()->forOrganization($organizationId)->where('status', 'recorded')->count(),
                ],
                'recent_observations' => WeatherObservation::query()
                    ->forOrganization($organizationId)
                    ->with('location:id,name')
                    ->orderByDesc('observed_at')
                    ->limit(5)
                    ->get(['id', 'location_id', 'observed_at', 'temperature_c', 'rainfall_mm', 'review_status', 'source_name']),
                'recent_events' => EnvironmentalEvent::query()
                    ->forOrganization($organizationId)
                    ->with('location:id,name')
                    ->orderByDesc('started_at')
                    ->limit(3)
                    ->get(['id', 'location_id', 'title', 'category', 'severity', 'started_at', 'status']),
            ],
        ]);
    }

    public function activity(Request $request): JsonResponse
    {
        $organization = $this->currentOrganization($request);
        $filters = $request->validate([
            'per_page' => ['nullable', 'integer', 'between:1,100'],
            'event' => ['nullable', 'string', 'max:80'],
        ]);

        $entries = ActivityEntry::query()
            ->where('organization_id', $organization->id)
            ->with('actor:id,name')
            ->when($filters['event'] ?? null, fn ($query, string $event) => $query->where('event', $event))
            ->orderByDesc('occurred_at')
            ->paginate($filters['per_page'] ?? 25);

        return response()->json($entries);
    }
}
