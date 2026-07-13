<?php

namespace App\Services;
use Illuminate\Support\Facades\Http;

use OpenAI;

class GroqService
{
    protected $client;
    protected string $apiKey;

    public function __construct()
    {
        $this->apiKey = config('services.groq.api_key');
        $this->client = OpenAI::factory()
            ->withApiKey(env('GROQ_API_KEY'))
            ->withBaseUri('https://api.groq.com/openai/v1')
            ->make();
    }


    protected string $baseUrl = 'https://api.groq.com/openai/v1';


    public function ask(string $prompt): ?string
    {
        $response = Http::withToken($this->apiKey)
            ->post("{$this->baseUrl}/chat/completions", [
                'model' => config('services.groq.model', 'llama-3.3-70b-versatile'),

                'messages' => [
                    [
                        'role' => 'user',
                        'content' => $prompt,
                    ],
                ],

                'temperature' => 0.3,
            ]);

        if ($response->failed()) {
            throw new \Exception(
                'Groq API Error: ' . $response->body()
            );
        }

        return data_get(
            $response->json(),
            'choices.0.message.content'
        );
    }

    public function extractFilters(string $prompt): array
    {
        $systemPrompt = <<<PROMPT
        You are an assistant for an Ethiopian Christian lyrics website.

        The songs are mostly written in Amharic.

        When the user describes a song in English or Amharic, infer the meaning.

        Return ONLY valid JSON.

        Example:

        {
        "filters": {
            "keywords": [],
            "genre": null,
            "language": "Amharic",
            "style": null
        }
        }

        Rules:

        - Output only JSON.
        - keywords must contain Amharic words users might search for.
        - language should usually be Amharic.
        - Do not explain anything.
        PROMPT;

        $response = $this->client->chat()->create([
            'model' => env('GROQ_MODEL'),
            'messages' => [
                [
                    'role' => 'system',
                    'content' => $systemPrompt,
                ],
                [
                    'role' => 'user',
                    'content' => $prompt,
                ],
            ],
            'temperature' => 0.3,
        ]);

        $content = $response->choices[0]->message->content;
        

        $data = json_decode($content, true);

        return $data['filters'] ?? [];

        // return json_decode($content, true);
    }
}