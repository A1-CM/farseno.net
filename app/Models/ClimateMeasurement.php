<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ClimateMeasurement extends Model
{
    protected $fillable = [
        'organization_id',
        'climate_dataset_id',
        'location_id',
        'measured_at',
        'measurement_type',
        'value',
        'unit',
        'source_reference',
    ];

    protected function casts(): array
    {
        return [
            'measured_at' => 'datetime',
            'value' => 'decimal:5',
        ];
    }

    public function scopeForOrganization(Builder $query, int $organizationId): Builder
    {
        return $query->where('organization_id', $organizationId);
    }

    public function dataset(): BelongsTo
    {
        return $this->belongsTo(ClimateDataset::class, 'climate_dataset_id');
    }

    public function location(): BelongsTo
    {
        return $this->belongsTo(Location::class);
    }
}
