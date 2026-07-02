import { useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Create({ categories }) {

    const { data, setData, post, processing } = useForm({
        title: "",
        artist: "",
        album: "",
        genre: "",
        language: "",
        idea: "",
        transpose: "",
        original_key: "",
        style: "",
        status: "draft",
        lyrics: "",
        category_ids: [],
    });

    function submit(e) {
        e.preventDefault();
        post("/admin/songs");
    }

    return (
        <AdminLayout>
            <h1 className="text-2xl font-bold mb-4">Create Song</h1>

            <form onSubmit={submit} className="space-y-3">

                <input
                    placeholder="Title"
                    className="w-full p-2 border"
                    onChange={e => setData("title", e.target.value)}
                />

                <input
                    placeholder="Artist"
                    className="w-full p-2 border"
                    onChange={e => setData("artist", e.target.value)}
                />

                <textarea
                    placeholder="Lyrics"
                    className="w-full p-2 border h-40"
                    onChange={e => setData("lyrics", e.target.value)}
                />

                <button
                    disabled={processing}
                    className="bg-green-600 text-white px-4 py-2"
                >
                    Save
                </button>

            </form>
        </AdminLayout>
    );
}