<?php

namespace App\Http\Controllers\Public;


use App\Http\Controllers\Controller;
use App\Models\Song;
use Illuminate\Http\Request;


class SearchController extends Controller
{

    public function suggestions(Request $request)
    {

        $query = $request->get('q');


        return Song::query()

            ->where('status','published')

            ->where(function($q) use($query){

                $q->where('title','like',"%{$query}%")
                  ->orWhere('artist','like',"%{$query}%");

            })

            ->limit(8)

            ->get([
                'id',
                'title',
                'artist',
                'slug'
            ]);

    }

}