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



    public function extractSongFilters(string $message,array $history = []): array
    {

        $conversation = "";

        foreach ($history as $item) {

            if (($item['role'] ?? '') === 'user') {
                $conversation .= "User: {$item['text']}\n";
            }

            if (($item['role'] ?? '') === 'assistant' && isset($item['text'])) {
                $conversation .= "Assistant: {$item['text']}\n";
            }
        }

        $prompt = <<<PROMPT

        You are an AI assistant for an Amharic music lyrics database.

        Your job is to understand what the user wants and convert their request into search keywords.

        The database contains mostly Amharic songs.

        Rules:

        1. Understand the meaning of the user's request.
        2. Generate Amharic keywords that may appear in:
        - song title
        - artist name
        - lyrics content

        3. Include:
        - synonyms
        - related expressions
        - emotional meanings

        4. If the user writes English, translate the meaning into Amharic search words.

        5. Return ONLY valid JSON.

        Format:

        {
        "keywords": [],
        "theme": "",
        "genre": "",
        "language": "",
        "style": ""
        }

        Important:
        - keywords must contain Amharic words only.
        - theme must be a short English category.
        - genre must be a short English category.
        - style must be a short English category.
        - Do not add explanations.
        - Do not use markdown.

        Conversation so far:

        $conversation

        Latest user request:

        $message

        Understand the latest request in the context of the previous conversation.

        If the user refers to:
        - "that one"
        - "the previous songs"
        - "something slower"
        - "another one"

        use the previous conversation to understand what they mean.

        Return ONLY JSON.

        PROMPT;


        $response = $this->ask($prompt);


        // Gemini sometimes wraps JSON with ```json

        $response = str_replace(
            [
                '```json',
                '```'
            ],
            '',
            $response
        );


        return json_decode(
            trim($response),
            true
        ) ?? [
            'keywords'=>[],
            'theme'=>null,
            'genre'=>null,
            'language'=>null,
            'style'=>null
        ];

    }
}