<?php

namespace App\Services;

use App\Models\ActivityEntry;
use App\Models\Organization;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class ActivityLogger
{
    /**
     * @param  array<string, mixed>|null  $changes
     */
    public function record(
        Organization $organization,
        ?User $actor,
        string $event,
        Model $subject,
        string $summary,
        ?array $changes = null,
    ): ActivityEntry {
        return ActivityEntry::query()->create([
            'organization_id' => $organization->id,
            'actor_id' => $actor?->id,
            'event' => $event,
            'subject_type' => $subject->getMorphClass(),
            'subject_id' => $subject->getKey(),
            'summary' => $summary,
            'changes' => $changes,
            'occurred_at' => now(),
        ]);
    }
}
