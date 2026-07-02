<?php

namespace App\Services;

use App\Models\Song;
use App\Models\Lyric;

class SongService
{
    public function create(array $data)
    {
        $song = Song::create([
            'title' => $data['title'],
            'artist' => $data['artist'],
            'album' => $data['album'] ?? null,
            'genre' => $data['genre'] ?? null,
            'language' => $data['language'] ?? null,
            'idea' => $data['idea'] ?? null,
            'transpose' => $data['transpose'] ?? null,
            'original_key' => $data['original_key'] ?? null,
            'style' => $data['style'] ?? null,
            'status' => $data['status'] ?? 'draft',
            'scraped_from' => null,
            'created_by' => auth()->id(),
        ]);

        if (!empty($data['lyrics'])) {
            $song->lyrics()->create([
                'content' => $data['lyrics'],
                'version_label' => 'Original',
            ]);
        }

        if (!empty($data['category_ids'])) {
            $song->categories()->sync($data['category_ids']);
        }

        return $song;
    }

    public function update(Song $song, array $data)
    {
        $song->update([
            'title' => $data['title'],
            'artist' => $data['artist'],
            'album' => $data['album'] ?? null,
            'genre' => $data['genre'] ?? null,
            'language' => $data['language'] ?? null,
            'idea' => $data['idea'] ?? null,
            'transpose' => $data['transpose'] ?? null,
            'original_key' => $data['original_key'] ?? null,
            'style' => $data['style'] ?? null,
            'status' => $data['status'] ?? $song->status,
        ]);

        if (!empty($data['lyrics'])) {
            $song->lyrics()->create([
                'content' => $data['lyrics'],
                'version_label' => $data['version_label'] ?? 'Updated',
            ]);
        }

        if (!empty($data['category_ids'])) {
            $song->categories()->sync($data['category_ids']);
        }

        return $song;
    }

    public function delete(Song $song)
    {
        return $song->delete();
    }
}