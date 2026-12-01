
import { Head, Link } from "@inertiajs/react";
import {
    Newspaper,
    Images,
    School,
    GraduationCap,
    CalendarDays,
    PanelsTopLeft,
} from "lucide-react";
import { dashboard } from "@/routes";

type DashboardStats = {
    news: number;
    published_news: number;
    gallery: number;
    published_gallery: number;
    programs: number;
    published_programs: number;
    events: number;
    published_events: number;
};

const menus = [
    {
        title: "Kelola Berita",
        description: "Tambah, edit, dan hapus berita serta kegiatan sekolah.",
        href: "/news",
        color: "#EAF2FF",
        accent: "#2563EB",
        icon: Newspaper,
    },
    {
        title: "Kelola Galeri",
        description: "Kelola foto dokumentasi kegiatan sekolah.",
        href: "/gallery",
        color: "#FFF4D8",
        accent: "#D49A16",
        icon: Images,
    },
    {
        title: "Profil Sekolah",
        description: "Atur informasi, sejarah, visi, dan misi sekolah.",
        href: "/school-profile",
        color: "#E8F5EC",
        accent: "#16834A",
        icon: School,
    },
    {
        title: "Program Sekolah",
        description: "Kelola program pendidikan dan kegiatan siswa.",
        href: "/programs",
        color: "#F3EAFE",
        accent: "#7C3AED",
        icon: GraduationCap,
    },
    {
        title: "Agenda Sekolah",
        description: "Kelola jadwal kegiatan dan acara sekolah.",
        href: "/events",
        color: "#EAF2FF",
        accent: "#2563EB",
        icon: CalendarDays,
    },
    {
        title: "Pusat Digital",
        description: "Kelola tautan layanan digital sekolah.",
        href: "/digital-links",
        color: "#EAF2FF",
        accent: "#2563EB",
        icon: PanelsTopLeft,
    },
];

export default function Dashboard({ stats }: { stats: DashboardStats }) {
    return (
        <>
            <Head title="Dashboard Admin" />

            <div
                style={{
                    minHeight: "100%",
                    backgroundColor: "var(--background)",
                    padding: "28px",
                    color: "var(--foreground)",
                    transition: "background-color 0.2s, color 0.2s",
                }}
            >
                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                    {/* Statistik */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(200px, 1fr))",
                            gap: "16px",
                            marginBottom: "32px",
                        }}
                    >
                        {[
                            {
                                title: "Total Berita",
                                total: stats.news,
                                published: stats.published_news,
                                color: "#2563EB",
                            },
                            {
                                title: "Total Galeri",
                                total: stats.gallery,
                                published: stats.published_gallery,
                                color: "#D49A16",
                            },
                            {
                                title: "Total Program",
                                total: stats.programs,
                                published: stats.published_programs,
                                color: "#16834A",
                            },
                            {
                                title: "Total Agenda",
                                total: stats.events,
                                published: stats.published_events,
                                color: "#2563EB",
                            },
                        ].map((item) => (
                            <div
                                key={item.title}
                                style={{
                                    backgroundColor: "var(--card)",
                                    color: "var(--card-foreground)",
                                    padding: "22px",
                                    borderRadius: "14px",
                                    border: "1px solid var(--border)",
                                    boxShadow:
                                        "0 3px 12px rgba(0,0,0,0.04)",
                                }}
                            >
                                <p
                                    style={{
                                        color: "var(--muted-foreground)",
                                        fontSize: "13px",
                                        fontWeight: "600",
                                    }}
                                >
                                    {item.title}
                                </p>

                                <h2
                                    style={{
                                        color: item.color,
                                        fontSize: "32px",
                                        fontWeight: "800",
                                        marginTop: "8px",
                                    }}
                                >
                                    {item.total}
                                </h2>

                                <p
                                    style={{
                                        color: "var(--muted-foreground)",
                                        fontSize: "12px",
                                        marginTop: "6px",
                                    }}
                                >
                                    {item.published} sudah dipublikasikan
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Judul Dashboard */}
                    <div style={{ marginBottom: "32px" }}>
                        <p
                            style={{
                                color: "#D49A16",
                                fontSize: "12px",
                                fontWeight: "800",
                                letterSpacing: "2px",
                                textTransform: "uppercase",
                            }}
                        >
                            Administration Panel
                        </p>

                        <h1
                            style={{
                                fontSize: "30px",
                                fontWeight: "800",
                                color: "var(--foreground)",
                                marginTop: "8px",
                            }}
                        >
                            Dashboard Admin
                        </h1>

                        <p
                            style={{
                                color: "var(--muted-foreground)",
                                fontSize: "14px",
                                marginTop: "8px",
                            }}
                        >
                            Selamat datang di panel pengelolaan website SMP IT
                            Ash Shidiqiyyah.
                        </p>
                    </div>

                    {/* Menu Pengelolaan */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(240px, 1fr))",
                            gap: "20px",
                        }}
                    >
                        {menus.map((menu) => {
                            const Icon = menu.icon;

                            return (
                                <div
                                    key={menu.title}
                                    style={{
                                        backgroundColor: "var(--card)",
                                        color: "var(--card-foreground)",
                                        borderRadius: "16px",
                                        padding: "24px",
                                        border: "1px solid var(--border)",
                                        boxShadow:
                                            "0 3px 12px rgba(0,0,0,0.04)",
                                        transition:
                                            "background-color 0.2s, border-color 0.2s",
                                    }}
                                >
                                    <div
                                        style={{
                                            width: "48px",
                                            height: "48px",
                                            borderRadius: "12px",
                                            backgroundColor: menu.color,
                                            marginBottom: "20px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <Icon
                                            size={23}
                                            strokeWidth={1.8}
                                            color={menu.accent}
                                        />
                                    </div>

                                    <h2
                                        style={{
                                            color: "var(--foreground)",
                                            fontSize: "19px",
                                            fontWeight: "800",
                                        }}
                                    >
                                        {menu.title}
                                    </h2>

                                    <p
                                        style={{
                                            color: "var(--muted-foreground)",
                                            fontSize: "13px",
                                            lineHeight: "1.7",
                                            minHeight: "44px",
                                            marginTop: "10px",
                                            marginBottom: "22px",
                                        }}
                                    >
                                        {menu.description}
                                    </p>

                                    <Link
                                        href={menu.href}
                                        style={{
                                            display: "inline-block",
                                            backgroundColor: menu.accent,
                                            color: "#FFFFFF",
                                            padding: "10px 16px",
                                            borderRadius: "8px",
                                            fontSize: "13px",
                                            fontWeight: "700",
                                            textDecoration: "none",
                                        }}
                                    >
                                        Buka Pengelolaan →
                                    </Link>
                                </div>
                            );
                        })}
                    </div>

                    {/* Website Sekolah */}
                    <div
                        style={{
                            marginTop: "28px",
                            padding: "24px",
                            borderRadius: "16px",
                            backgroundColor: "var(--sidebar)",
                            color: "var(--sidebar-foreground)",
                            border: "1px solid var(--sidebar-border)",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "19px",
                                fontWeight: "800",
                                color: "var(--sidebar-foreground)",
                            }}
                        >
                            Website Sekolah
                        </h2>

                        <p
                            style={{
                                color: "var(--sidebar-foreground)",
                                opacity: 0.8,
                                fontSize: "14px",
                                marginTop: "8px",
                                marginBottom: "18px",
                            }}
                        >
                            Lihat tampilan website SMP IT Ash Shidiqiyyah
                            sebagaimana dilihat oleh pengunjung.
                        </p>

                        <a
                            href="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: "inline-block",
                                backgroundColor: "#F0C44A",
                                color: "#173B68",
                                padding: "10px 18px",
                                borderRadius: "8px",
                                fontSize: "13px",
                                fontWeight: "800",
                                textDecoration: "none",
                            }}
                        >
                            Kunjungi Website →
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard(),
        },
    ],
};
