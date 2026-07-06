export const adminMenu = [
    {
        label: "Dashboard",
        href: "/admin/dashboard",
        roles: ["superadmin", "admin", "editor"],
    },

    {
        label: "Songs",
        href: "/admin/songs",
        roles: ["superadmin", "admin", "editor"],
    },

    {
        label: "categories",
        href: "/admin/reference-data/categories",
        roles: ["superadmin", "admin"],
    },

    {
        label: "Genres",
        href: "/admin/reference-data/genres",
        roles: ["superadmin", "admin"],
    },
    {
        label: "Languages",
        href: "/admin/reference-data/languages",
        roles: ["superadmin", "admin"],
    },
    {
        label: "Styles",
        href: "/admin/reference-data/styles",
        roles: ["superadmin", "admin"],
    },

    {
        label: "Users",
        href: "/admin/users",
        roles: ["superadmin", "admin"],
    },

    {
        label: "Scraper",
        href: "/admin/scraper",
        roles: ["superadmin"],
    },
];