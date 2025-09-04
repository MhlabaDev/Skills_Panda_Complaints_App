<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TipController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', '/login');


Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    // Tip Line Routes grouped within the auth middleware
    Route::get('/Tipline', [TipController::class, 'index'])->name('tipline.index'); 
    Route::post('/tips', [TipController::class, 'store'])->name('tips.store');
    Route::post('/tips/{id}/resolve', [TipController::class, 'resolve']);

});

require __DIR__.'/auth.php';