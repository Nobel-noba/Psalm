import PublicLayout from "@/Layouts/PublicLayout2";
import { Link } from "@inertiajs/react";

export default function Songs({ songs }) {
    return (
        <PublicLayout>
            <h1 className="text-2xl font-bold mb-4">Songs</h1>

            <div className="space-y-3">
                {songs.data.map(song => (
                    <Link
                        key={song.id}
                        href={`/songs/${song.slug}`}
                        className="block p-4 bg-white shadow hover:bg-gray-50 transition"
                    >
                        <div className="font-bold">
                            {song.title}
                        </div>

                        <div className="text-sm text-gray-600">
                            {song.artist}
                        </div>
                    </Link>
                ))}
            </div>
        </PublicLayout>
    );
}