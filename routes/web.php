<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Auth\GoogleController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Admin\DashboardController;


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
Route::middleware(['auth'])->group(function () {

    Route::get('/admin/dashboard', function () {
        return inertia('Admin/Dashboard');
    })->middleware('role:superadmin|admin|editor');

});

Route::get('/auth/google', [GoogleController::class, 'redirect']);
Route::get('/auth/google/callback', [GoogleController::class, 'callback']);


Route::prefix('admin')
    ->middleware(['auth', 'role:superadmin|admin|editor'])
    ->group(function () {
        // admin pages
        Route::get('/dashboard', [DashboardController::class, 'index']);
    });



Route::get('/', [HomeController::class, 'index']);

Route::get('/songs', [HomeController::class, 'songs']);
Route::get('/songs/{song}', [HomeController::class, 'show']);


require __DIR__.'/auth.php';
