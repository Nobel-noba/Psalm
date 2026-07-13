<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class GeminiService
{
    protected string $apiKey;

    protected string $baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';

    public function __construct()
    {
        $this->apiKey = config('services.gemini.api_key');
    }

    public function ask(string $prompt): ?string
    {
        $response = Http::post(
            "{$this->baseUrl}/gemini-2.5-flash:generateContent?key={$this->apiKey}",
            [
                'contents' => [
                    [
                        'parts' => [
                            [
                                'text' => $prompt,
                            ],
                        ],
                    ],
                ],
            ]
        );

        if ($response->failed()) {
            throw new \Exception(
                'Gemini API Error: '.$response->body()
            );
        }

        return data_get(
            $response->json(),
            'candidates.0.content.parts.0.text'
        );
    }
}