<?php

namespace Database\Seeders;

use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]
            ->forgetCachedPermissions();

        // -------------------------
        // Permissions (optional now but scalable)
        // -------------------------
        $permissions = [
            'manage songs',
            'manage lyrics',
            'manage users',
            'manage categories',
            'scrape lyrics',
            'publish songs',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // -------------------------
        // Roles
        // -------------------------
        $superadmin = Role::firstOrCreate(['name' => 'superadmin']);
        $admin      = Role::firstOrCreate(['name' => 'admin']);
        $editor     = Role::firstOrCreate(['name' => 'editor']);
        $viewer     = Role::firstOrCreate(['name' => 'viewer']);

        // -------------------------
        // Assign permissions
        // -------------------------
        $superadmin->givePermissionTo(Permission::all());

        $admin->givePermissionTo([
            'manage songs',
            'manage lyrics',
            'manage users',
            'manage categories',
            'publish songs',
        ]);

        $editor->givePermissionTo([
            'manage songs',
            'manage lyrics',
            'publish songs',
        ]);

        $viewer->givePermissionTo([]);
    }
}
