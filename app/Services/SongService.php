<?php

namespace App\Services;

use App\Models\Song;
use App\Models\Lyric;
use Illuminate\Support\Facades\DB;

class SongService
{
    public function create(array $data): Song
    {
        return DB::transaction(function () use ($data) {

            $song = Song::create([
                'title' => $data['title'],
                'artist' => $data['artist'],
                'album' => $data['album'] ?? null,

                'genre_id' => $data['genre_id'] ?? null,
                'language_id' => $data['language_id'] ?? null,
                'style_id' => $data['style_id'] ?? null,

                'idea' => $data['idea'] ?? null,
                'transpose' => $data['transpose'] ?? null,
                'original_key' => $data['original_key'] ?? null,

                'status' => $data['status'] ?? 'draft',
                'scraped_from' => null,
                'created_by' => auth()->id(),
            ]);

            // Lyrics
            if (!empty($data['lyrics'])) {
                $song->lyrics()->create([
                    'content' => $data['lyrics'],
                    'version_label' => 'Original',
                    'is_default' => true,
                ]);
            }

            // Categories
            $song->categories()->sync($data['category_ids'] ?? []);

            return $song;
        });
    }

    public function update(Song $song, array $data): Song
    {
        return DB::transaction(function () use ($song, $data) {
    
            $song->update([
                'title' => $data['title'],
                'artist' => $data['artist'],
                'album' => $data['album'] ?? null,
    
                'genre_id' => $data['genre_id'] ?? null,
                'language_id' => $data['language_id'] ?? null,
                'style_id' => $data['style_id'] ?? null,
    
                'idea' => $data['idea'] ?? null,
                'transpose' => $data['transpose'] ?? null,
                'original_key' => $data['original_key'] ?? null,
    
                'status' => $data['status'] ?? $song->status,
            ]);
    
            // Lyrics versioning (important improvement)
            if (!empty($data['lyrics'])) {
    
                // Optional improvement: mark previous default as false
                $song->lyrics()->update([
                    'is_default' => false
                ]);
    
                $song->lyrics()->create([
                    'content' => $data['lyrics'],
                    'version_label' => $data['version_label'] ?? 'Updated',
                    'is_default' => true,
                ]);
            }
    
            // Categories
            $song->categories()->sync($data['category_ids'] ?? []);
    
            return $song;
        });
    }

    public function delete(Song $song)
    {
        return $song->delete();
    }
}