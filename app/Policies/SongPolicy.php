<?php

namespace App\Policies;

use App\Models\Song;
use App\Models\User;
use Illuminate\Auth\Access\Response;


class SongPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasAnyRole(['superadmin', 'admin', 'editor']);
    }

    public function view(User $user, Song $song): bool
    {
        return true; // public songs handled separately
    }

    public function create(User $user): bool
    {
        return $user->hasAnyRole(['superadmin', 'admin', 'editor']);
    }

    public function update(User $user, Song $song): bool
    {
        return $user->hasAnyRole(['superadmin', 'admin', 'editor']);
    }

    public function delete(User $user, Song $song): bool
    {
        return $user->hasAnyRole(['superadmin', 'admin']);
        // Editor cannot delete
    }

    public function publish(User $user): bool
    {
        return $user->hasAnyRole(['superadmin', 'admin']);
    }
}