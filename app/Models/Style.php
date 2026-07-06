<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Style extends Model
{
    /** @use HasFactory<\Database\Factories\StyleFactory> */
    use HasFactory;
    
    protected $fillable = [
        'name',
        'description',
        'description',
    ];

    public function songs()
    {
        return $this->hasMany(Song::class);
    }
}
