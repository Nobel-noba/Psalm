<?php

namespace App\Services\Scraper\Providers;

use App\Services\Scraper\ScrapeResult;

interface ScraperProviderInterface
{
    public function supports(string $url): bool;

    public function scrape(string $html, string $url): ScrapeResult;
}