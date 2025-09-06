<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\PricingPlan;

class PricingPlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        PricingPlan::create([
            'name' => 'Standard',
            'price' => 49,
            'features' => json_encode([
                '5 Program Applications',
                'Email Support',
                'Document Uploads'
            ])
        ]);

        PricingPlan::create([
            'name' => 'Premium',
            'price' => 99,
            'features' => json_encode([
                'Unlimited Program Applications',
                'Priority Email Support',
                'Document Uploads with Review',
                '1-on-1 Consultation'
            ])
        ]);

        PricingPlan::create([
            'name' => 'Enterprise',
            'price' => 199,
            'features' => json_encode([
                'Unlimited Program Applications',
                '24/7 Phone and Email Support',
                'Document Uploads with Review',
                'Dedicated Account Manager',
                'Visa Application Assistance'
            ])
        ]);
    }
}