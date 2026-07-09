import { Music } from "lucide-react";
import { Link } from "@inertiajs/react";

export default function Logo() {
    return (
        <Link
            href={route("home")}
            className="flex items-center gap-2.5"
        >
            <div className="p-2 bg-indigo-600 rounded-xl shadow-md">
                <Music className="w-5 h-5 text-white" />
            </div>

            <span className="font-bold text-xl tracking-tight">
                LyricsHub
            </span>
        </Link>
    );
}