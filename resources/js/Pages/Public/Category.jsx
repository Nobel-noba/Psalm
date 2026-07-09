import PublicLayout from "@/Layouts/PublicLayout2";
import { Link } from "@inertiajs/react";

export default function Category({ category, songs }) {
    return (
        <PublicLayout>
            <h1 className="text-2xl font-bold mb-4">
                {category.name}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {songs.data.map(song => (
                    <Link
                        key={song.id}
                        href={`/songs/${song.slug}`}
                        className="p-4 bg-white shadow"
                    >
                        <div className="font-bold">{song.title}</div>
                        <div>{song.artist}</div>
                    </Link>
                ))}
            </div>
        </PublicLayout>
    );
}