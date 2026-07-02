<?php
namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Song;

class HomeController extends Controller
{
    public function index()
    {
        return inertia('Public/Home', [
            'songs' => Song::latest()->take(6)->get(),
        ]);
    }

    public function songs()
    {
        return inertia('Public/Songs', [
            'songs' => Song::with('lyrics')->paginate(10),
        ]);
    }
}