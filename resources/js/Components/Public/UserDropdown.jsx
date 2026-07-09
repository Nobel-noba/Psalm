import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react";

export default function UserDropdown({ user }) {
    const [open, setOpen] = useState(false);

    const roles = user.roles?.map(role => role.name) ?? [];

    const canAccessAdmin = roles.some(role =>
        ["Superadmin", "Admin", "Editor"].includes(role)
    );

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100"
            >
                <img
                    src={
                        user.avatar
                            ? user.avatar
                            : `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`
                    }
                    className="w-9 h-9 rounded-lg"
                    alt={user.name}
                />

                <div className="hidden lg:block text-left">
                    <p className="text-xs font-semibold">
                        {user.name}
                    </p>

                    <p className="text-[10px] text-indigo-600">
                        {roles[0] ?? "Viewer"}
                    </p>
                </div>

                <ChevronDown className="w-4 h-4 text-slate-400"/>
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border shadow-xl z-50">

                    <div className="px-4 py-3 border-b">

                        <div className="font-semibold">
                            {user.name}
                        </div>

                        <div className="text-xs text-slate-500">
                            {user.email}
                        </div>

                    </div>

                    {canAccessAdmin && (
                        <Link
                            href={route("admin.dashboard")}
                            className="flex items-center gap-2 px-4 py-3 hover:bg-slate-50"
                        >
                            <LayoutDashboard className="w-4 h-4"/>
                            Dashboard
                        </Link>
                    )}

                    <button
                        onClick={() => router.post(route("logout"))}
                        className="flex w-full items-center gap-2 px-4 py-3 hover:bg-rose-50 text-rose-600"
                    >
                        <LogOut className="w-4 h-4"/>
                        Logout
                    </button>

                </div>
            )}

        </div>
    );
}