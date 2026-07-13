import { Link } from "@inertiajs/react";


export default function Pagination({links}){


return (

<div className="flex gap-2 justify-center mt-10">

{links.map(link=>(

<Link

key={link.label}

href={link.url || "#"}

className={`
px-3 py-2 rounded-lg border text-sm

${link.active 
? "bg-indigo-600 text-white"
: "bg-white"}

`}

>

<span
dangerouslySetInnerHTML={{
__html:link.label
}}
/>


</Link>

))}

</div>

)

}