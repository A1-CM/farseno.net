<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <meta name="description" content="Organize weather observations, forecast records, climate datasets, and environmental events with Farseno." />
        <meta name="theme-color" content="#f7f8f4" />
        <link rel="icon" type="image/webp" href="/images/farseno/favicon.webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;500;700&display=swap" rel="stylesheet" />
        <title>{{ config('app.name', 'Farseno') }} · Weather and climate workspace</title>
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    </head>
    <body>
        <div id="app" data-google-auth-enabled="{{ config('services.google.client_id') ? 'true' : 'false' }}" data-registration-enabled="{{ config('farseno.registration_enabled') ? 'true' : 'false' }}" data-turnstile-site-key="{{ config('services.turnstile.enabled') ? config('services.turnstile.site_key') : '' }}"></div>
    </body>
</html>
