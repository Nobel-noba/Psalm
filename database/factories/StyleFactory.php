<?php

namespace Database\Factories;

use App\Models\Style;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Style>
 */
class StyleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            "Ballad",
            "Reggae",
            "Waltz",
            "6/8",
            "March",
            "Contemporary",
            "Acoustic",
            "Choir",
        ];
    }
}
