<?php
namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Song;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Genre;
use App\Models\Style;
use Inertia\Inertia;
class HomeController extends Controller
{
    public function index()
    {
        $songs = Song::query()
            ->with([
                'categories',
                'lyrics',
                'genre',
                'language',
                'style'
            ])
            ->where('status', 'published')
            ->latest()
            ->take(6)
            ->get();

            return Inertia::render('Public/Home', [

                'songs' => $songs,
    
    
                'genres' => Genre::query()
                    ->orderBy('name')
                    ->get(),
    
    
                'styles' => Style::query()
                    ->orderBy('name')
                    ->get(),
    
            ]);
    }

    public function songs(Request $request)
    {
        $query = Song::query()->where('status', 'published');

        if ($request->genre) {
            $query->where('genre', $request->genre);
        }

        if ($request->language) {
            $query->where('language', $request->language);
        }

        if ($request->style) {
            $query->where('style', $request->style);
        }

        return inertia('Public/Songs', [
            'songs' => $query->paginate(12),
        ]);
    }
    public function search(Request $request)
    {
        $query = $request->input('Nobel');

        $songs = Song::search($query)
            ->where('status', 'published')
            ->get();

        return inertia('Public/Search', [
            'songs' => $songs,
            'query' => $query,
        ]);
    }
    public function show(Song $song)
    {
        $song->load(['lyrics', 'categories']);

        return inertia('Public/SongDetail', [
            'song' => $song,
        ]);
    }
    public function category(Category $category)
    {
        $songs = $category->songs()
            ->where('status', 'published')
            ->paginate(12);
    
        return inertia('Public/Category', [
            'category' => $category,
            'songs' => $songs,
        ]);
    }
    public function suggestions(Request $request)
    {
        $query = $request->input('q');

        if (!$query) {
            return response()->json([]);
        }

        $songs = \App\Models\Song::search($query)
            ->where('status', 'published')
            ->take(8)
            ->get();

        return response()->json($songs);
    }
}