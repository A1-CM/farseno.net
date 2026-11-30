<?php

namespace Tests\Feature;

use App\Models\ContactSubmission;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContactSubmissionTest extends TestCase
{
    use RefreshDatabase;

    public function test_contact_message_is_saved_with_recorded_consent(): void
    {
        $response = $this->postJson('/contact', [
            'name' => 'Ravi Researcher',
            'email' => 'ravi@example.org',
            'organization' => 'Coastal Research Group',
            'message' => 'We are looking to organize coastal rainfall observations.',
            'consent' => '1',
        ]);

        $response->assertCreated()
            ->assertJson(['message' => 'Thanks for reaching out. Your message has been received.']);

        $this->assertDatabaseHas('contact_submissions', [
            'email' => 'ravi@example.org',
            'organization' => 'Coastal Research Group',
            'status' => 'new',
        ]);

        $this->assertNotNull(ContactSubmission::query()->sole()->consent_at);
    }

    public function test_contact_message_requires_consent_and_a_valid_email(): void
    {
        $response = $this->postJson('/contact', [
            'name' => 'Ravi Researcher',
            'email' => 'invalid-email',
            'message' => 'We are looking to organize coastal rainfall observations.',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'consent']);

        $this->assertDatabaseCount('contact_submissions', 0);
    }

    public function test_honeypot_submission_is_accepted_without_storage(): void
    {
        $response = $this->postJson('/contact', ['website' => 'bot-filled-this']);

        $response->assertCreated();
        $this->assertDatabaseCount('contact_submissions', 0);
    }
}
