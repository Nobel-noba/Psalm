<?php

namespace App\Providers;

use Illuminate\Support\Facades\Gate;
use App\Models\Song;
use App\Models\Category;
use App\Models\User;

use App\Policies\SongPolicy;
use App\Policies\CategoryPolicy;
use App\Policies\UserPolicy;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use App\Services\Scraper\Providers\WikiScraper;
use App\Services\Scraper\ScraperService;


class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {

        $this->app->bind(ScraperService::class, function ($app) {

            return new ScraperService([
                new WikiScraper(),
                // new AzLyricsScraper(),
            ]);
        });
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);
        Gate::policy(Song::class, SongPolicy::class);
        Gate::policy(Category::class, CategoryPolicy::class);
        Gate::policy(User::class, UserPolicy::class);
    }
}
