import AdminLayout from "@/Layouts/AdminLayout";
import { useState } from "react";
import { useForm } from "@inertiajs/react";

export default function Index({ logs }) {

    const form = useForm({ url: "" });
    const [preview, setPreview] = useState(null);

    async function previewScrape() {
        
        const res = await fetch(
            `${window.location.origin}/admin/scraper/preview`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                },
                body: JSON.stringify({ url: form.data.url }),
            }
        );
        console.log(res);
        

        const data = await res.json();

        if (data.success) {
            setPreview(data.data);
        }
    }

    function save() {
        form.post('/admin/scraper/save', {
            title: preview.title,
            artist: preview.artist,
            lyrics: preview.lyrics,
            url: form.data.url,
        });
    }

    return (
        <AdminLayout>

            <h1 className="text-xl font-bold mb-4">
                Scraper
            </h1>

            <input
                className="border p-2 w-full"
                placeholder="Paste song URL"
                onChange={e =>
                    form.setData("url", e.target.value)
                }
            />

            <button
                onClick={previewScrape}
                className="bg-blue-600 text-white px-3 py-1 mt-2"
            >
                Preview
            </button>

            {preview && (
                <div className="mt-4 p-4 border">

                    <h2 className="font-bold">
                        {preview.title}
                    </h2>

                    <p>{preview.artist}</p>

                    <pre className="whitespace-pre-wrap mt-2">
                        {preview.lyrics}
                    </pre>

                    <button
                        onClick={save}
                        className="bg-green-600 text-white px-3 py-1 mt-2"
                    >
                        Save Song
                    </button>

                </div>
            )}

            {/* Logs */}
            <div className="mt-6">
                <h3 className="font-bold">Recent Logs</h3>

                {logs.map(log => (
                    <div key={log.id} className="text-sm border p-2 mt-2">
                        {log.url} - {log.status}
                    </div>
                ))}
            </div>

        </AdminLayout>
    );
}