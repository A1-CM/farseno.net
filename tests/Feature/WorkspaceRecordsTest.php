<?php

namespace Tests\Feature;

use App\Models\ActivityEntry;
use App\Models\ClimateDataset;
use App\Models\Location;
use App\Models\Organization;
use App\Models\User;
use App\Models\WeatherObservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WorkspaceRecordsTest extends TestCase
{
    use RefreshDatabase;

    public function test_researcher_can_record_an_observation_for_an_owned_location(): void
    {
        [$user, $organization, $location] = $this->userOrganizationAndLocation('researcher');

        $this->actingAs($user)->postJson('/workspace/observations', [
            'location_id' => $location->id,
            'observed_at' => '2026-06-14T09:30:00+05:30',
            'temperature_c' => 28.6,
            'rainfall_mm' => 12.4,
            'source_name' => 'Field station log',
        ])->assertCreated()->assertJsonPath('data.review_status', 'pending');

        $this->assertDatabaseHas('weather_observations', [
            'organization_id' => $organization->id,
            'location_id' => $location->id,
            'created_by_id' => $user->id,
            'source_name' => 'Field station log',
        ]);
        $this->assertDatabaseHas('activity_entries', ['event' => 'observation.created']);
    }

    public function test_observation_requires_at_least_one_measurement(): void
    {
        [$user, , $location] = $this->userOrganizationAndLocation('researcher');

        $this->actingAs($user)->postJson('/workspace/observations', [
            'location_id' => $location->id,
            'observed_at' => '2026-06-14T09:30:00+05:30',
            'source_name' => 'Field station log',
        ])->assertUnprocessable()->assertJsonValidationErrors(['temperature_c']);

        $this->assertDatabaseCount('weather_observations', 0);
    }

    public function test_observation_cannot_reference_another_organizations_location(): void
    {
        [$user] = $this->userOrganizationAndLocation('researcher');
        [, , $foreignLocation] = $this->userOrganizationAndLocation('researcher');

        $this->actingAs($user)->postJson('/workspace/observations', [
            'location_id' => $foreignLocation->id,
            'observed_at' => '2026-06-14T09:30:00+05:30',
            'temperature_c' => 28.6,
            'source_name' => 'Field station log',
        ])->assertUnprocessable()->assertJsonValidationErrors(['location_id']);
    }

    public function test_analyst_can_review_but_researcher_cannot_change_an_observation(): void
    {
        [, $organization, $location] = $this->userOrganizationAndLocation('researcher');
        $analyst = User::factory()->create();
        $organization->users()->attach($analyst->id, ['role' => 'weather_analyst']);
        $researcher = $organization->users()->wherePivot('role', 'researcher')->firstOrFail();
        $observation = WeatherObservation::query()->create([
            'organization_id' => $organization->id,
            'location_id' => $location->id,
            'created_by_id' => $researcher->id,
            'observed_at' => '2026-06-14 09:30:00',
            'temperature_c' => 28.6,
            'source_name' => 'Field station log',
        ]);

        $this->actingAs($analyst)->patchJson('/workspace/observations/'.$observation->id, [
            'review_status' => 'approved',
        ])->assertOk()->assertJsonPath('data.review_status', 'approved');

        $observation->refresh();
        $this->assertSame($analyst->id, $observation->reviewed_by_id);
        $this->assertNotNull($observation->reviewed_at);

        $this->actingAs($researcher)->patchJson('/workspace/observations/'.$observation->id, [
            'notes' => 'Not allowed to edit.',
        ])->assertForbidden();
    }

    public function test_forecast_records_require_a_valid_period_and_preserve_the_source(): void
    {
        [$user, $organization, $location] = $this->userOrganizationAndLocation('researcher');

        $this->actingAs($user)->postJson('/workspace/forecasts', [
            'location_id' => $location->id,
            'title' => 'June outlook from partner service',
            'period_start' => '2026-06-14T00:00:00Z',
            'period_end' => '2026-06-18T00:00:00Z',
            'source_name' => 'Partner forecast bulletin',
            'summary' => 'The source bulletin describes a period of unsettled conditions.',
        ])->assertCreated()->assertJsonPath('data.status', 'draft');

        $this->assertDatabaseHas('forecast_records', [
            'organization_id' => $organization->id,
            'source_name' => 'Partner forecast bulletin',
            'status' => 'draft',
        ]);

        $this->actingAs($user)->postJson('/workspace/forecasts', [
            'location_id' => $location->id,
            'title' => 'Invalid range',
            'period_start' => '2026-06-18T00:00:00Z',
            'period_end' => '2026-06-14T00:00:00Z',
            'source_name' => 'Partner forecast bulletin',
            'summary' => 'This range is invalid.',
        ])->assertUnprocessable()->assertJsonValidationErrors(['period_end']);
    }

    public function test_climate_measurements_cannot_cross_dataset_or_location_boundaries(): void
    {
        [$user, $organization, $location] = $this->userOrganizationAndLocation('researcher');
        $dataset = ClimateDataset::query()->create([
            'organization_id' => $organization->id,
            'name' => 'Coastal monthly rainfall',
            'source_name' => 'Research archive',
        ]);
        [, $otherOrganization, $foreignLocation] = $this->userOrganizationAndLocation('researcher');
        $foreignDataset = ClimateDataset::query()->create([
            'organization_id' => $otherOrganization->id,
            'name' => 'Another organization dataset',
            'source_name' => 'Research archive',
        ]);

        $this->actingAs($user)->postJson('/workspace/climate-measurements', [
            'dataset_id' => $dataset->id,
            'location_id' => $location->id,
            'measured_at' => '2026-06-14',
            'measurement_type' => 'precipitation',
            'value' => 18.25,
            'unit' => 'mm',
        ])->assertCreated();

        $this->assertDatabaseHas('climate_measurements', [
            'organization_id' => $organization->id,
            'climate_dataset_id' => $dataset->id,
            'location_id' => $location->id,
        ]);

        $this->actingAs($user)->postJson('/workspace/climate-measurements', [
            'dataset_id' => $foreignDataset->id,
            'location_id' => $foreignLocation->id,
            'measured_at' => '2026-06-14',
            'measurement_type' => 'precipitation',
            'value' => 18.25,
            'unit' => 'mm',
        ])->assertUnprocessable()->assertJsonValidationErrors(['dataset_id', 'location_id']);

        $this->assertDatabaseCount('climate_measurements', 1);
    }

    public function test_environmental_event_is_scoped_and_audited(): void
    {
        [$user, $organization, $location] = $this->userOrganizationAndLocation('researcher');

        $this->actingAs($user)->postJson('/workspace/environmental-events', [
            'location_id' => $location->id,
            'title' => 'Coastal flooding observation',
            'category' => 'flooding',
            'description' => 'Water reached the lower access road.',
            'severity' => 'moderate',
            'started_at' => '2026-06-14T09:00:00+05:30',
            'source_name' => 'Field report',
        ])->assertCreated()->assertJsonPath('data.status', 'recorded');

        $this->assertDatabaseHas('environmental_events', [
            'organization_id' => $organization->id,
            'location_id' => $location->id,
            'title' => 'Coastal flooding observation',
        ]);
        $this->assertDatabaseHas('activity_entries', ['event' => 'environmental_event.created']);
    }

    public function test_workspace_overview_and_activity_only_show_the_active_organizations_data(): void
    {
        [$user, $organization, $location] = $this->userOrganizationAndLocation('researcher');
        $observation = WeatherObservation::query()->create([
            'organization_id' => $organization->id,
            'location_id' => $location->id,
            'created_by_id' => $user->id,
            'observed_at' => '2026-06-14 09:30:00',
            'temperature_c' => 28.6,
            'source_name' => 'Field station log',
        ]);
        ActivityEntry::query()->create([
            'organization_id' => $organization->id,
            'actor_id' => $user->id,
            'event' => 'observation.created',
            'subject_type' => WeatherObservation::class,
            'subject_id' => $observation->id,
            'summary' => 'Added an observation',
            'occurred_at' => now(),
        ]);
        [, $otherOrganization, $otherLocation] = $this->userOrganizationAndLocation('researcher');
        WeatherObservation::query()->create([
            'organization_id' => $otherOrganization->id,
            'location_id' => $otherLocation->id,
            'observed_at' => '2026-06-14 09:30:00',
            'temperature_c' => 16.2,
            'source_name' => 'Other workspace',
        ]);

        $this->actingAs($user)->getJson('/workspace/overview')
            ->assertOk()
            ->assertJsonPath('data.organization', $organization->name)
            ->assertJsonPath('data.counts.locations', 1)
            ->assertJsonPath('data.counts.observations', 1)
            ->assertJsonCount(1, 'data.recent_observations');

        $this->actingAs($user)->getJson('/workspace/overview?location_id='.$location->id.'&from_date=2026-06-14&to_date=2026-06-14')
            ->assertOk()
            ->assertJsonCount(1, 'data.trend')
            ->assertJsonPath('data.trend.0.record_date', '2026-06-14');

        $this->actingAs($user)->getJson('/workspace/overview?location_id='.$otherLocation->id)
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['location_id']);

        $this->actingAs($user)->getJson('/workspace/activity')
            ->assertOk()
            ->assertJsonPath('data.0.summary', 'Added an observation')
            ->assertJsonCount(1, 'data');
    }

    /**
     * @return array{User, Organization, Location}
     */
    private function userOrganizationAndLocation(string $role): array
    {
        $user = User::factory()->create();
        $organization = Organization::query()->create([
            'name' => 'Climate Research Group',
            'slug' => 'climate-research-group-'.$user->id,
        ]);
        $organization->users()->attach($user->id, ['role' => $role]);
        $location = Location::query()->create([
            'organization_id' => $organization->id,
            'name' => 'Matara Coast',
            'category' => 'coastal',
        ]);

        return [$user, $organization, $location];
    }
}
