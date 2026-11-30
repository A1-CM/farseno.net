<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Throwable;

class TurnstileVerifier
{
    public function verify(string $token, ?string $remoteIp = null): bool
    {
        if (! config('services.turnstile.enabled')) {
            return true;
        }

        try {
            $payload = [
                'secret' => config('services.turnstile.secret_key'),
                'response' => $token,
                'idempotency_key' => (string) Str::uuid(),
            ];

            if ($remoteIp) {
                $payload['remoteip'] = $remoteIp;
            }

            $response = Http::asForm()
                ->acceptJson()
                ->connectTimeout(3)
                ->timeout(8)
                ->post('https://challenges.cloudflare.com/turnstile/v0/siteverify', $payload);

            if (! $response->successful() || $response->json('success') !== true) {
                return false;
            }

            $expectedHostname = (string) config('services.turnstile.hostname', '');
            if ($expectedHostname !== '' && ! hash_equals($expectedHostname, (string) $response->json('hostname', ''))) {
                return false;
            }

            return $response->json('action') === 'contact';
        } catch (Throwable) {
            return false;
        }
    }
}
