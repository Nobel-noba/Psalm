import { Link, usePage } from "@inertiajs/react";
import { ChevronDown } from "lucide-react";

export default function CategoryDropdown() {

    const { categories } = usePage().props;

    return (

        <div className="relative group">

            <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-100">

                Categories

                <ChevronDown className="w-4 h-4"/>

            </button>

            <div className="absolute hidden group-hover:block bg-white border rounded-xl shadow-lg mt-1 w-52">

                {categories?.map(category => (

                    <Link
                        key={category.id}
                        href={route("categories.show", category.slug)}
                        className="block px-4 py-2 hover:bg-indigo-50"
                    >
                        {category.name}
                    </Link>

                ))}

            </div>

        </div>

    );

}