<?php

namespace Database\Seeders;

use App\Models\ClimateDataset;
use App\Models\ClimateMeasurement;
use App\Models\EnvironmentalEvent;
use App\Models\ForecastRecord;
use App\Models\Location;
use App\Models\Organization;
use App\Models\WeatherObservation;
use Illuminate\Database\Seeder;

class FarsenoDemoSeeder extends Seeder
{
    public function run(): void
    {
        $organization = Organization::query()->firstOrCreate(
            ['slug' => 'farseno-sample-workspace'],
            ['name' => 'Farseno Sample Workspace'],
        );

        $locations = collect([
            ['Matara coast sample', 'coastal', 5.9485, 80.5353, 'Illustrative coastal monitoring location.'],
            ['Kandy uplands sample', 'upland', 7.2906, 80.6337, 'Illustrative upland monitoring location.'],
            ['Anuradhapura sample', 'dry-zone', 8.3114, 80.4037, 'Illustrative dry-zone monitoring location.'],
        ])->mapWithKeys(function (array $data) use ($organization): array {
            [$name, $category, $latitude, $longitude, $description] = $data;
            $location = Location::query()->firstOrCreate(
                ['organization_id' => $organization->id, 'name' => $name],
                [
                    'category' => $category,
                    'latitude' => $latitude,
                    'longitude' => $longitude,
                    'timezone' => 'Asia/Colombo',
                    'description' => $description.' Fictional demo data, not a live station.',
                    'status' => 'active',
                ],
            );

            return [$name => $location];
        });

        $observations = [
            ['Matara coast sample', '2026-06-14 06:00:00', 28.4, 4.2, 2.1, 220],
            ['Matara coast sample', '2026-06-14 12:00:00', 30.1, 0.0, 3.4, 245],
            ['Kandy uplands sample', '2026-06-14 06:00:00', 23.1, 8.6, 1.4, 180],
            ['Kandy uplands sample', '2026-06-14 12:00:00', 26.7, 1.2, 2.0, 205],
            ['Anuradhapura sample', '2026-06-14 06:00:00', 31.0, 0.0, 2.8, 95],
            ['Anuradhapura sample', '2026-06-14 12:00:00', 33.2, 0.0, 3.1, 110],
        ];

        foreach ($observations as [$locationName, $observedAt, $temperature, $rainfall, $windSpeed, $windDirection]) {
            WeatherObservation::query()->firstOrCreate(
                [
                    'organization_id' => $organization->id,
                    'location_id' => $locations[$locationName]->id,
                    'observed_at' => $observedAt,
                ],
                [
                    'temperature_c' => $temperature,
                    'rainfall_mm' => $rainfall,
                    'wind_speed_mps' => $windSpeed,
                    'wind_direction_degrees' => $windDirection,
                    'source_name' => 'Farseno fictional demonstration dataset',
                    'source_reference' => 'SAMPLE-OBS-2026-0614',
                    'review_status' => 'reviewed',
                    'notes' => 'Fictional sample values for interface demonstration only; not measured observations.',
                ],
            );
        }

        $dataset = ClimateDataset::query()->firstOrCreate(
            ['organization_id' => $organization->id, 'name' => 'Illustrative regional climate sample'],
            [
                'description' => 'Small fictional dataset demonstrating historical climate measurement fields.',
                'source_name' => 'Farseno fictional demonstration dataset',
                'source_reference' => 'SAMPLE-CLIMATE-2026',
                'period_start' => '2026-06-01',
                'period_end' => '2026-06-30',
                'status' => 'catalogued',
            ],
        );

        foreach ([
            ['Matara coast sample', '2026-06-01 00:00:00', 'temperature_mean', 28.1, '°C'],
            ['Matara coast sample', '2026-06-01 00:00:00', 'precipitation', 112.4, 'mm'],
            ['Kandy uplands sample', '2026-06-01 00:00:00', 'temperature_mean', 23.8, '°C'],
            ['Kandy uplands sample', '2026-06-01 00:00:00', 'precipitation', 184.7, 'mm'],
            ['Anuradhapura sample', '2026-06-01 00:00:00', 'temperature_mean', 30.5, '°C'],
            ['Anuradhapura sample', '2026-06-01 00:00:00', 'precipitation', 42.3, 'mm'],
        ] as [$locationName, $measuredAt, $type, $value, $unit]) {
            ClimateMeasurement::query()->firstOrCreate(
                [
                    'organization_id' => $organization->id,
                    'climate_dataset_id' => $dataset->id,
                    'location_id' => $locations[$locationName]->id,
                    'measured_at' => $measuredAt,
                    'measurement_type' => $type,
                ],
                [
                    'value' => $value,
                    'unit' => $unit,
                    'source_reference' => 'SAMPLE-CLIMATE-2026',
                ],
            );
        }

        foreach ([
            ['Matara coast sample', 'Illustrative wet-period record', '2026-06-15 00:00:00', '2026-06-16 00:00:00'],
            ['Kandy uplands sample', 'Illustrative afternoon shower record', '2026-06-18 00:00:00', '2026-06-18 18:00:00'],
        ] as [$locationName, $title, $periodStart, $periodEnd]) {
            ForecastRecord::query()->firstOrCreate(
                ['organization_id' => $organization->id, 'title' => $title],
                [
                    'location_id' => $locations[$locationName]->id,
                    'period_start' => $periodStart,
                    'period_end' => $periodEnd,
                    'source_name' => 'Farseno fictional demonstration dataset',
                    'source_reference' => 'SAMPLE-FORECAST-2026',
                    'summary' => 'Fictional example record used to demonstrate forecast tracking. It is not a forecast or weather guidance.',
                    'status' => 'draft',
                ],
            );
        }

        foreach ([
            ['Matara coast sample', 'Illustrative rainfall note', 'rainfall', '2026-06-14 08:00:00'],
            ['Anuradhapura sample', 'Illustrative dry-period note', 'drought-monitoring', '2026-06-20 08:00:00'],
        ] as [$locationName, $title, $category, $startedAt]) {
            EnvironmentalEvent::query()->firstOrCreate(
                ['organization_id' => $organization->id, 'title' => $title],
                [
                    'location_id' => $locations[$locationName]->id,
                    'category' => $category,
                    'description' => 'Fictional sample event note for demonstrating location-linked event tracking.',
                    'severity' => 'unspecified',
                    'started_at' => $startedAt,
                    'source_name' => 'Farseno fictional demonstration dataset',
                    'source_reference' => 'SAMPLE-EVENT-2026',
                    'status' => 'recorded',
                ],
            );
        }
    }
}
