import { Link } from "@inertiajs/react";

const MUSICAL_KEYS = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B",
];

export default function SongForm({
    data,
    setData,
    errors,
    processing,
    submit,
    genres,
    languages,
    styles,
    categories,
    isEditing = false,
}) {

    const toggleCategory = (id) => {
        if (data.category_ids.includes(id)) {
            setData(
                "category_ids",
                data.category_ids.filter((item) => item !== id)
            );
        } else {
            setData("category_ids", [...data.category_ids, id]);
        }
    };

    return (
        <form
            onSubmit={submit}
            className="space-y-6"
        >

            {/* ===================== */}
            {/* GENERAL INFORMATION */}
            {/* ===================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-lg font-semibold mb-5">
                    General Information
                </h2>

                <div className="grid md:grid-cols-2 gap-4">

                    <div>
                        <label className="block mb-1">Title</label>

                        <input
                            className="w-full border rounded-lg p-2"
                            value={data.title}
                            onChange={(e) =>
                                setData("title", e.target.value)
                            }
                        />

                        {errors.title && (
                            <div className="text-red-500 text-sm mt-1">
                                {errors.title}
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1">Artist</label>

                        <input
                            className="w-full border rounded-lg p-2"
                            value={data.artist}
                            onChange={(e) =>
                                setData("artist", e.target.value)
                            }
                        />
                    </div>

                    <div>
                        <label className="block mb-1">Album</label>

                        <input
                            className="w-full border rounded-lg p-2"
                            value={data.album}
                            onChange={(e) =>
                                setData("album", e.target.value)
                            }
                        />
                    </div>

                    <div>
                        <label className="block mb-1">Genre</label>

                        <select
                            className="w-full border rounded-lg p-2"
                            value={data.genre_id}
                            onChange={(e) =>
                                setData("genre_id", e.target.value)
                            }
                        >
                            <option value="">Choose Genre</option>

                            {genres?.map((genre) => (
                                <option key={genre.id} value={genre.id}>
                                    {genre.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1">Language</label>

                        <select
                            className="w-full border rounded-lg p-2"
                            value={data.language_id}
                            onChange={(e) =>
                                setData("language_id", e.target.value)
                            }
                        >
                            <option value="">Choose Language</option>

                            {languages?.map((language) => (
                                <option
                                    key={language.id}
                                    value={language.id}
                                >
                                    {language.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1">Style</label>

                        <select
                            className="w-full border rounded-lg p-2"
                            value={data.style_id}
                            onChange={(e) =>
                                setData("style_id", e.target.value)
                            }
                        >
                            <option value="">Choose Style</option>

                            {styles?.map((style) => (
                                <option
                                    key={style.id}
                                    value={style.id}
                                >
                                    {style.name}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>

            </div>

            {/* ===================== */}
            {/* MUSIC DETAILS */}
            {/* ===================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-lg font-semibold mb-5">
                    Musical Information
                </h2>

                <div className="grid md:grid-cols-3 gap-4">

                    <div>
                        <label className="block mb-1">
                            Original Key
                        </label>

                        <select
                            className="w-full border rounded-lg p-2"
                            value={data.original_key}
                            onChange={(e) =>
                                setData("original_key", e.target.value)
                            }
                        >
                            <option value="">Choose Key</option>

                            {MUSICAL_KEYS.map((key) => (
                                <option
                                    key={key}
                                    value={key}
                                >
                                    {key}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1">
                            Transpose
                        </label>

                        <input
                            className="w-full border rounded-lg p-2"
                            value={data.transpose}
                            onChange={(e) =>
                                setData("transpose", e.target.value)
                            }
                        />
                    </div>

                    <div>
                        <label className="block mb-1">
                            Status
                        </label>

                        <select
                            className="w-full border rounded-lg p-2"
                            value={data.status}
                            onChange={(e) =>
                                setData("status", e.target.value)
                            }
                        >
                            <option value="draft">
                                Draft
                            </option>

                            <option value="published">
                                Published
                            </option>

                        </select>
                    </div>

                </div>

            </div>

            {/* ===================== */}
            {/* IDEA */}
            {/* ===================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-lg font-semibold mb-5">
                    Song Idea / Theme
                </h2>

                <textarea
                    rows={4}
                    className="w-full border rounded-lg p-3"
                    value={data.idea}
                    onChange={(e) =>
                        setData("idea", e.target.value)
                    }
                />

            </div>

            {/* ===================== */}
            {/* CATEGORIES */}
            {/* ===================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-lg font-semibold mb-5">
                    Categories
                </h2>

                <div className="grid md:grid-cols-3 gap-3">

                    {categories.map((category) => (

                        <label
                            key={category.id}
                            className="flex items-center gap-2"
                        >
                            <input
                                type="checkbox"
                                checked={data.category_ids.includes(category.id)}
                                onChange={() => toggleCategory(category.id)}
                            />

                            {category.name}

                        </label>

                    ))}

                </div>

            </div>

            {/* ===================== */}
            {/* LYRICS */}
            {/* ===================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-lg font-semibold mb-5">
                    Lyrics
                </h2>

                <div className="mb-4">

                    <label className="block mb-1">
                        Version Label
                    </label>

                    <input
                        className="w-full border rounded-lg p-2"
                        value={data.version_label}
                        onChange={(e) =>
                            setData("version_label", e.target.value)
                        }
                    />

                </div>

                <textarea
                    rows={18}
                    className="w-full border rounded-lg p-3 font-mono"
                    value={data.lyrics}
                    onChange={(e) =>
                        setData("lyrics", e.target.value)
                    }
                />

            </div>

            {/* ===================== */}
            {/* ACTIONS */}
            {/* ===================== */}

            <div className="flex justify-end gap-3">

                <Link
                    href="/admin/songs"
                    className="px-5 py-2 border rounded-lg"
                >
                    Cancel
                </Link>

                <button
                    type="submit"
                    disabled={processing}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg disabled:opacity-50"
                >
                    {processing
                        ? "Saving..."
                        : isEditing
                            ? "Update Song"
                            : "Create Song"}
                </button>

            </div>

        </form>
    );
}