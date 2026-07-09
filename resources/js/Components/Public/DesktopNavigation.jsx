import { Link, usePage } from "@inertiajs/react";
import { navigation } from "@/config/navigation";

export default function DesktopNavigation() {

    const { url } = usePage();

    return (
        <nav className="hidden md:flex items-center gap-1">

            {navigation.map(item => (

                <Link
                    key={item.route}
                    href={route(item.route)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition

                    ${
                        url === route(item.route)

                        ? "bg-indigo-50 text-indigo-600"

                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                >

                    {item.label}

                </Link>

            ))}

        </nav>
    );
}