<?php

namespace App\Services\Scraper;

class ScrapeResult
{
    public function __construct(
        public string $title,
        public string $artist,
        public string $lyrics,
        public string $sourceUrl,
    ) {}
}