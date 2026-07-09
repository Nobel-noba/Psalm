<?php

namespace App\Services\Scraper;

use Illuminate\Support\Facades\Http;
use App\Services\Scraper\Providers\ScraperProviderInterface;

class ScraperService
{
    public function __construct(
        protected iterable $providers
    ) {}

    public function scrape(string $url): ScrapeResult
    {
        try {
            $html = Http::timeout(20)
                ->withHeaders([
                    'User-Agent' => 'Mozilla/5.0',
                ])
                ->get($url)
                ->body();

            foreach ($this->providers as $provider) {
                if ($provider->supports($url)) {
                    return $provider->scrape($html, $url);
                }
            }
            \Log::info("trying");


            throw new \Exception("No provider found");

        } catch (\Throwable $e) {
            \Log::error($e);

            throw new \Exception("Scraper failed: " . $e->getMessage(),500);
        }
    }
}