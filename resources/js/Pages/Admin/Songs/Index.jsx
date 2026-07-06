import AdminLayout from "@/Layouts/AdminLayout";
import { Link } from "@inertiajs/react";


export default function Index({ songs }) {
    return (
        <AdminLayout>
            <div className="flex justify-between mb-4">
                <h1 className="text-2xl font-bold">Songs</h1>

                <Link
                    href="/admin/songs/create"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Create
                </Link>
            </div>

            <div className="space-y-3">
                {songs.data.map(song => (
                    <div key={song.id} className="p-4 bg-white shadow">
                        <h2 className="font-bold">
                            {song.title}
                        </h2>
                        <p>{song.artist}</p>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}