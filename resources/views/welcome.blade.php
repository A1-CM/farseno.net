<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <meta name="description" content="Organize weather observations, forecast records, climate datasets, and environmental events with Farseno." />
        <meta name="theme-color" content="#f7f8f4" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <title>{{ config('app.name', 'Farseno') }} · Weather and climate workspace</title>
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    </head>
    <body>
        <div id="app" data-google-auth-enabled="{{ config('services.google.client_id') ? 'true' : 'false' }}" data-registration-enabled="{{ config('farseno.registration_enabled') ? 'true' : 'false' }}" data-turnstile-site-key="{{ config('services.turnstile.enabled') ? config('services.turnstile.site_key') : '' }}" data-chat-icon="{{ config('services.groq.chat_icon', '/favicon.svg') }}"></div>
    </body>
</html>
