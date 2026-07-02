import PublicLayout from "@/Layouts/PublicLayout";

export default function Songs({ songs }) {
    return (
        <PublicLayout>
            <h1 className="text-2xl font-bold mb-4">Songs</h1>

            <div className="space-y-3">
                {songs.data.map(song => (
                    <div key={song.id} className="p-4 bg-white shadow">
                        <h2 className="font-bold">{song.title}</h2>
                        <p>{song.artist}</p>
                    </div>
                ))}
            </div>
        </PublicLayout>
    );
}