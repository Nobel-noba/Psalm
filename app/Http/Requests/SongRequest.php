<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SongRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->user()?->can('create', \App\Models\Song::class)
            || auth()->user()?->can('update', $this->route('song'));
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'artist' => ['required', 'string', 'max:255'],
            'album' => ['nullable', 'string'],
            'genre' => ['nullable', 'string'],
            'language' => ['nullable', 'string'],
            'idea' => ['nullable', 'string'],
            'original_key' => ['nullable', 'string'],
            'transpose' => ['nullable', 'string'],
            'style' => ['nullable', 'string'],

            'status' => ['required', 'in:draft,published'],

            'category_ids' => ['array'],
            'category_ids.*' => ['exists:categories,id'],

            'lyrics' => ['nullable', 'string'],
            'version_label' => ['nullable', 'string'],
        ];
    }
}