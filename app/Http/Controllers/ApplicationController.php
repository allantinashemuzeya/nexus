<?php

namespace App\Http\Controllers;

use App\Models\Application;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;

class ApplicationController extends Controller
{
    public function create()
    {
        return Inertia::render('Application/Create');
    }

    public function downloadOfferLetter(Application $application)
    {
        $pdf = Pdf::loadView('pdf.offer_letter', ['application' => $application]);
        return $pdf->download('offer-letter.pdf');
    }
}
