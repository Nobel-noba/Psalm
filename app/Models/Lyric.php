<?php

class Lyric extends Model
{
    protected $fillable = [
        'song_id',
        'content',
        'version_label',
    ];

    public function song()
    {
        return $this->belongsTo(Song::class);
    }
}