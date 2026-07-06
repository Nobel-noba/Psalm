<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;

use App\Models\Song;
use App\Models\Category;
use App\Models\Genre;
use App\Models\Language;
use App\Models\Style;
use App\Services\SongService;
use Illuminate\Http\Request;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use App\Http\Requests\SongRequest;
class SongController extends Controller
{
    use AuthorizesRequests;

    
    public function __construct(
        protected SongService $service
    ) {}

    public function index()
    {
        return inertia('Admin/Songs/Index', [
            'songs' => Song::with('categories')->latest()->paginate(10),
        ]);
    }

    public function create()
    {
        return inertia('Admin/Songs/Create', [
            'categories' => Category::all(),
            'genres' => Genre::all(),
            'languages' => Language::all(),
            'styles' => Style::all(),
        ]);
    }

    public function store(SongRequest $request)
    {
        $this->authorize('create', Song::class);
        $data = $request->validate([
            'title' => 'required',
            'artist' => 'required',
            'album' => 'nullable',
            'genre_id' => 'nullable',
            'language_id' => 'nullable',
            'idea' => 'nullable',
            'transpose' => 'nullable',
            'original_key' => 'nullable',
            'style_id' => 'nullable',
            'status' => 'required',
            'lyrics' => 'nullable',
            'category_ids' => 'array',
        ]);

        $this->service->create($data);

        return redirect('/admin/songs');
    }

    public function edit(Song $song)
    {
        $this->authorize('update', $song);
        return inertia('Admin/Songs/Edit', [
            'song' => $song->load(['lyrics', 'categories']),
            'categories' => Category::all(),
            'genres' => Genre::all(),
            'languages' => Language::all(),
            'styles' => Style::all(),
        ]);
    }

    public function update(SongRequest $request, Song $song)
    {
        $data = $request->validate([
            'title' => 'required',
            'artist' => 'required',
            'album' => 'nullable',
            'genre_id' => 'nullable',
            'language_id' => 'nullable',
            'idea' => 'nullable',
            'transpose' => 'nullable',
            'original_key' => 'nullable',
            'style_id' => 'nullable',
            'status' => 'required',
            'lyrics' => 'nullable',
            'version_label' => 'nullable',
            'category_ids' => 'array',
        ]);

        $this->service->update($song, $data);

        return redirect('/admin/songs');
    }

    public function destroy(Song $song)
    {
        $this->service->delete($song);

        return redirect('/admin/songs');
    }
}