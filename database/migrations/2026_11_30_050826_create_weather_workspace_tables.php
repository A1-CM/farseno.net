<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('locations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('created_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('name', 160);
            $table->string('category', 80)->default('monitoring');
            $table->text('description')->nullable();
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->string('timezone', 64)->nullable();
            $table->string('status', 24)->default('active');
            $table->timestamps();
            $table->softDeletes();
            $table->unique(['organization_id', 'name']);
            $table->index(['organization_id', 'category']);
        });

        Schema::create('weather_observations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('location_id')->constrained()->restrictOnDelete();
            $table->foreignId('created_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('reviewed_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('observed_at');
            $table->decimal('temperature_c', 8, 3)->nullable();
            $table->decimal('rainfall_mm', 10, 3)->nullable();
            $table->decimal('wind_speed_mps', 8, 3)->nullable();
            $table->unsignedSmallInteger('wind_direction_degrees')->nullable();
            $table->string('source_name', 160)->nullable();
            $table->string('source_reference', 255)->nullable();
            $table->string('review_status', 24)->default('pending');
            $table->text('notes')->nullable();
            $table->timestamp('reviewed_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->index(['organization_id', 'observed_at']);
            $table->index(['location_id', 'observed_at']);
            $table->index(['organization_id', 'review_status']);
        });

        Schema::create('forecast_records', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('location_id')->constrained()->restrictOnDelete();
            $table->foreignId('created_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('title', 180);
            $table->timestamp('period_start');
            $table->timestamp('period_end');
            $table->string('source_name', 160);
            $table->string('source_reference', 255)->nullable();
            $table->text('summary');
            $table->text('notes')->nullable();
            $table->string('status', 24)->default('draft');
            $table->timestamps();
            $table->softDeletes();
            $table->index(['organization_id', 'period_start', 'period_end']);
            $table->index(['location_id', 'status']);
        });

        Schema::create('climate_datasets', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('created_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('name', 180);
            $table->text('description')->nullable();
            $table->string('source_name', 160);
            $table->string('source_reference', 255)->nullable();
            $table->date('period_start')->nullable();
            $table->date('period_end')->nullable();
            $table->string('status', 24)->default('catalogued');
            $table->timestamps();
            $table->softDeletes();
            $table->index(['organization_id', 'period_start', 'period_end']);
        });

        Schema::create('climate_measurements', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('climate_dataset_id')->constrained()->restrictOnDelete();
            $table->foreignId('location_id')->nullable()->constrained()->nullOnDelete();
            $table->timestamp('measured_at');
            $table->string('measurement_type', 80);
            $table->decimal('value', 14, 5);
            $table->string('unit', 32);
            $table->string('source_reference', 255)->nullable();
            $table->timestamps();
            $table->index(['organization_id', 'measured_at']);
            $table->index(['climate_dataset_id', 'measured_at']);
            $table->index(['location_id', 'measurement_type']);
        });

        Schema::create('environmental_events', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('location_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('created_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('title', 180);
            $table->string('category', 80);
            $table->text('description')->nullable();
            $table->string('severity', 24)->default('unspecified');
            $table->timestamp('started_at');
            $table->timestamp('ended_at')->nullable();
            $table->string('source_name', 160)->nullable();
            $table->string('source_reference', 255)->nullable();
            $table->string('status', 24)->default('recorded');
            $table->timestamps();
            $table->softDeletes();
            $table->index(['organization_id', 'started_at']);
            $table->index(['organization_id', 'category']);
            $table->index(['location_id', 'status']);
        });

        Schema::create('activity_entries', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('actor_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('event', 80);
            $table->morphs('subject');
            $table->string('summary', 255);
            $table->json('changes')->nullable();
            $table->timestamp('occurred_at')->useCurrent();
            $table->index(['organization_id', 'occurred_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('activity_entries');
        Schema::dropIfExists('environmental_events');
        Schema::dropIfExists('climate_measurements');
        Schema::dropIfExists('climate_datasets');
        Schema::dropIfExists('forecast_records');
        Schema::dropIfExists('weather_observations');
        Schema::dropIfExists('locations');
    }
};
