<?php

namespace Database\Factories;

use App\Models\Song;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Song>
 */
class SongFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'artist' => fake()->name(),
            'album' => fake()->word(),
            'genre' => fake()->randomElement([
                'Pop',
                'Rock',
                'Gospel',
            ]),
            'language' => fake()->randomElement([
                'English',
                'Amharic',
            ]),
            'status' => 'published',
            'created_by' => 1,
        ];
    }
}
