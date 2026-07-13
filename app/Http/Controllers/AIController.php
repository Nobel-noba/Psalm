<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\GeminiService;
use App\Services\AISongSearchService;


class AIController extends Controller
{
    public function songSearch(
        Request $request,
        AISongSearchService $ai
    )
    {
        $request->validate([
            'message'=>'required|string'
        ]);
    
    
        $filters = $ai->analyzeRequest(
            $request->message
        );
    
    
        return response()->json([
            'filters'=>$filters
        ]);
    }
}