<?php

namespace App\Services;

class AISongSearchService
{

    public function __construct(
        protected GeminiService $gemini
    ) {}


    public function analyzeRequest(string $message): array
    {

        $prompt = <<<PROMPT
            You are an AI assistant for an Amharic music lyrics database.

            Your job is to understand what the user is looking for and convert their idea into search terms.

            The database contains mostly Amharic songs.

            Rules:
            1. Understand the meaning of the user's request.
            2. Generate Amharic keywords that might appear in song titles or lyrics.
            3. Include emotional concepts, synonyms, and related words.
            4. Do not only extract metadata.
            5. If the user asks in English, translate the meaning into Amharic search words.
            6. Return ONLY valid JSON.

            Return this format:

            {
            "keywords": [],
            "theme": "",
            "genre": null,
            "language": "Amharic",
            "style": null
            }

            Important:
            - theme must be a short English category name.
            - genre must be a short English category name.
            - Do not include translations or explanations.
            - keywords should contain Amharic words only.

            User request:

            $message

            PROMPT;


        $response = $this->gemini->ask($prompt);


        $response = trim($response);

        // Remove markdown code fences
        $response = preg_replace('/^```json\s*/', '', $response);
        $response = preg_replace('/\s*```$/', '', $response);

        $data = json_decode($response, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            throw new Exception(
                'Gemini JSON parsing failed: ' . json_last_error_msg()
            );
        }

        return $data;

    }

}