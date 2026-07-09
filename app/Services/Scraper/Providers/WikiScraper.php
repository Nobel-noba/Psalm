<?php

namespace App\Services\Scraper\Providers;

use App\Services\Scraper\ScrapeResult;
use Symfony\Component\DomCrawler\Crawler;

class WikiScraper implements ScraperProviderInterface
{
    public function supports(string $url): bool
    {
        return str_contains($url, 'wikimezmur.org');
    }

    public function scrape(string $html, string $url): ScrapeResult
    {
        $crawler = new Crawler($html);

        // ----------------------------
        // 1. TITLE
        // ----------------------------
        $title = $crawler->filter('h1')->count()
            ? $crawler->filter('h1')->first()->text()
            : 'Unknown Title';

        // ----------------------------
        // 2. ARTIST (best-effort extraction)
        // WikiMezmur sometimes includes it in headings or metadata
        // ----------------------------
        $artist = null;

        if ($crawler->filter('h2')->count()) {
            $artist = trim($crawler->filter('h2')->first()->text());
        }

        // fallback: try meta tags
        if (!$artist && $crawler->filter('meta[name="description"]')->count()) {
            $artist = $crawler
                ->filter('meta[name="description"]')
                ->attr('content');
        }

        // ----------------------------
        // 3. LYRICS EXTRACTION (MAIN PART)
        // ----------------------------
        $lyrics = '';

        // Try common content containers first
        $possibleSelectors = [
            '.mw-parser-output',
            '.content',
            '.post-content',
            'article',
            '.lyrics',
        ];

        foreach ($possibleSelectors as $selector) {
            if ($crawler->filter($selector)->count()) {
                $lyrics = $crawler->filter($selector)->first()->text();
                break;
            }
        }

        // fallback: body text
        if (!$lyrics) {
            $lyrics = $crawler->filter('body')->text();
        }

        // ----------------------------
        // 4. CLEANUP
        // ----------------------------
        $lyrics = $this->cleanText($lyrics);

        return new ScrapeResult(
            title: trim($title),
            artist: trim($artist ?? 'Unknown Artist'),
            lyrics: $lyrics,
            sourceUrl: $url
        );
    }

    private function cleanText(string $text): string
    {
        return collect(explode("\n", $text))
            ->map(fn ($line) => trim($line))
            ->filter(fn ($line) => $line !== '')
            ->implode("\n");
    }
}