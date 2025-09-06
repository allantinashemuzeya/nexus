<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Program;

class ProgramSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Program::create([
            'name' => 'Computer Science',
            'description' => 'A comprehensive program covering all aspects of computer science.',
            'icon' => 'desktop-computer'
        ]);

        Program::create([
            'name' => 'Business Administration',
            'description' => 'A program designed to develop business acumen and leadership skills.',
            'icon' => 'briefcase'
        ]);

        Program::create([
            'name' => 'Graphic Design',
            'description' => 'A creative program for aspiring designers.',
            'icon' => 'color-swatch'
        ]);
    }
}