<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

class GoogleController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('google')->redirect();
    }

    public function callback()
    {
        $googleUser = Socialite::driver('google')->user();

        $user = User::updateOrCreate(
            [
                'email' => $googleUser->email,
            ],
            [
                'name' => $googleUser->name,
                'google_id' => $googleUser->id,
                'avatar' => $googleUser->avatar,
                'password' => bcrypt(str()->random(16)), // fallback password
            ]
        );

        // 👇 THIS is Step 10 placement
        if (! $user->hasAnyRole()) {
            $user->assignRole('viewer');
        }

        Auth::login($user);

        // redirect based on role
        if ($user->hasRole(['superadmin', 'admin', 'editor'])) {
            return redirect('/admin/dashboard');
        }

        return redirect('/');
    }
}