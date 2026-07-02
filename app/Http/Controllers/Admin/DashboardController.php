<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;

use App\Models\Song;
use App\Models\Lyric;
use App\Models\Category;

class DashboardController extends Controller
{
    public function index()
    {
        return inertia('Admin/Dashboard', [
            'stats' => [
                'songs' => Song::count(),
                'lyrics' => Lyric::count(),
                'categories' => Category::count(),
            ]
        ]);
    }
}