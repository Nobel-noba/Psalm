<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Auth\GoogleController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ReferenceDataController;
use App\Http\Controllers\Admin\ScraperController;
use App\Http\Controllers\Admin\SearchController;
use App\Services\GeminiService;
use App\Http\Controllers\AIController;




Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});
// Route::middleware(['auth'])->group(function () {

//     Route::get('/admin/dashboard', function () {
//         return inertia('Admin/Dashboard');
//     })->middleware('role:superadmin|admin|editor');

// });

Route::get('/auth/google', [GoogleController::class, 'redirect']);
Route::get('/auth/google/callback', [GoogleController::class, 'callback']);


Route::prefix('admin')
    ->middleware(['auth', 'role:superadmin|admin|editor'])
    ->group(function () {
        // admin pages
        // SONGS CRUD
        Route::get('/songs', [\App\Http\Controllers\Admin\SongController::class, 'index']);
        Route::get('/songs/create', [\App\Http\Controllers\Admin\SongController::class, 'create']);
        Route::post('/songs', [\App\Http\Controllers\Admin\SongController::class, 'store'])->name('admin.songs.store');
        Route::get('/songs/{song}/edit', [\App\Http\Controllers\Admin\SongController::class, 'edit']);
        Route::put('/songs/{song}', [\App\Http\Controllers\Admin\SongController::class, 'update']);
        Route::delete('/songs/{song}', [\App\Http\Controllers\Admin\SongController::class, 'destroy']);

        Route::get('/songs/{song}', [\App\Http\Controllers\Admin\SongController::class, 'show']);
        Route::get('/dashboard', [DashboardController::class, 'index']);


        Route::get('/scraper', [ScraperController::class, 'index']);
        Route::post('/scraper/preview', [ScraperController::class, 'preview']);
        Route::post('/scraper/save', [ScraperController::class, 'save']);

        Route::prefix('reference-data')
            ->group( function(){
                Route::get('{type}', [ReferenceDataController::class, 'index']);
                Route::post('{type}', [ReferenceDataController::class, 'store']);
                Route::put('{type}/{id}', [ReferenceDataController::class, 'update']);
                Route::delete('{type}/{id}', [ReferenceDataController::class, 'destroy']);
        });
});




Route::get('/', [HomeController::class, 'index'])
    ->name('home');



Route::get('/songs', [HomeController::class, 'songs'])
    ->name('songs.index');


Route::get('/songs/{song:slug}', [HomeController::class, 'show'])
    ->name('songs.show');


Route::get('/search', [HomeController::class, 'search'])
    ->name('songs.search');


Route::get('/categories/{category:slug}', [HomeController::class, 'category'])
    ->name('categories.show');


Route::get('/search/suggestions', [HomeController::class, 'suggestions'])
    ->name('search.suggestions');

Route::get(
    '/search/suggestions',
    [
        SearchController::class,
        'suggestions'
    ]
)
->name('search.suggestions');


Route::get('/gemini-test', function (GeminiService $gemini) {

    return $gemini->ask(
        'Say hello in one sentence.'
    );

});


// Route::post('/ai/song-search', [AIController::class, 'songSearch'])
//     ->name('ai.song-search');

// Route::get('/ai-test', function (App\Services\GeminiService $gemini) {

//     return response()->json([
//         'reply' => $gemini->ask(
//             'Recommend a worship song about hope.'
//         )
//     ]);

// });

require __DIR__.'/auth.php';
