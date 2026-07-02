<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
class ScrapeLog extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'url',
        'status',
        'message',
        'triggered_by',
    ];

    public function user()
    {
        return $this->belongsTo(
            User::class,
            'triggered_by'
        );
    }
}