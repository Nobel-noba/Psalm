<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AIController;
use App\Http\Controllers\AiSearchController;


Route::post('/ai/song-search', [AIController::class, 'songSearch'])
    ->name('ai.song-search');

Route::post(
    '/ai-search',
    [AiSearchController::class,'search']
);
    
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
