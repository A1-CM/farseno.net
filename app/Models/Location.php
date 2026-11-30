<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Location extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'organization_id',
        'created_by_id',
        'name',
        'category',
        'description',
        'latitude',
        'longitude',
        'timezone',
        'status',
    ];

    public function scopeForOrganization(Builder $query, int $organizationId): Builder
    {
        return $query->where('organization_id', $organizationId);
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    public function observations(): HasMany
    {
        return $this->hasMany(WeatherObservation::class);
    }

    public function forecasts(): HasMany
    {
        return $this->hasMany(ForecastRecord::class);
    }

    public function environmentalEvents(): HasMany
    {
        return $this->hasMany(EnvironmentalEvent::class);
    }
}
