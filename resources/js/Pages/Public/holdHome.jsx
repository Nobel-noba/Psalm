// import PublicLayout from "@/Layouts/PublicLayout2";
// import { Link } from "@inertiajs/react";

// export default function Home({ songs }) {
//     return (
//         <PublicLayout>
//             <h1 className="text-3xl font-bold mb-6">
//                 Latest Songs
//             </h1>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 {songs?.map(song => (
//                     <Link
//                         key={song.id}
//                         href={`/songs/${song.slug}`}
//                         className="p-4 bg-white shadow rounded"
//                     >
//                         <h2 className="font-bold">{song.title}</h2>
//                         <p className="text-sm text-gray-600">
//                             {song.artist}
//                         </p>
//                     </Link>
//                 ))}
//             </div>
//         </PublicLayout>
//     );
// }