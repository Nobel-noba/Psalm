import { Link } from "@inertiajs/react";
import { Music, KeyRound, Globe, Sparkles } from "lucide-react";


export default function SongTable({songs})
{

return (

<div className="
bg-white
border
border-slate-200
rounded-2xl
overflow-hidden
">


<table className="w-full text-sm">


<thead className="bg-slate-50 border-b">

<tr>

<th className="text-left px-5 py-4">
Title
</th>

<th className="text-left px-5 py-4">
Artist
</th>

<th className="text-left px-5 py-4">
Genre
</th>

<th className="text-left px-5 py-4">
Key
</th>

<th className="text-left px-5 py-4">
Style
</th>

</tr>

</thead>


<tbody>


{songs.data.map(song=>(


<tr
key={song.id}
className="
border-b
hover:bg-indigo-50
transition
cursor-pointer
"
>


<td className="px-5 py-4">

<Link
href={`/songs/${song.slug}`}
className="
font-bold
text-slate-900
hover:text-indigo-600
flex
items-center
gap-2
"
>

<Music className="w-4 h-4 text-indigo-500"/>

{song.title}

</Link>

</td>



<td className="px-5 py-4 text-slate-600">
{song.artist}
</td>



<td className="px-5 py-4">

<span
className="
px-2 py-1
rounded-lg
bg-indigo-50
text-indigo-700
text-xs
font-semibold
"
>

{song.genre ?? 'Unknown'}

</span>

</td>



<td className="px-5 py-4">

<div className="flex gap-1 items-center">

<KeyRound className="w-4 h-4 text-slate-400"/>

{song.original_key ?? '-'}

</div>

</td>



<td className="px-5 py-4">

<div className="flex gap-1 items-center">

<Sparkles className="w-4 h-4 text-slate-400"/>

{song.style ?? '-'}

</div>


</td>



</tr>


))}


</tbody>

</table>


</div>

)

}