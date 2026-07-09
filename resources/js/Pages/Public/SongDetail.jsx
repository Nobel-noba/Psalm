import PublicLayout from "@/Layouts/PublicLayout2";
import { useState } from "react";

export default function SongDetail({ song }) {

    const [activeLyric, setActiveLyric] = useState(
        song.lyrics?.[0]?.id
    );

    const currentLyric = song.lyrics?.find(
        l => l.id === activeLyric
    );

    return (
        <PublicLayout>
            <div className="bg-white p-6 shadow">

                <h1 className="text-3xl font-bold">
                    {song.title}
                </h1>

                <p className="text-gray-600">
                    {song.artist}
                </p>

                <div className="mt-2 text-sm">
                    <span>Album: {song.album}</span> |{" "}
                    <span>Genre: {song.genre}</span> |{" "}
                    <span>Key: {song.original_key}</span>
                </div>

                {/* Categories */}
                <div className="mt-3 flex gap-2">
                    {song.categories.map(cat => (
                        <span
                            key={cat.id}
                            className="bg-gray-200 px-2 py-1 text-sm rounded"
                        >
                            {cat.name}
                        </span>
                    ))}
                </div>

                {/* Lyrics Tabs */}
                <div className="mt-6 border-b pb-2 flex gap-2">
                    {song.lyrics.map(lyric => (
                        <button
                            key={lyric.id}
                            onClick={() => setActiveLyric(lyric.id)}
                            className={`px-3 py-1 text-sm rounded ${
                                activeLyric === lyric.id
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-200"
                            }`}
                        >
                            {lyric.version_label}
                        </button>
                    ))}
                </div>

                {/* Lyrics Content */}
                <pre className="whitespace-pre-wrap mt-4 text-gray-800">
                    {currentLyric?.content}
                </pre>

            </div>
        </PublicLayout>
    );
}