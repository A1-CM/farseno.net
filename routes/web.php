<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ContactSubmissionController;
use App\Http\Controllers\LocationController;
use Illuminate\Support\Facades\Route;

Route::view('/', 'welcome')->name('home');

foreach (['platform', 'use-cases', 'pricing', 'blog', 'about', 'contact', 'privacy', 'terms'] as $page) {
    Route::view('/'.$page, 'welcome')->name($page);
}

Route::post('/contact', [ContactSubmissionController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('contact.store');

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
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth')->name('logout');

Route::middleware('auth')->prefix('workspace')->name('workspace.')->group(function (): void {
    Route::get('/locations', [LocationController::class, 'index'])->name('locations.index');
    Route::post('/locations', [LocationController::class, 'store'])->name('locations.store');
    Route::get('/locations/{location}', [LocationController::class, 'show'])->whereNumber('location')->name('locations.show');
    Route::put('/locations/{location}', [LocationController::class, 'update'])->whereNumber('location')->name('locations.update');
    Route::patch('/locations/{location}', [LocationController::class, 'update'])->whereNumber('location');
    Route::delete('/locations/{location}', [LocationController::class, 'destroy'])->whereNumber('location')->name('locations.destroy');
});
