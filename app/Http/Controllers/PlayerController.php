<?php

namespace App\Http\Controllers;

use App\Models\Player;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PlayerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('Players/Index', [
            'players' => Player::query()
                ->latest()
                ->get(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('Players/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'club_from' => 'required|string|max:255',
            'club_to' => 'required|string|max:255',
        ]);

        Player::create($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Pemain berhasil ditambahkan.',
        ]);

        return to_route('players.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Player $player): Response
    {
        return Inertia::render('Players/Edit', [
            'player' => $player,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Player $player): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'club_from' => 'required|string|max:255',
            'club_to' => 'required|string|max:255',
        ]);

        $player->update($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Data pemain berhasil diperbarui.',
        ]);

        return to_route('players.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Player $player): RedirectResponse
    {
        $player->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Pemain berhasil dihapus.',
        ]);

        return to_route('players.index');
    }
}
