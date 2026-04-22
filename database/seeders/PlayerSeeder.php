<?php

namespace Database\Seeders;

use App\Models\Player;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PlayerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Player::create([
            'name' => 'Lionel Messi',
            'club_from' => 'Barcelona',
            'club_to' => 'Inter Miami',
        ]);

        Player::create([
            'name' => 'Cristiano Ronaldo',
            'club_from' => 'Manchester United',
            'club_to' => 'Al Nassr',
        ]);

        Player::create([
            'name' => 'Neymar Jr',
            'club_from' => 'Paris Saint-Germain',
            'club_to' => 'Al Hilal',
        ]);
    }
}
