<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Song;
use Illuminate\Http\Request;
// use App\Services\GeminiService;
use App\Services\GroqService;

class AiSearchController extends Controller
{
    public function search(Request $request, GroqService $groq)
    {
        $request->validate([
            'message' => 'required|string',
            'history' => ['nullable', 'array'],
        ]);


        // Gemini filters will be inserted here
        $filters = $groq
            ->extractFilters(
                $request->message,
                $request->history ?? []
            );


        $songs = Song::query()
            ->with([
                'lyrics',
                'genre',
                'language',
                'style',
                'categories'
            ])
            ->where(function($query) use ($filters){

                foreach($filters['keywords'] as $word){

                    $query->orWhere('title','LIKE',"%{$word}%")
                        ->orWhere('artist','LIKE',"%{$word}%")
                        ->orWhereHas('lyrics', function($q) use ($word){
                            $q->where(
                                'content',
                                'LIKE',
                                "%{$word}%"
                            );
                        });

                }

            })
            ->limit(10)
            ->get();


        return response()->json([
            'filters'=>$filters,
            'songs'=>$songs
        ]);

    }
}