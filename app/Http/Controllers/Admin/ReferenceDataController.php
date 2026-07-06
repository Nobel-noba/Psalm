<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ReferenceDataController extends Controller
{
    private function model(string $type)
    {
        return match ($type) {

            'genres' => \App\Models\Genre::class,
            'languages' => \App\Models\Language::class,
            'styles' => \App\Models\Style::class,
            'categories' => \App\Models\Category::class,

            default => abort(404),
        };
    }
    public function index($type)
    {
        $model = $this->model($type);

        return inertia('Admin/ReferenceData/Index', [
            'type' => $type,
            'items' => $model::latest()->get(),
        ]);
    }
    public function store(Request $request, $type)
    {
        $model = $this->model($type);

        $data = $request->validate([
            'name' => ['required', 'string'],
            'description' => ['nullable', 'string'],
        ]);

        if ($type === 'languages') {
            $data['code'] = $request->code;
        }

        $model::create($data);

        return back();
    }
    public function update(Request $request, $type, $id)
    {
        $model = $this->model($type);

        $item = $model::findOrFail($id);

        $item->update($request->only(['name', 'description', 'code']));

        return back();
    }
    public function destroy($type, $id)
    {
        $model = $this->model($type);
    
        $model::destroy($id);
    
        return back();
    }
}
