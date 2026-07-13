import { Link } from "@inertiajs/react";
import {
    Eye,
    Globe,
    KeyRound,
    Sparkles,
    Tag,
} from "lucide-react";

export default function SongCard({ song, href }) {

    // interface SongCardProps {
    //     song: Song;
    //     href:string;
    // }
    return (
        <Link
            href={href}
            className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between h-full"
        >
            <div>
                {/* Genre & Categories */}
                <div className="flex justify-between items-start gap-2 mb-3">
                    {/* <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold uppercase">
                        {song?.genre || "Uncategorized"}
                    </span> */}

                    <div className="flex flex-wrap justify-end gap-1">
                        {song?.categories?.map((category) => (
                            <span
                                key={category.id}
                                className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[10px] font-medium"
                            >
                                {category.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Title */}
                <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {song?.title}
                </h3>

                {/* Artist */}
                <p className="text-slate-500 text-sm font-medium mb-3">
                    by {song?.artist}
                </p>

                {/* Idea */}
                {song?.idea && (
                    <p className="text-slate-600 text-xs italic line-clamp-2 mb-4">
                        "{song?.idea}"
                    </p>
                )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 pt-3 mt-auto space-y-2">
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500">

                    {song?.original_key && (
                        <div className="flex items-center gap-1">
                            <KeyRound className="w-3.5 h-3.5" />
                            <span>{song.original_key}</span>
                        </div>
                    )}

                    {/* {song?.style && (
                        <div className="flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{song?.style}</span>
                        </div>
                    )}

                    {song?.language && (
                        <div className="flex items-center gap-1">
                            <Globe className="w-3.5 h-3.5" />
                            <span>{song.language}</span>
                        </div>
                    )} */}

                    {song?.album && (
                        <div className="flex items-center gap-1">
                            <Tag className="w-3.5 h-3.5" />
                            <span>{song.album}</span>
                        </div>
                    )}
                </div>

                <div className="flex justify-between items-center text-xs font-semibold text-indigo-600">
                    <span>View Full Lyrics</span>

                    <Eye className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </Link>
    );
}