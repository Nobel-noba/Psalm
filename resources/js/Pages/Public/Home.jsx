
import { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";

import PublicLayout from "@/Layouts/PublicLayout";
import SongCard from "@/Components/Song/SongCard";
import SearchBar from "@/Components/Shared/SearchBar";

import {
    Search,
    Flame,
    Library,
    Sparkles,
    Languages,
    ChevronRight,
    Music,
} from "lucide-react";

export default function Home({ songs, genres, styles }) {
    const { categories } = usePage().props;


    const categoryColors = [
        "from-indigo-500 to-indigo-600 shadow-indigo-100",
        "from-rose-500 to-rose-600 shadow-rose-100",
        "from-emerald-500 to-emerald-600 shadow-emerald-100",
        "from-amber-500 to-amber-600 shadow-amber-100",
        "from-sky-500 to-sky-600 shadow-sky-100",
    ];

    return (
        <div className="space-y-16 animate-fade-in">
            {/* Hero */}
            <section className="relative overflow-visible rounded-3xl bg-slate-900 px-6 py-12 text-center text-white shadow-xl md:py-20 lg:px-16">                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

                <div className="relative mx-auto max-w-3xl space-y-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Discover & Learn Lyrics
                    </span>

                    <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                        Your Ultimate Hub for
                        <br />
                        <span className="bg-gradient-to-r from-indigo-400 to-violet-300 bg-clip-text text-transparent">
                            Music Lyrics & Chords
                        </span>
                    </h1>

                    <p className="mx-auto max-w-xl text-base font-medium text-slate-300 sm:text-lg">
                        Search thousands of lyrics, explore original keys,
                        rhythmic styles and transpose chords instantly.
                    </p>

                    <SearchBar
                        placeholder="Search songs, artists, lyrics, albums..."
                        className="max-w-2xl mx-auto pt-4"
                    />
                </div>
            </section>

            {/* Categories */}
            <section className="space-y-6">
                <div className="flex items-end justify-between">
                    <div>
                        <h2 className="flex items-center gap-2 text-2xl font-extrabold">
                            <Library className="h-6 w-6 text-indigo-600" />
                            Browse by Category
                        </h2>

                        <p className="text-sm text-slate-500">
                            Explore curated music collections
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                    {categories?.map((category, index) => (
                        <Link
                            key={category.id}
                            href={route(
                                "categories.show",
                                category.slug
                            )}
                            className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-left text-white shadow-md transition-all hover:-translate-y-1 hover:shadow-lg ${
                                categoryColors[
                                    index % categoryColors.length
                                ]
                            }`}
                        >
                            <div className="absolute right-0 top-0 p-2 opacity-10 group-hover:opacity-20">
                                <Music className="h-16 w-16" />
                            </div>

                            <h3 className="text-lg font-bold">
                                {category.name}
                            </h3>

                            <p className="mt-1 line-clamp-2 text-xs text-white/80">
                                {category.description ??
                                    `Browse ${category.name} songs`}
                            </p>

                            <div className="mt-4 flex items-center gap-1 text-[11px] font-bold uppercase">
                                Explore
                                <ChevronRight className="h-3.5 w-3.5" />
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Latest Songs */}
            <section className="space-y-6">
                <div className="flex items-end justify-between">
                    <div>
                        <h2 className="flex items-center gap-2 text-2xl font-extrabold">
                            <Flame className="h-6 w-6 animate-pulse text-orange-500" />
                            Latest Lyrics Releases
                        </h2>

                        <p className="text-sm text-slate-500">
                            Recently published songs
                        </p>
                    </div>

                    <Link
                        href={route("songs.index")}
                        className="flex items-center gap-1 text-sm font-bold text-indigo-600 hover:text-indigo-800"
                    >
                        Browse All

                        <ChevronRight className="h-4 w-4" />
                    </Link>
                </div>

                {songs.length ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {songs.map((song) => (
                            <SongCard
                                key={song.id}
                                song={song.title}
                                href={route(
                                    "songs.show",
                                    song.slug
                                )}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                        <Music className="mx-auto mb-3 h-12 w-12 text-slate-300" />

                        <p className="font-medium text-slate-500">
                            No songs have been published yet.
                        </p>
                    </div>
                )}
            </section>

            {/* Genres & Styles */}
            <section className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:grid-cols-2">
                <div>
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold">
                        <Languages className="h-5 w-5 text-indigo-600" />
                        Popular Genres
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {genres.map((genre) => (
                            <Link
                                key={genre.id}
                                href={route("songs.index", {
                                    genre,
                                })}
                                className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
                            >
                                {genre.name}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold">
                        <Sparkles className="h-5 w-5 text-violet-600" />
                        Rhythmic Styles
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {styles.map((style) => (
                            <Link
                                key={style.id}
                                href={route("songs.index", {
                                    style,
                                })}
                                className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
                            >
                                {style.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

Home.layout = (page) => <PublicLayout>{page}</PublicLayout>;



