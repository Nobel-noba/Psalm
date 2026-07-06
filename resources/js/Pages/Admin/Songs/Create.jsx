import { useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import SongForm from "@/Components/Admin/SongForm";

export default function Create({ 
    categories,
    genres,
    languages,
    styles, }) {

    const form = useForm({
        title: "",
        artist: "",
        album: "",

        genre_id: "",
        language_id: "",
        style_id: "",

        idea: "",

        original_key: "",
        transpose: "",

        status: "draft",

        category_ids: [],

        lyrics: "",
        version_label: "Original",
    });

    function submit(e) {
        e.preventDefault();
        form.post(route("admin.songs.store"));
    }

    return (
        <AdminLayout>
            <SongForm
                {...form}
                categories={categories}
                genres={genres}
                languages={languages}
                styles={styles}
                submit={submit}
            />
        </AdminLayout>
    );
}