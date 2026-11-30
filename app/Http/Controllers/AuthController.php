<?php

namespace App\Http\Controllers;

use App\Models\Organization;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
use Laravel\Socialite\Facades\Socialite;
use Throwable;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:190'],
            'password' => ['required', 'string'],
            'remember' => ['nullable', 'boolean'],
        ]);

        if (! Auth::attempt([
            'email' => Str::lower($validated['email']),
            'password' => $validated['password'],
        ], $validated['remember'] ?? false)) {
            return response()->json(['message' => 'These credentials do not match our records.'], 422);
        }

        $request->session()->regenerate();

        return response()->json(['redirect' => '/dashboard']);
    }

    public function register(Request $request): JsonResponse
    {
        abort_unless(config('farseno.registration_enabled'), 403, 'New account registration is not open yet.');

        $request->merge(['email' => Str::lower(trim((string) $request->input('email')))]);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190', 'unique:users,email'],
            'organization' => ['required', 'string', 'max:160'],
            'password' => ['required', 'confirmed', Password::defaults()],
            'consent' => ['accepted'],
        ]);

        $user = DB::transaction(function () use ($validated): User {
            $user = User::query()->create([
                'name' => $validated['name'],
                'email' => Str::lower($validated['email']),
                'password' => Hash::make($validated['password']),
            ]);

            $organization = $this->createOrganization($validated['organization']);
            $user->organizations()->attach($organization->id, ['role' => 'administrator']);

            return $user;
        });

        Auth::login($user);
        $request->session()->regenerate();

        return response()->json(['redirect' => '/dashboard'], 201);
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }

    public function googleRedirect(): RedirectResponse
    {
        abort_unless(config('services.google.client_id'), 503, 'Google sign-in is not configured yet.');

        return Socialite::driver('google')->redirect();
    }

    public function googleCallback(Request $request): RedirectResponse
    {
        try {
            $googleUser = Socialite::driver('google')->user();
            $email = $googleUser->getEmail();
            $emailVerified = (bool) ($googleUser->getRaw()['email_verified'] ?? false);

            if (! $email || ! $emailVerified) {
                return redirect('/login?oauth=unverified');
            }

            $user = DB::transaction(function () use ($googleUser, $email): User {
                $user = User::query()->where('google_id', $googleUser->getId())->first();

                if (! $user) {
                    $user = User::query()->where('email', Str::lower($email))->first();
                }

                if ($user && $user->google_id && $user->google_id !== $googleUser->getId()) {
                    throw new \RuntimeException('This email is linked to a different Google account.');
                }

                if (! $user) {
                    if (! config('farseno.registration_enabled')) {
                        throw new \DomainException('New account registration is not open yet.');
                    }

                    $user = User::query()->create([
                        'name' => $googleUser->getName() ?: Str::before($email, '@'),
                        'email' => Str::lower($email),
                        'password' => Str::random(64),
                    ]);

                    $organization = $this->createOrganization($googleUser->getName() ?: 'My workspace');
                    $user->organizations()->attach($organization->id, ['role' => 'administrator']);
                }

                $user->forceFill(['google_id' => $googleUser->getId()])->save();

                return $user;
            });

            Auth::login($user);
            $request->session()->regenerate();

            return redirect('/dashboard');
        } catch (\DomainException) {
            return redirect('/login?registration=closed');
        } catch (Throwable) {
            return redirect('/login?oauth=failed');
        }
    }

    public function session(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'user' => $user ? [
                'name' => $user->name,
                'email' => $user->email,
                'organization' => $user->organizations()->first()?->name,
            ] : null,
        ]);
    }

    private function createOrganization(string $name): Organization
    {
        $baseSlug = Str::slug($name) ?: 'workspace';
        $slug = $baseSlug;
        $suffix = 2;

        while (Organization::query()->where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$suffix;
            $suffix++;
        }

        return Organization::query()->create([
            'name' => $name,
            'slug' => $slug,
        ]);
    }
}
