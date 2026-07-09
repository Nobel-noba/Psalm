import { Link } from "@inertiajs/react";

export default function GuestMenu() {
    return (
        <div className="flex items-center gap-2">
            <Link
                href={route("login")}
                className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors"
            >
                Sign In
            </Link>

            <Link
                href={route("register")}
                className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-colors"
            >
                Create Account
            </Link>
        </div>
    );
}