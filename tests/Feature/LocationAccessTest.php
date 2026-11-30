<?php

namespace Tests\Feature;

use App\Models\Location;
use App\Models\Organization;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LocationAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_researcher_can_add_a_location_to_their_organization(): void
    {
        [$user, $organization] = $this->userWithRole('researcher');

        $response = $this->actingAs($user)->postJson('/workspace/locations', [
            'name' => 'Matara Coast',
            'category' => 'coastal',
            'description' => 'Coastal monitoring point.',
            'latitude' => 5.9549,
            'longitude' => 80.5540,
            'timezone' => 'Asia/Colombo',
        ]);

        $response->assertCreated()->assertJsonPath('data.name', 'Matara Coast');
        $this->assertDatabaseHas('locations', [
            'organization_id' => $organization->id,
            'name' => 'Matara Coast',
            'created_by_id' => $user->id,
        ]);
        $this->assertDatabaseHas('activity_entries', [
            'organization_id' => $organization->id,
            'event' => 'location.created',
        ]);
    }

    public function test_viewer_can_read_locations_but_cannot_create_them(): void
    {
        [$user, $organization] = $this->userWithRole('viewer');
        Location::query()->create([
            'organization_id' => $organization->id,
            'name' => 'Matara Coast',
            'category' => 'coastal',
        ]);

        $this->actingAs($user)
            ->getJson('/workspace/locations')
            ->assertOk()
            ->assertJsonPath('data.0.name', 'Matara Coast');

        $this->postJson('/workspace/locations', [
            'name' => 'New location',
            'category' => 'monitoring',
        ])->assertForbidden();
    }

    public function test_location_records_from_another_organization_are_not_visible(): void
    {
        [$user] = $this->userWithRole('administrator');
        [, $otherOrganization] = $this->userWithRole('administrator');
        $foreignLocation = Location::query()->create([
            'organization_id' => $otherOrganization->id,
            'name' => 'Private station',
            'category' => 'monitoring',
        ]);

        $this->actingAs($user)
            ->getJson('/workspace/locations/'.$foreignLocation->id)
            ->assertNotFound();
    }

    public function test_location_coordinates_are_validated(): void
    {
        [$user] = $this->userWithRole('researcher');

        $this->actingAs($user)
            ->postJson('/workspace/locations', [
                'name' => 'Impossible location',
                'category' => 'monitoring',
                'latitude' => 95,
                'longitude' => 220,
            ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['latitude', 'longitude']);
    }

    /**
     * @return array{User, Organization}
     */
    private function userWithRole(string $role): array
    {
        $user = User::factory()->create();
        $organization = Organization::query()->create([
            'name' => 'Climate Research Group',
            'slug' => 'climate-research-group-'.$user->id,
        ]);
        $user->organizations()->attach($organization->id, ['role' => $role]);

        return [$user, $organization];
    }
}
