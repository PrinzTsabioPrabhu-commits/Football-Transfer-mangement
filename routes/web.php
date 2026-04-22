<?php

use App\Models\Player;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use Inertia\Inertia;

Route::get('/', function () {
    if (auth()->check()) {
        return redirect('/players');
    }

    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
        'players' => Player::query()
            ->latest()
            ->limit(3)
            ->get(),
        'totalPlayers' => Player::query()->count(),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::resource('players', App\Http\Controllers\PlayerController::class);
});

require __DIR__.'/settings.php';
