<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Scout\Searchable;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Song extends Model
{
    use Searchable;
    use HasSlug;

    protected $fillable = [
        'title',
        'artist',
        'album',
        'genre',
        'language',
        'idea',
        'transpose',
        'original_key',
        'style',
        'status',
        'scraped_from',
        'created_by',
    ];

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom([
                'title',
                'artist'
            ])
            ->saveSlugsTo('slug');
    }

    public function lyrics()
    {
        return $this->hasMany(Lyric::class);
    }

    public function categories()
    {
        return $this->belongsToMany(
            Category::class,
            'song_category',  
            'song_id',
            'category_id'
        );
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function toSearchableArray()
    {
        return [
            'title' => $this->title,
            'artist' => $this->artist,
            'album' => $this->album,
        ];
    }
}