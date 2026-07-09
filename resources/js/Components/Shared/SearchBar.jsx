import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { Search } from "lucide-react";

export default function SearchBar({
    placeholder = "Search songs, artists, lyrics...",
    className = "",
}) {

    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);

    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);


    /*
    |--------------------------------------------------------------------------
    | Debounced Search Suggestions
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const timer = setTimeout(() => {

            if(query.length < 2){

                setResults([]);
                return;

            }

            fetchSuggestions(query);

        },300);


        return () => clearTimeout(timer);


    },[query]);



    /*
    |--------------------------------------------------------------------------
    | Close dropdown when clicking outside
    |--------------------------------------------------------------------------
    */

    useEffect(()=>{

        const close = () => setShow(false);

        document.addEventListener(
            "click",
            close
        );


        return ()=>{

            document.removeEventListener(
                "click",
                close
            );

        };


    },[]);



    async function fetchSuggestions(value){

        setLoading(true);


        try {

            const response = await fetch(
                route(
                    "search.suggestions",
                    {
                        q:value
                    }
                )
            );


            const data = await response.json();


            setResults(data);

            setShow(true);


        }catch(error){

            console.error(
                "Search error:",
                error
            );

        }


        setLoading(false);

    }



    function openSong(slug){

        setShow(false);

        setQuery("");

        router.visit(
            route(
                "songs.show",
                slug
            )
        );

    }



    function submitSearch(e){

        e.preventDefault();


        if(!query.trim()){

            return;

        }


        router.get(
            route("songs.index"),
            {
                search:query
            }
        );

    }



    return (

        <div
            className={`relative ${className}`}
            onClick={(e)=>e.stopPropagation()}
        >


            <form
                onSubmit={submitSearch}
                className="relative"
            >

                <Search
                    className="
                        absolute 
                        left-4 
                        top-1/2 
                        -translate-y-1/2
                        w-5
                        h-5
                        text-slate-400
                    "
                />


                <input

                    value={query}

                    onChange={
                        e=>setQuery(e.target.value)
                    }

                    onFocus={
                        ()=>setShow(true)
                    }

                    placeholder={placeholder}

                    className="
                        w-full
                        pl-12
                        pr-28
                        py-4
                        rounded-2xl
                        bg-white
                        text-slate-900
                        shadow-lg
                        border
                        border-slate-200
                        focus:outline-none
                        focus:ring-4
                        focus:ring-indigo-500/20
                    "

                />


                <button
                    type="submit"
                    className="
                        absolute
                        right-2
                        top-1/2
                        -translate-y-1/2
                        px-5
                        py-2
                        rounded-xl
                        bg-indigo-600
                        text-white
                        text-sm
                        font-semibold
                        hover:bg-indigo-700
                    "
                >

                    Search

                </button>


            </form>



            {
            show && query.length >=2 && (

                <div
                    className="
                        absolute
                        top-full
                        mt-2
                        w-full
                        bg-white
                        rounded-xl
                        shadow-xl
                        border
                        border-slate-200
                        z-50
                        overflow-hidden
                    "
                >


                    {
                    loading && (

                        <div className="p-4 text-sm text-slate-500">

                            Searching...

                        </div>

                    )
                    }



                    {
                    !loading &&
                    results.length===0 && (

                        <div className="p-4 text-sm text-slate-500">

                            No songs found

                        </div>

                    )
                    }



                    {
                    results.map(song=>(

                        <button

                            key={song.id}

                            onClick={
                                ()=>openSong(song.slug)
                            }

                            className="
                                w-full
                                text-left
                                px-4
                                py-3
                                hover:bg-indigo-50
                                transition
                            "

                        >

                            <div
                                className="
                                    font-semibold
                                    text-slate-800
                                "
                            >
                                {song.title}
                            </div>


                            <div
                                className="
                                    text-xs
                                    text-slate-500
                                "
                            >
                                {song.artist}
                            </div>


                        </button>


                    ))
                    }



                </div>

            )
            }


        </div>

    );

}