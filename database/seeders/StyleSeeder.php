<?php

namespace Database\Seeders;

use App\Models\Style;
use Illuminate\Database\Seeder;

class StyleSeeder extends Seeder
{
    public function run(): void
    {
        $styles = [
            "Ballad",
            "Reggae",
            "Waltz",
            "6/8",
            "March",
            "Contemporary",
            "Acoustic",
            "Choir",
        ];

        foreach ($styles as $style) {
            Style::create([
                'name' => $style,
            ]);
        }
    }
}