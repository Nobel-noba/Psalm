import { Music } from "lucide-react";

export default function Footer() {

    return (

        <footer className="bg-slate-900 text-slate-400 py-12 mt-12">

            <div className="max-w-7xl mx-auto px-6">

                <div className="flex flex-col md:flex-row justify-between items-center">

                    <div className="flex items-center gap-2 text-white">

                        <div className="p-2 bg-indigo-600 rounded-lg">

                            <Music className="w-4 h-4"/>

                        </div>

                        <span className="font-bold">

                            LyricsHub

                        </span>

                    </div>

                    <p className="text-xs mt-4 md:mt-0">

                        © {new Date().getFullYear()} LyricsHub

                    </p>

                </div>

            </div>

        </footer>

    );

}