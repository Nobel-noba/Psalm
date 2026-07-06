import AdminLayout from "@/Layouts/AdminLayout";
import { useForm } from "@inertiajs/react";

export default function Index({ type, items }) {

    const form = useForm({
        name: "",
        description: "",
        code: "",
    });

    function submit(e) {
        e.preventDefault();
        form.post(`/admin/reference-data/${type}`);
        form.reset();
    }

    return (
        <AdminLayout>

            <h1 className="text-2xl font-bold mb-4">
                {type.toUpperCase()}
            </h1>

            {/* CREATE FORM */}
            <form onSubmit={submit} className="space-y-2 mb-6">

                <input
                    className="border p-2 w-full"
                    placeholder="Name"
                    onChange={e =>
                        form.setData("name", e.target.value)
                    }
                />

                {type === "languages" && (
                    <input
                        className="border p-2 w-full"
                        placeholder="Code (en, am, fr...)"
                        onChange={e =>
                            form.setData("code", e.target.value)
                        }
                    />
                )}

                <textarea
                    className="border p-2 w-full"
                    placeholder="Description"
                    onChange={e =>
                        form.setData("description", e.target.value)
                    }
                />

                <button className="bg-blue-600 text-white px-4 py-2">
                    Add
                </button>
            </form>

            {/* LIST */}
            <div className="space-y-2">

                {items.map(item => (
                    <div
                        key={item.id}
                        className="flex justify-between p-2 border"
                    >
                        <div>
                            <div className="font-bold">
                                {item.name}
                            </div>
                            {item.code && (
                                <div className="text-sm text-gray-500">
                                    {item.code}
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() =>
                                form.delete(
                                    `/admin/reference-data/${type}/${item.id}`
                                )
                            }
                            className="text-red-500"
                        >
                            Delete
                        </button>
                    </div>
                ))}

            </div>

        </AdminLayout>
    );
}