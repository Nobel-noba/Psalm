<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Song;
use Illuminate\Http\Request;

class AiSearchController extends Controller
{
    public function search(Request $request)
    {
        $request->validate([
            'message' => 'required|string'
        ]);


        // Gemini filters will be inserted here
        $filters = [
            "keywords" => [],
            "genre" => null,
            "language" => null,
            "style" => null,
            "theme" => null,
        ];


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