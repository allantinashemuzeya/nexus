<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Resource;

class ResourceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Resource::create([
            'title' => 'UITM Official Website',
            'url' => 'https://en.uitm.edu.eu/',
            'icon' => 'academic-cap'
        ]);

        Resource::create([
            'title' => 'Student Handbook',
            'url' => '#',
            'icon' => 'book-open'
        ]);

        Resource::create([
            'title' => 'Campus Map',
            'url' => '#',
            'icon' => 'map'
        ]);
    }
}