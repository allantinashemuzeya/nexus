<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\SuccessStory;

class SuccessStorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        SuccessStory::create([
            'name' => 'John Doe',
            'story' => 'Nexus helped me find the perfect university and program. The process was seamless and the support was excellent.',
            'image' => 'https://i.pravatar.cc/150?u=john'
        ]);

        SuccessStory::create([
            'name' => 'Jane Smith',
            'story' => 'I was able to secure a scholarship with the help of Nexus. I am now studying my dream course.',
            'image' => 'https://i.pravatar.cc/150?u=jane'
        ]);

        SuccessStory::create([
            'name' => 'Peter Jones',
            'story' => 'The platform is very user-friendly and the team is very responsive. I highly recommend Nexus.',
            'image' => 'https://i.pravatar.cc/150?u=peter'
        ]);
    }
}