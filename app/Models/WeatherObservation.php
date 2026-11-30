<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class WeatherObservation extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'organization_id',
        'location_id',
        'created_by_id',
        'reviewed_by_id',
        'observed_at',
        'temperature_c',
        'rainfall_mm',
        'wind_speed_mps',
        'wind_direction_degrees',
        'source_name',
        'source_reference',
        'review_status',
        'notes',
        'reviewed_at',
    ];

    protected function casts(): array
    {
        return [
            'observed_at' => 'datetime',
            'reviewed_at' => 'datetime',
            'temperature_c' => 'decimal:3',
            'rainfall_mm' => 'decimal:3',
            'wind_speed_mps' => 'decimal:3',
        ];
    }

    public function scopeForOrganization(Builder $query, int $organizationId): Builder
    {
        return $query->where('organization_id', $organizationId);
    }

    public function location(): BelongsTo
    {
        return $this->belongsTo(Location::class);
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by_id');
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by_id');
    }
}
