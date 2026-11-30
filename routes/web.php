<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ClimateDataController;
use App\Http\Controllers\ContactSubmissionController;
use App\Http\Controllers\EnvironmentalEventController;
use App\Http\Controllers\ForecastRecordController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\SiteAssistantController;
use App\Http\Controllers\WeatherObservationController;
use App\Http\Controllers\WorkspaceOverviewController;
use Illuminate\Support\Facades\Route;

Route::view('/', 'welcome')->name('home');

foreach (['product', 'platform', 'use-cases', 'pricing', 'blog', 'about', 'contact', 'privacy', 'terms'] as $page) {
    Route::view('/'.$page, 'welcome')->name($page);
}

Route::view('/blog/{slug}', 'welcome')
    ->where('slug', '[a-z0-9-]+')
    ->name('blog.article');

Route::post('/contact', [ContactSubmissionController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('contact.store');

Route::post('/assistant/chat', [SiteAssistantController::class, 'chat'])
    ->middleware('throttle:10,1')
    ->name('assistant.chat');

Route::middleware('guest')->group(function (): void {
    Route::view('/login', 'welcome')->name('login');
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1')->name('login.store');
    Route::view('/register', 'welcome')->name('register');
    Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:5,1')->name('register.store');
    Route::get('/auth/google/redirect', [AuthController::class, 'googleRedirect'])->name('auth.google.redirect');
    Route::get('/auth/google/callback', [AuthController::class, 'googleCallback'])->name('auth.google.callback');
});

Route::get('/session', [AuthController::class, 'session'])->name('session');
Route::view('/dashboard', 'welcome')->middleware('auth')->name('dashboard');
Route::view('/dashboard/{section}', 'welcome')->whereIn('section', ['locations', 'observations', 'forecasts', 'climate-datasets', 'climate-measurements', 'environmental-events', 'activity'])->middleware('auth')->name('dashboard.records');
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth')->name('logout');

Route::middleware('auth')->prefix('workspace')->name('workspace.')->group(function (): void {
    Route::get('/overview', [WorkspaceOverviewController::class, 'show'])->name('overview');
    Route::get('/activity', [WorkspaceOverviewController::class, 'activity'])->name('activity');
    Route::get('/locations', [LocationController::class, 'index'])->name('locations.index');
    Route::post('/locations', [LocationController::class, 'store'])->name('locations.store');
    Route::get('/locations/{location}', [LocationController::class, 'show'])->whereNumber('location')->name('locations.show');
    Route::put('/locations/{location}', [LocationController::class, 'update'])->whereNumber('location')->name('locations.update');
    Route::patch('/locations/{location}', [LocationController::class, 'update'])->whereNumber('location');
    Route::delete('/locations/{location}', [LocationController::class, 'destroy'])->whereNumber('location')->name('locations.destroy');

    Route::get('/observations', [WeatherObservationController::class, 'index'])->name('observations.index');
    Route::post('/observations', [WeatherObservationController::class, 'store'])->name('observations.store');
    Route::get('/observations/{observation}', [WeatherObservationController::class, 'show'])->whereNumber('observation')->name('observations.show');
    Route::put('/observations/{observation}', [WeatherObservationController::class, 'update'])->whereNumber('observation')->name('observations.update');
    Route::patch('/observations/{observation}', [WeatherObservationController::class, 'update'])->whereNumber('observation');
    Route::delete('/observations/{observation}', [WeatherObservationController::class, 'destroy'])->whereNumber('observation')->name('observations.destroy');

    Route::get('/forecasts', [ForecastRecordController::class, 'index'])->name('forecasts.index');
    Route::post('/forecasts', [ForecastRecordController::class, 'store'])->name('forecasts.store');
    Route::get('/forecasts/{forecastRecord}', [ForecastRecordController::class, 'show'])->whereNumber('forecastRecord')->name('forecasts.show');
    Route::put('/forecasts/{forecastRecord}', [ForecastRecordController::class, 'update'])->whereNumber('forecastRecord')->name('forecasts.update');
    Route::patch('/forecasts/{forecastRecord}', [ForecastRecordController::class, 'update'])->whereNumber('forecastRecord');
    Route::delete('/forecasts/{forecastRecord}', [ForecastRecordController::class, 'destroy'])->whereNumber('forecastRecord')->name('forecasts.destroy');

    Route::get('/climate-datasets', [ClimateDataController::class, 'datasets'])->name('climate-datasets.index');
    Route::post('/climate-datasets', [ClimateDataController::class, 'storeDataset'])->name('climate-datasets.store');
    Route::get('/climate-measurements', [ClimateDataController::class, 'measurements'])->name('climate-measurements.index');
    Route::post('/climate-measurements', [ClimateDataController::class, 'storeMeasurement'])->name('climate-measurements.store');

    Route::get('/environmental-events', [EnvironmentalEventController::class, 'index'])->name('environmental-events.index');
    Route::post('/environmental-events', [EnvironmentalEventController::class, 'store'])->name('environmental-events.store');
    Route::get('/environmental-events/{environmentalEvent}', [EnvironmentalEventController::class, 'show'])->whereNumber('environmentalEvent')->name('environmental-events.show');
    Route::put('/environmental-events/{environmentalEvent}', [EnvironmentalEventController::class, 'update'])->whereNumber('environmentalEvent')->name('environmental-events.update');
    Route::patch('/environmental-events/{environmentalEvent}', [EnvironmentalEventController::class, 'update'])->whereNumber('environmentalEvent');
    Route::delete('/environmental-events/{environmentalEvent}', [EnvironmentalEventController::class, 'destroy'])->whereNumber('environmentalEvent')->name('environmental-events.destroy');
});
