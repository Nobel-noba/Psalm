import PublicLayout from "@/Layouts/PublicLayout2";
import { Link } from "@inertiajs/react";

export default function Search({ songs, query }) {
    return (
        <PublicLayout>
            <h1 className="text-xl font-bold mb-4">
                Results for "{query}"
            </h1>

            <div className="space-y-3">
                {songs.map(song => (
                    <Link
                        key={song.id}
                        href={`/songs/${song.slug}`}
                        className="block p-4 bg-white shadow"
                    >
                        <div className="font-bold">{song.title}</div>
                        <div className="text-sm text-gray-600">
                            {song.artist}
                        </div>
                    </Link>
                ))}
            </div>
        </PublicLayout>
    );
}