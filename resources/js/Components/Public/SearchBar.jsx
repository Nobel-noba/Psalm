import { useState, useEffect } from "react";
import { router } from "@inertiajs/react";

export default function SearchBar() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);

    // Debounce logic
    useEffect(() => {
        const delay = setTimeout(() => {
            if (query.length < 2) {
                setResults([]);
                return;
            }

            fetchSuggestions(query);
        }, 300);

        return () => clearTimeout(delay);
    }, [query]);

    useEffect(() => {
        const handleClickOutside = () => {
            setShow(false);
        };
    
        document.addEventListener("click", handleClickOutside);
    
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, []);

    const fetchSuggestions = async (q) => {
        setLoading(true);

        try {
            const res = await fetch(`/api/search/suggestions?q=${q}`);
            const data = await res.json();
            setResults(data);
            setShow(true);
        } catch (err) {
            console.error(err);
        }

        setLoading(false);
    };

    const goToSong = (slug) => {
        setShow(false);
        setQuery("");
        router.visit(`/songs/${slug}`);
    };

    const submitSearch = (e) => {
        e.preventDefault();
        router.visit(`/search?q=${query}`);
    };

    return (
        <div className="relative w-full max-w-lg" onClick={(e) => e.stopPropagation()}>

            {/* Input */}
            <form onSubmit={submitSearch}>
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setShow(true)}
                    placeholder="Search songs, artists..."
                    className="w-full border p-2 rounded"
                />
            </form>

            {/* Dropdown */}
            {show && query.length >= 2 && (
                <div className="absolute bg-white w-full shadow mt-1 rounded z-50">

                    {loading && (
                        <div className="p-2 text-sm text-gray-500">
                            Loading...
                        </div>
                    )}

                    {!loading && results.length === 0 && (
                        <div className="p-2 text-sm text-gray-500">
                            No results found
                        </div>
                    )}

                    {results.map(song => (
                        <div
                            key={song.id}
                            onClick={() => goToSong(song.slug)}
                            className="p-2 hover:bg-gray-100 cursor-pointer"
                        >
                            <div className="font-medium">
                                {song.title}
                            </div>
                            <div className="text-xs text-gray-500">
                                {song.artist}
                            </div>
                        </div>
                    ))}

                </div>
            )}
        </div>
    );
}