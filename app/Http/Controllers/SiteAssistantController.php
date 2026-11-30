<?php

namespace App\Http\Controllers;

use App\Services\GroqSiteAssistant;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Throwable;

class SiteAssistantController extends Controller
{
    public function chat(Request $request, GroqSiteAssistant $assistant): JsonResponse
    {
        $validated = $request->validate([
            'message' => ['required', 'string', 'min:2', 'max:1200'],
        ]);

        if (! config('services.groq.api_key')) {
            return response()->json([
                'message' => 'The Farseno assistant is not configured yet. Please contact our team.',
            ], 503);
        }

        try {
            return response()->json(['answer' => $assistant->answer($validated['message'])]);
        } catch (Throwable $exception) {
            Log::warning('Farseno public assistant request failed.', [
                'exception' => $exception::class,
            ]);

            return response()->json([
                'message' => 'The assistant is temporarily unavailable. Please contact our team for help.',
            ], 503);
        }
    }
}
