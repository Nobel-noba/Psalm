import { Search } from "lucide-react";
import { Link, usePage } from "@inertiajs/react";

import Logo from "./Logo";
import DesktopNavigation from "./DesktopNavigation";
import GuestMenu from "./GuestMenu";
import UserDropdown from "./UserDropdown";
import CategoryDropdown from "./CategoryDropdown";

export default function Navbar() {

    const { auth } = usePage().props;

    return (

        <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b z-50">

            <div className="max-w-7xl mx-auto px-6">

                <div className="h-16 flex items-center justify-between">

                    <div className="flex items-center gap-8">

                        <Logo />

                        <DesktopNavigation />

                        <CategoryDropdown />

                    </div>

                    <div className="flex items-center gap-4">

                        <Link
                            href={route("songs.index")}
                            className="text-slate-500 hover:text-indigo-600"
                        >
                            <Search className="w-5 h-5"/>
                        </Link>

                        {auth.user

                            ? <UserDropdown user={auth.user}/>

                            : <GuestMenu />

                        }

                    </div>

                </div>

            </div>

        </header>

    );

}