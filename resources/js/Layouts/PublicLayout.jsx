import { Link } from "@inertiajs/react";

export default function PublicLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow px-6 py-4 flex justify-between">
                <Link href="/" className="font-bold text-xl">
                    LyricsHub
                </Link>

                <div className="space-x-4">
                    <Link href="/songs">Songs</Link>
                    <Link href="/categories">Categories</Link>
                </div>
            </nav>

            {/* Content */}
            <main className="max-w-6xl mx-auto p-6">
                {children}
            </main>
        </div>
    );
}