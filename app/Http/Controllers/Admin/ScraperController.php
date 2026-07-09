<?php

namespace App\Http\Controllers\Admin;


use Illuminate\Http\Request;
use App\Services\Scraper\ScraperService;
use App\Models\ScrapeLog;
use App\Models\Song;
use App\Models\Lyric;
use App\Http\Controllers\Controller;


class ScraperController extends Controller
{
    public function index()
    {
        return inertia('Admin/Scraper/Index', [
            'logs' => ScrapeLog::latest()->take(20)->get(),
        ]);
    }

    public function preview(Request $request, ScraperService $scraper)
    {
        $request->validate([
            'url' => 'required|url',
        ]);

        try {
            $result = $scraper->scrape($request->url);

            return response()->json([
                'success' => true,
                'data' => $result,
            ]);

        } catch (\Exception $e) {

            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }
}