<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        // create permissions
        Permission::create(['name' => 'view admin dashboard']);
        Permission::create(['name' => 'manage applications']);
        Permission::create(['name' => 'manage content']);

        // create roles and assign existing permissions
        $studentRole = Role::create(['name' => 'Student']);

        $adminRole = Role::create(['name' => 'Admin']);
        $adminRole->givePermissionTo('view admin dashboard');
        $adminRole->givePermissionTo('manage applications');
        $adminRole->givePermissionTo('manage content');
    }
}