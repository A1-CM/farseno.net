<?php

namespace App\Http\Controllers;

use App\Models\ContactSubmission;
use App\Services\TurnstileVerifier;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ContactSubmissionController extends Controller
{
    public function store(Request $request, TurnstileVerifier $turnstileVerifier): JsonResponse
    {
        if ($request->filled('website')) {
            return response()->json(['message' => 'Thanks for reaching out. Your message has been received.'], 201);
        }

        $rules = [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:190'],
            'organization' => ['nullable', 'string', 'max:160'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
            'consent' => ['accepted'],
        ];

        if (config('services.turnstile.enabled')) {
            $rules['turnstile_token'] = ['required', 'string', 'max:2048'];
        }

        $validated = $request->validate($rules);

        if (config('services.turnstile.enabled') && ! $turnstileVerifier->verify($validated['turnstile_token'], $request->ip())) {
            throw ValidationException::withMessages([
                'turnstile_token' => 'Please complete the security check and try again.',
            ]);
        }

        ContactSubmission::query()->create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'organization' => $validated['organization'] ?? null,
            'message' => $validated['message'],
            'consent_at' => now(),
            'status' => 'new',
        ]);

        return response()->json(['message' => 'Thanks for reaching out. Your message has been received.'], 201);
    }
}
