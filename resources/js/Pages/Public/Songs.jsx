import React, { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import PublicLayout from "@/Layouts/PublicLayout";

import {
    Search,
    SlidersHorizontal,
    X,
    ChevronLeft,
    ChevronRight,
    Music,
    ArrowUp,
    ArrowDown,
    ArrowUpDown,
} from "lucide-react";


function Songs({
    songs,
    categories,
    filters,
}) {

    const [search, setSearch] = useState(filters.search ?? "");

    const [selectedGenre, setSelectedGenre] = useState(
        filters.genre ?? ""
    );

    const [selectedCategory, setSelectedCategory] = useState(
        filters.category ?? ""
    );

    const [sortBy, setSortBy] = useState(
        filters.sortBy ?? "title"
    );

    const [sortOrder, setSortOrder] = useState(
        filters.sortOrder ?? "asc"
    );


    const [showMobileFilters,setShowMobileFilters] =
        useState(false);



    const genres = [
        "Pop",
        "Rock",
        "Gospel",
        "Classical",
        "Amharic"
    ];

    const [filterChanged,setFilterChanged] = useState(false);


    const updateFilters = () => {

        router.get(
            route("songs.index"),
            {
                search,
                genre: selectedGenre,
                category: selectedCategory,
                sortBy,
                sortOrder,
                page: 1,
            },
            {
                preserveState:true,
                replace:true
            }
        );
    
    };



    useEffect(()=>{

        if(!filterChanged){
            return;
        }
    
    
        const timer=setTimeout(()=>{
    
            updateFilters();
    
            setFilterChanged(false);
    
        },400);
    
    
        return ()=>clearTimeout(timer);
    
    
    },[
        search,
        selectedGenre,
        selectedCategory,
        sortBy,
        sortOrder,
        filterChanged
    ]);




    const clearFilters=()=>{

        setSearch("");
        setSelectedGenre("");
        setSelectedCategory("");
        setSortBy("title");
        setSortOrder("asc");

    };



    const handleSort=(field)=>{

        setFilterChanged(true);
    
        if(sortBy===field){
    
            setSortOrder(
                sortOrder==="asc"
                ?"desc"
                :"asc"
            );
    
        }else{
    
            setSortBy(field);
            setSortOrder("asc");
    
        }
    
    };



return (

<div className="space-y-6">


{/* HEADER */}

<div className="
flex flex-col md:flex-row 
justify-between items-start 
md:items-center gap-4
border-b pb-5
">


<div>

<h1 className="
text-3xl font-extrabold
text-slate-900
">
Lyrics Directory
</h1>


<p className="text-sm text-slate-500">

Showing {songs?.total} published songs

</p>


</div>



<button

onClick={()=>setShowMobileFilters(true)}

className="
md:hidden flex items-center gap-2
border rounded-xl px-4 py-2
"

>

<SlidersHorizontal size={18}/>
Filters

</button>


</div>





<div className="
flex flex-col md:flex-row
gap-8
">



{/* FILTER SIDEBAR */}

<aside className="
hidden md:block
w-64
bg-white
border
rounded-2xl
p-6
space-y-5
">


<div className="
flex justify-between
border-b pb-3
">

<h2 className="font-bold">

Filters

</h2>


<button

onClick={clearFilters}

className="
text-indigo-600 text-sm
"

>
Reset
</button>


</div>




<select

value={selectedCategory}

onChange={e=>{
    setSelectedCategory(e.target.value);
    setFilterChanged(true);
}}

className="w-full rounded-xl border"

>

<option value="">
All Categories
</option>


{
categories?.map(category=>(

<option

key={category.id}

value={category.slug}

>

{category.name}

</option>

))

}


</select>





<select

value={selectedGenre}

onChange={e=>{
    setSelectedGenre(e.target.value);
    setFilterChanged(true);
}}

className="w-full rounded-xl border"

>

<option value="">
All Genres
</option>


{
genres.map(g=>(

<option key={g}>
{g}
</option>

))
}


</select>



</aside>







{/* CONTENT */}

<div className="flex-1 space-y-6">



{/* SEARCH */}

<div className="
relative
">

<Search

className="
absolute left-4 top-3.5
text-slate-400
"

/>


<input

value={search}

onChange={e=>{
    setSearch(e.target.value);
    setFilterChanged(true);
}}

placeholder="
Search title, artist, album...
"

className="
w-full
pl-12
rounded-2xl
border
py-3
"

/>



{
search &&

<button

onClick={()=>setSearch("")}

className="
absolute right-4 top-3
"

>

<X size={18}/>

</button>

}


</div>








{/* TABLE */}


<div className="
bg-white
border
rounded-2xl
overflow-hidden
">


<table className="
w-full text-left
">


<thead className="bg-slate-50">


<tr>


{
[
"title",
"artist",
"album",
"genre",
"language"
]
.map(column=>(


<th

key={column}

onClick={()=>handleSort(column)}

className="
px-6 py-4
text-xs
uppercase
cursor-pointer
"

>


<div className="flex gap-2">

{column}


{
sortBy===column ?

sortOrder==="asc"
?
<ArrowUp size={14}/>
:
<ArrowDown size={14}/>

:
<ArrowUpDown size={14}/>
}


</div>


</th>


))

}


</tr>


</thead>





<tbody>


{
songs?.data.map(song=>(


<tr

key={song?.id}

onClick={()=>router.visit(
route(
"songs.show",
song?.slug
)
)}

className="
hover:bg-indigo-50
cursor-pointer
border-t
"


>


<td className="px-6 py-4">

<div className="font-bold">

{song?.title}

</div>


</td>



<td className="px-6 py-4">

{song?.artist}

</td>



<td className="px-6 py-4">

{song?.album ?? "-"}

</td>



<td className="px-6 py-4">

<span className="
bg-indigo-50
text-indigo-700
px-3 py-1
rounded-full
text-xs
">

{/* {song?.genre ?? "None"} */}

</span>


</td>



<td className="px-6 py-4">

{/* {song?.language ?? "-"} */}

</td>



</tr>


))


}


</tbody>



</table>


</div>






{/* EMPTY */}

{
songs.data.length===0 &&

<div className="
text-center
p-12
border
rounded-xl
">

<Music
className="
mx-auto text-slate-300
"
/>


<h3 className="font-bold">

No songs found

</h3>


<button

onClick={clearFilters}

className="
bg-indigo-600
text-white
px-4 py-2
rounded-xl
mt-4
"

>

Reset

</button>


</div>

}




{/* PAGINATION */}


{
songs.links.length>3 &&


<div className="
flex justify-between
items-center
">


<button

disabled={!songs.prev_page_url}

onClick={()=>
router.visit(
songs.prev_page_url
)
}

>

<ChevronLeft/>

</button>





<button

disabled={!songs.next_page_url}

onClick={()=>
router.visit(
songs.next_page_url
)
}

>

<ChevronRight/>

</button>



</div>


}



</div>


</div>


</div>

);

}

Songs.layout = page => (
    <PublicLayout children={page}/>
);


export default Songs;