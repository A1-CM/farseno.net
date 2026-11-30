<?php

namespace Tests\Feature;

use App\Models\Organization;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_is_closed_by_default(): void
    {
        $response = $this->postJson('/register', [
            'name' => 'Ravi Researcher',
            'email' => 'ravi@example.org',
            'organization' => 'Coastal Research Group',
            'password' => 'Password-Long-2026',
            'password_confirmation' => 'Password-Long-2026',
            'consent' => '1',
        ]);

        $response->assertForbidden();
        $this->assertDatabaseCount('users', 0);
    }

    public function test_registration_creates_an_organization_administrator(): void
    {
        Config::set('farseno.registration_enabled', true);

        $response = $this->postJson('/register', [
            'name' => 'Ravi Researcher',
            'email' => 'Ravi@Example.org',
            'organization' => 'Coastal Research Group',
            'password' => 'Password-Long-2026',
            'password_confirmation' => 'Password-Long-2026',
            'consent' => '1',
        ]);

        $response->assertCreated()->assertJson(['redirect' => '/dashboard']);

        $user = User::query()->sole();
        $this->assertSame('ravi@example.org', $user->email);
        $this->assertAuthenticatedAs($user);
        $this->assertDatabaseHas('organizations', ['name' => 'Coastal Research Group']);
        $this->assertDatabaseHas('organization_user', [
            'user_id' => $user->id,
            'role' => 'administrator',
        ]);
    }

    public function test_user_can_sign_in_and_sign_out(): void
    {
        $user = User::query()->create([
            'name' => 'Ravi Researcher',
            'email' => 'ravi@example.org',
            'password' => Hash::make('Password-Long-2026'),
        ]);

        $this->postJson('/login', [
            'email' => 'RAVI@example.org',
            'password' => 'Password-Long-2026',
        ])->assertOk()->assertJson(['redirect' => '/dashboard']);

        $this->assertAuthenticatedAs($user);
        $this->get('/dashboard')->assertOk();

        $this->post('/logout')->assertRedirect('/');
        $this->assertGuest();
        $this->get('/dashboard')->assertRedirect('/login');
    }

    public function test_authenticated_session_returns_organization_context(): void
    {
        $user = User::query()->create([
            'name' => 'Ravi Researcher',
            'email' => 'ravi@example.org',
            'password' => Hash::make('Password-Long-2026'),
        ]);
        $organization = Organization::query()->create([
            'name' => 'Coastal Research Group',
            'slug' => 'coastal-research-group',
        ]);
        $user->organizations()->attach($organization->id, ['role' => 'administrator']);

        $this->actingAs($user)
            ->getJson('/session')
            ->assertOk()
            ->assertJsonPath('user.organization', 'Coastal Research Group');
    }
}
