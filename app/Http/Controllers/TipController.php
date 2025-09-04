<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Tip;
use App\Models\User;

class TipController extends Controller
{
    public function index()
    {
        /** @var User $user */
        $user = auth()->user();

        // Fetch tips for the authenticated user, ordered by creation date
        $allTips = $user->tips()->latest()->get();

        // Filter the tips into "in progress" and "resolved" collections
        $inProgressTips = $allTips->filter(function ($tip) {
            return $tip->status === 'in_progress';
        })->values();

        $resolvedTips = $allTips->filter(function ($tip) {
            return $tip->status === 'resolved';
        })->values();

        // Render the Inertia component and pass the data as props
        return Inertia::render('Tipline', [
            'inProgressTips' => $inProgressTips,
            'resolvedTips' => $resolvedTips,
        ]);
    }
    
    
    public function store(Request $request)
    {
        // 1. Validate the incoming request data.
        $request->validate([
            'category' => ['required', 'string', 'max:255'],
            'tip' => ['required', 'string'],
        ]);

        // 2. Create a new Tip instance for the authenticated user.
        auth()->user()->tips()->create([
            'category' => $request->category,
            'tip' => $request->tip,
            'status' => 'in_progress', // Default status for a new tip
        ]);
        
        
        return back();
    }
    public function resolve(Request $request, $id)
{
    $request->validate([
        'resolutionComment' => 'required|string|max:1000',
    ]);

    $tip = Tip::findOrFail($id);
    $tip->status = 'resolved';
    $tip->resolution_comment = $request->input('resolutionComment');
    $tip->resolved_by = auth()->id();
    $tip->resolved_at = now();
    $tip->save();

    return redirect()->back()->with('success', 'Tip resolved successfully.');
}

}