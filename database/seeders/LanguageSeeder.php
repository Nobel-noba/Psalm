<?php

namespace Database\Seeders;

use App\Models\Language;
use Illuminate\Database\Seeder;

class LanguageSeeder extends Seeder
{
    public function run(): void
    {
        $languages = [
            ['name' => 'English', 'code' => 'en'],
            ['name' => 'Amharic', 'code' => 'am'],
            ['name' => 'Swahili', 'code' => 'sw'],
            ['name' => 'French', 'code' => 'fr'],
            ['name' => 'Spanish', 'code' => 'es'],
        ];

        foreach ($languages as $lang) {
            Language::create($lang);
        }
    }
}