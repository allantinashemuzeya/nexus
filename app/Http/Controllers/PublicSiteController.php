<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Program;
use App\Models\SuccessStory;
use App\Models\PricingPlan;
use App\Models\Faq;

class PublicSiteController extends Controller
{
    public function index()
    {
        $programs = Program::all();
        $successStories = SuccessStory::all();
        $pricingPlans = PricingPlan::all();
        $faqs = Faq::all();

        return Inertia::render('LandingPage', [
            'programs' => $programs,
            'successStories' => $successStories,
            'pricingPlans' => $pricingPlans,
            'faqs' => $faqs,
        ]);
    }
}