import AdminLayout from "@/Layouts/AdminLayout";

export default function Dashboard({ stats }) {
    return (
        <AdminLayout>
            <h1 className="text-2xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div className="bg-white p-4 shadow rounded">
                    <h2 className="text-sm text-gray-500">Total Songs</h2>
                    <p className="text-xl font-bold">{stats.songs}</p>
                </div>

                <div className="bg-white p-4 shadow rounded">
                    <h2 className="text-sm text-gray-500">Lyrics</h2>
                    <p className="text-xl font-bold">{stats.lyrics}</p>
                </div>

                <div className="bg-white p-4 shadow rounded">
                    <h2 className="text-sm text-gray-500">Categories</h2>
                    <p className="text-xl font-bold">{stats.categories}</p>
                </div>

            </div>
        </AdminLayout>
    );
}