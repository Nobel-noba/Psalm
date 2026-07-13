<?php
namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Song;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Genre;
use App\Models\Style;
use App\Models\Language;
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
        $songs = Song::query()
    
            ->with([
                'categories',
                'genre',
                'style',
                'language'
            ])
    
            ->where('status', 'published')
    
    
            ->when($request->search, function ($query, $search) {
    
                $query->where(function ($q) use ($search) {
    
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('artist', 'like', "%{$search}%")
                      ->orWhere('album', 'like', "%{$search}%");
    
                });
    
            })
    
    
            ->when($request->genre, function ($query, $genre) {
    
                $query->whereHas('genre', function ($q) use ($genre){
    
                    $q->where('slug', $genre)
                      ->orWhere('name', $genre);
    
                });
    
            })
    
    
            ->when($request->style, function ($query, $style) {
    
                $query->whereHas('style', function ($q) use ($style){
    
                    $q->where('slug', $style)
                      ->orWhere('name', $style);
    
                });
    
            })
    
    
            ->when($request->language, function ($query, $language) {
    
                $query->whereHas('language', function ($q) use ($language){
    
                    $q->where('slug', $language)
                      ->orWhere('name', $language);
    
                });
    
            })
    
    
            ->latest()
            ->paginate(12)
            ->withQueryString();
    
    
    
        return Inertia::render('Public/Songs', [
    
            'songs' => $songs,
    
    
            'filters' => [
                'search'=>$request->search,
                'genre'=>$request->genre,
                'style'=>$request->style,
                'language'=>$request->language,
            ],
    
    
            'genres'=>Genre::orderBy('name')
                ->get(['id','name','slug']),
    
    
            'styles'=>Style::orderBy('name')
                ->get(['id','name']),
    
    
            'languages'=>Language::orderBy('name')
                ->get(['id','name']),
    
    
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
    $song->load([
        'lyrics',
        'categories',
        'genre',
        'language',
        'style',
    ]);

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