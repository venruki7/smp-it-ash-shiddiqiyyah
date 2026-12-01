import { Link } from "@inertiajs/react";
import {
    LayoutDashboard,
    Newspaper,
    Images,
    School,
    GraduationCap,
    CalendarDays,
    PanelsTopLeft,
    FolderGit2,
    BookOpen,
    Moon,
    Sun,
} from "lucide-react";

import AppLogo from "@/components/app-logo";
import { NavFooter } from "@/components/nav-footer";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";

import { dashboard } from "@/routes";
import type { NavItem } from "@/types";

const mainNavItems: NavItem[] = [
    {
        title: "Dashboard",
        href: dashboard(),
        icon: LayoutDashboard,
    },
    {
        title: "Berita",
        href: "/news",
        icon: Newspaper,
    },
    {
        title: "Galeri",
        href: "/gallery",
        icon: Images,
    },
    {
        title: "Profil Sekolah",
        href: "/school-profile",
        icon: School,
    },
    {
        title: "Program",
        href: "/programs",
        icon: GraduationCap,
    },
    {
        title: "Agenda",
        href: "/events",
        icon: CalendarDays,
    },
    {
        title: "Tautan Digital",
        href: "/digital-links",
        icon: PanelsTopLeft,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: "Repositori",
        href: "https://github.com/laravel/react-starter-kit",
        icon: FolderGit2,
    },
    {
        title: "Dokumentasi",
        href: "https://laravel.com/docs/starter-kits#react",
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
