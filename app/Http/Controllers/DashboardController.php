<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Application;
use App\Models\Resource;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $application = Application::where('user_id', $user->id)->first();
        $resources = Resource::all();

        return Inertia::render('Dashboard', [
            'application' => $application,
            'resources' => $resources,
        ]);
    }
}