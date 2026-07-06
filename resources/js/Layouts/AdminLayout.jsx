import { Link, usePage } from "@inertiajs/react";
import { adminMenu } from "@/Layouts/config/adminMenu";

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;
    const user = auth?.user;
    const hasRole = (roles) => {
        return roles.some(role => user?.roles?.includes(role));
    };

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Sidebar */}
            <aside className="w-64 bg-white shadow p-4 space-y-2">
                <h2 className="text-xl font-bold mb-4">
                    Admin Panel
                </h2>

                <Link href="/admin/dashboard" className="block">
                    Dashboard
                </Link>

                {adminMenu
                .filter(item => hasRole(item.roles))
                .map(item => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="block px-2 py-1 rounded hover:bg-gray-100"
                    >
                        {item.label}
                    </Link>
                ))}
            </aside>

            {/* Content */}
            <div className="flex-1 p-6">
                {children}
            </div>
        </div>
    );
}