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




    Route::get('/', [HomeController::class, 'index']);

Route::get('/songs', [HomeController::class, 'songs']);
Route::get('/songs/{song}', [HomeController::class, 'show']);
Route::get('/search', [HomeController::class, 'search']);
Route::get('/songs/{song:slug}', [HomeController::class, 'show']);
Route::get('/categories/{category:slug}', [HomeController::class, 'category']);
Route::get('/api/search/suggestions', [HomeController::class, 'suggestions']);


require __DIR__.'/auth.php';
