<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Faq;

class FaqSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Faq::create([
            'question' => 'How do I apply?',
            'answer' => 'You can apply by clicking the "Apply Now" button on the hero section of the landing page.'
        ]);

        Faq::create([
            'question' => 'What are the admission requirements?',
            'answer' => 'The admission requirements vary by program. Please check the details of the program you are interested in.'
        ]);

        Faq::create([
            'question' => 'Is financial aid available?',
            'answer' => 'Yes, we offer a variety of financial aid options. Please check the pricing plans section for more details.'
        ]);
    }
}