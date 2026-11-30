<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class ClimateDataset extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'organization_id',
        'created_by_id',
        'name',
        'description',
        'source_name',
        'source_reference',
        'period_start',
        'period_end',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'period_start' => 'date',
            'period_end' => 'date',
        ];
    }

    public function scopeForOrganization(Builder $query, int $organizationId): Builder
    {
        return $query->where('organization_id', $organizationId);
    }

    public function measurements(): HasMany
    {
        return $this->hasMany(ClimateMeasurement::class);
    }
}
