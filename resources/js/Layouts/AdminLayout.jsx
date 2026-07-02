import { Link, usePage } from "@inertiajs/react";

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Sidebar */}
            <aside className="w-64 bg-white shadow p-4 space-y-2">
                <h2 className="text-xl font-bold mb-4">
                    Admin Panel
                </h2>

                <Link href="/admin/dashboard" className="block">
                    Dashboard
                </Link>

                {(user?.roles.includes("superadmin") || user?.roles.includes("admin")) && (
                    <>
                        <Link href="/admin/songs" className="block">
                            Songs
                        </Link>

                        <Link href="/admin/categories" className="block">
                            Categories
                        </Link>
                    </>
                )}

                {(user?.roles.includes("superadmin")) && (
                    <>
                        <Link href="/admin/users" className="block">
                            Users
                        </Link>

                        <Link href="/admin/scraper" className="block">
                            Scraper
                        </Link>
                    </>
                )}
            </aside>

            {/* Content */}
            <div className="flex-1 p-6">
                {children}
            </div>
        </div>
    );
}