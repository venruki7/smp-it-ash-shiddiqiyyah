import { Head, Link, usePage } from "@inertiajs/react";
import PublicNavbar from "@/components/public-navbar";
import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";

import {
    Globe,
    UserPlus,
    GraduationCap,
    Monitor,
    BookOpen,
    Users,
    Wallet,
    Building2,
    ArrowLeft,
    ArrowRight,
} from "lucide-react";

type NewsItem = {
    id: number;
    slug: string;
    title: string;
    category: string | null;
    excerpt: string | null;
    image: string | null;
    published_at: string | null;
};

type GalleryItem = {
    id: number;
    title: string;
    description: string | null;
    image: string;
    is_published: boolean;
};

type ProgramItem = {
    id: number;
    title: string;
    description: string | null;
    image: string | null;
    slug: string;
    is_published: boolean;
};

type EventItem = {
    id: number;
    title: string;
    slug: string;
    category: string | null;
    description: string | null;
    location: string | null;
    event_date: string;
    event_time: string | null;
    image: string | null;
    is_published: boolean;
};

type SchoolProfile = {
    school_name: string;
    tagline: string | null;
    history: string | null;
    vision: string | null;
    mission: string | null;
    address: string | null;
    phone: string | null;
    email: string | null;
    logo: string | null;
    hero_image: string | null;
};

type DigitalLinkItem = {
    id: number;
    title: string;
    description: string | null;
    category: string;
    url: string | null;
    slug: string;
    sort_order: number;
    is_active: boolean;
};

const programs = [
    {
        number: "01",
        title: "Pendidikan Islami",
        description:
            "Membangun karakter dan akhlak mulia melalui pembelajaran yang berlandaskan nilai-nilai Islam.",
        color: "bg-[#EAF2FF]",
    },
    {
        number: "02",
        title: "Akademik",
        description:
            "Mengembangkan kemampuan berpikir, kreativitas, dan pengetahuan untuk masa depan.",
        color: "bg-[#FFF4D8]",
    },
    {
        number: "03",
        title: "Ekstrakurikuler",
        description:
            "Memberikan ruang bagi siswa untuk menemukan bakat, minat, dan potensi terbaiknya.",
        color: "bg-[#E8F5ED]",
    },
];

function getDigitalLinkIcon(title: string) {
    const name = title.toLowerCase();

    if (name.includes("website")) return Globe;
    if (name.includes("ppdb")) return UserPlus;
    if (name.includes("akademik")) return GraduationCap;
    if (name.includes("e-learning")) return Monitor;
    if (name.includes("perpustakaan")) return BookOpen;
    if (name.includes("pegawai")) return Users;
    if (name.includes("keuangan")) return Wallet;
    if (name.includes("aset")) return Building2;

    return Globe;
}

export default function Welcome() {
    const {
        auth,
        news: publishedNews = [],
        galleries = [],
        programs = [],
        events = [],
        digitalLinks = [],
        profile,
    } = usePage<{
        auth?: { user?: unknown };
        news?: NewsItem[];
        galleries?: GalleryItem[];
        programs?: ProgramItem[];
        events?: EventItem[];
        profile: SchoolProfile | null;
        digitalLinks: DigitalLinkItem[];
    }>().props;

    const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(
        null,
    );

    const [showDigitalMenu, setShowDigitalMenu] = useState(false);

    const digitalMenuTimeout = useRef<ReturnType<typeof setTimeout> | null>(
        null,
    );

    const openDigitalMenu = () => {
        if (digitalMenuTimeout.current) {
            clearTimeout(digitalMenuTimeout.current);
        }

        setShowDigitalMenu(true);
    };

    const closeDigitalMenu = () => {
        digitalMenuTimeout.current = setTimeout(() => {
            setShowDigitalMenu(false);
        }, 200);
    };

    const programListRef = useRef<HTMLDivElement>(null);
    const agendaListRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = agendaListRef.current;
        if (!element) return;

        const handleWheel = (event: WheelEvent) => {
            event.preventDefault();
            event.stopPropagation();

            element.scrollLeft +=
                event.deltaY !== 0 ? event.deltaY : event.deltaX;
        };

        element.addEventListener("wheel", handleWheel, {
            passive: false,
        });

        return () => {
            element.removeEventListener("wheel", handleWheel);
        };
    }, []);

    return (
        <>
            <Head title="SMP IT Ash Shidiqiyyah" />

            <div className="min-h-screen bg-white font-sans text-[#18385F]">
                {/* Announcement */}
                <div className="bg-[#173B68] px-5 py-2 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
                    Selamat datang di{" "}
                    {profile?.school_name ?? "SMP IT Ash Shidiqiyyah"}
                </div>

                {/* Navbar */}
                <PublicNavbar />

                <main>
                    {/* Hero */}
                    <section className="relative mx-auto max-w-[1600px] px-3 pt-2">
                        <div className="relative flex min-h-[570px] items-center overflow-hidden rounded-[28px] bg-[#18385F] sm:min-h-[650px]">
                            {/* Background Image */}
                            <motion.img
                                src={
                                    profile?.hero_image
                                        ? `/storage/${profile.hero_image}`
                                        : "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=90"
                                }
                                alt="Suasana kegiatan belajar siswa"
                                initial={{ scale: 1.08 }}
                                animate={{ scale: 1 }}
                                transition={{
                                    duration: 1.4,
                                    ease: "easeOut",
                                }}
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#102F55]/95 via-[#102F55]/65 to-[#102F55]/10" />

                            {/* Hero Content */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.16,
                                            delayChildren: 0.2,
                                        },
                                    },
                                }}
                                className="relative z-10 max-w-3xl px-7 py-20 sm:px-14 lg:px-20"
                            >
                                {/* Label */}
                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: {
                                                duration: 0.6,
                                                ease: "easeOut",
                                            },
                                        },
                                    }}
                                    className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-sm sm:text-sm"
                                >
                                    <span className="h-2 w-2 rounded-full bg-[#F4C84A]" />
                                    SEKOLAH ISLAM TERPADU
                                </motion.div>

                                {/* Main Heading */}
                                <motion.h1
                                    variants={{
                                        hidden: { opacity: 0, y: 35 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: {
                                                duration: 0.75,
                                                ease: "easeOut",
                                            },
                                        },
                                    }}
                                    className="text-4xl font-black leading-[1.13] tracking-tight text-white sm:text-6xl lg:text-7xl"
                                >
                                    Tempat Tumbuh,
                                    <br />
                                    Belajar &{" "}
                                    <span className="text-[#F7D45F]">
                                        Berprestasi.
                                    </span>
                                </motion.h1>

                                {/* Description */}
                                <motion.p
                                    variants={{
                                        hidden: { opacity: 0, y: 25 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: {
                                                duration: 0.65,
                                                ease: "easeOut",
                                            },
                                        },
                                    }}
                                    className="mt-6 max-w-xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8"
                                >
                                    {profile?.tagline ??
                                        "Membentuk generasi yang berilmu, berakhlak, kreatif, dan siap menghadapi masa depan."}{" "}
                                    Mari tumbuh dan belajar bersama{" "}
                                    {profile?.school_name ??
                                        "SMP IT Ash Shidiqiyyah"}
                                    .
                                </motion.p>

                                {/* CTA Buttons */}
                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: {
                                                duration: 0.6,
                                                ease: "easeOut",
                                            },
                                        },
                                    }}
                                    className="mt-9 flex flex-wrap items-center gap-4"
                                >
                                    <motion.a
                                        href="#profil"
                                        whileHover={{ y: -4, scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="rounded-full bg-[#F4C84A] px-7 py-3.5 text-sm font-extrabold text-[#173B68] transition hover:bg-[#F8D66F]"
                                    >
                                        Kenali Sekolah Kami →
                                    </motion.a>

                                    <motion.a
                                        href="#program"
                                        whileHover={{ y: -4, scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="rounded-full border border-white/60 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#173B68]"
                                    >
                                        Lihat Program
                                    </motion.a>
                                </motion.div>
                            </motion.div>

                            {/* Bottom Tagline */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.9,
                                    ease: "easeOut",
                                }}
                                className="absolute bottom-7 right-8 hidden text-right text-white/80 md:block"
                            >
                                <p className="text-xs tracking-[0.2em]">
                                    SMP IT ASH SHIDIQIYYAH
                                </p>
                                <p className="mt-1 text-sm font-semibold">
                                    Belajar hari ini, memimpin esok hari.
                                </p>
                            </motion.div>
                        </div>
                    </section>

                    {/* Programs */}
                    <section id="program" className="bg-[#F5F8FC] py-24">
                        <div className="mx-auto max-w-7xl px-6 lg:px-8">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className="max-w-2xl"
                            >
                                <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#E0A923]">
                                    Pendidikan Kami
                                </p>

                                <h2 className="mt-4 text-3xl font-black text-[#173B68] sm:text-5xl">
                                    Belajar lebih dari sekadar di dalam kelas.
                                </h2>

                                <p className="mt-5 leading-8 text-[#6B7E96]">
                                    Membantu siswa mengembangkan ilmu, karakter,
                                    dan keterampilan melalui berbagai pengalaman
                                    belajar.
                                </p>
                            </motion.div>

                            <div className="mb-5 flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() =>
                                        programListRef.current?.scrollBy({
                                            left: -340,
                                            behavior: "smooth",
                                        })
                                    }
                                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D8E2EF] bg-white text-[#173B68] shadow-sm transition hover:border-[#2466AA] hover:bg-[#2466AA] hover:text-white"
                                    aria-label="Geser program ke kiri"
                                >
                                    <ArrowLeft size={20} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        programListRef.current?.scrollBy({
                                            left: 340,
                                            behavior: "smooth",
                                        })
                                    }
                                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D8E2EF] bg-white text-[#173B68] shadow-sm transition hover:border-[#2466AA] hover:bg-[#2466AA] hover:text-white"
                                    aria-label="Geser program ke kanan"
                                >
                                    <ArrowRight size={20} />
                                </button>
                            </div>

                            {programs.length > 0 ? (
                                <div
                                    ref={programListRef}
                                    className="mt-14 flex flex-nowrap gap-5 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                                >
                                    {programs.map((program, index) => (
                                        <motion.div
                                            key={program.id}
                                            initial={{ opacity: 0, y: 40 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{
                                                once: true,
                                                amount: 0.15,
                                            }}
                                            transition={{
                                                duration: 0.6,
                                                delay: index * 0.12,
                                                ease: "easeOut",
                                            }}
                                            className={`w-[300px] min-w-[300px] shrink-0 ${
                                                [
                                                    "bg-[#EAF2FF]",
                                                    "bg-[#FFF4D8]",
                                                    "bg-[#E8F5EC]",
                                                ][index % 3]
                                            } group overflow-hidden rounded-[24px] transition duration-300 hover:-translate-y-2`}
                                        >
                                            {program.image && (
                                                <img
                                                    src={`/storage/${program.image}`}
                                                    alt={program.title}
                                                    className="h-48 w-full object-cover"
                                                />
                                            )}

                                            <div className="p-8">
                                                <p className="text-sm font-black tracking-widest text-[#7390B2]">
                                                    {String(index + 1).padStart(
                                                        2,
                                                        "0",
                                                    )}
                                                </p>

                                                <div className="mt-6 h-1 w-12 rounded-full bg-[#F0C44A]" />

                                                <Link
                                                    href={`/program/${program.slug}`}
                                                    className="mt-6 block break-words text-2xl font-extrabold text-[#173B68] transition hover:text-[#2466AA]"
                                                >
                                                    {program.title}
                                                </Link>

                                                <p className="mt-4 whitespace-pre-line break-words text-sm leading-7 text-[#61758E]">
                                                    {program.description ||
                                                        "Informasi program sekolah."}
                                                </p>

                                                <a
                                                    href={`/program/${program.slug}`}
                                                    className="mt-8 inline-block text-sm font-bold text-[#2466AA] transition group-hover:translate-x-2"
                                                >
                                                    Selengkapnya →
                                                </a>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className="mt-14 rounded-2xl bg-white p-10 text-center">
                                    <p className="font-semibold text-[#173B68]">
                                        Program sekolah sedang dipersiapkan.
                                    </p>
                                    <p className="mt-2 text-sm text-[#6B7E96]">
                                        Silakan kunjungi kembali untuk melihat
                                        program kami.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Agenda */}
                    <section id="agenda" className="bg-white py-24">
                        <div className="mx-auto max-w-7xl px-6 lg:px-8">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className="mb-12 flex flex-wrap items-end justify-between gap-5"
                            >
                                <div className="max-w-2xl">
                                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                                        Kalender Sekolah
                                    </p>

                                    <h2 className="mt-3 text-3xl font-extrabold text-[#173B68] md:text-4xl">
                                        Agenda dan Kegiatan Sekolah
                                    </h2>

                                    <p className="mt-4 text-[#6B7E96]">
                                        Temukan berbagai kegiatan menarik dan
                                        aktivitas yang akan berlangsung di
                                        sekolah kami.
                                    </p>
                                </div>

                                <Link
                                    href="/agenda"
                                    className="inline-flex items-center rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#173B68]"
                                >
                                    Lihat Semua Agenda →
                                </Link>
                            </motion.div>

                            <div className="mb-5 flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() =>
                                        agendaListRef.current?.scrollBy({
                                            left: -360,
                                            behavior: "smooth",
                                        })
                                    }
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8E2EF] bg-white text-[#173B68] shadow-sm transition hover:border-[#2466AA] hover:bg-[#2466AA] hover:text-white"
                                    aria-label="Geser agenda ke kiri"
                                >
                                    <ArrowLeft size={20} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        agendaListRef.current?.scrollBy({
                                            left: 360,
                                            behavior: "smooth",
                                        })
                                    }
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8E2EF] bg-white text-[#173B68] shadow-sm transition hover:border-[#2466AA] hover:bg-[#2466AA] hover:text-white"
                                    aria-label="Geser agenda ke kanan"
                                >
                                    <ArrowRight size={20} />
                                </button>
                            </div>

                            {events.length > 0 ? (
                                <div
                                    ref={agendaListRef}
                                    className="mt-14 flex flex-nowrap items-stretch gap-6 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                                >
                                    {events.map((event, index) => (
                                        <motion.article
                                            key={event.id}
                                            initial={{ opacity: 0, y: 40 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{
                                                once: true,
                                                amount: 0.15,
                                            }}
                                            transition={{
                                                duration: 0.6,
                                                delay: index * 0.12,
                                                ease: "easeOut",
                                            }}
                                            className="flex w-[320px] min-w-[320px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                        >
                                            {event.image ? (
                                                <img
                                                    src={`/storage/${event.image}`}
                                                    alt={event.title}
                                                    className="h-52 w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-52 items-center justify-center bg-[#EAF2FF] text-4xl">
                                                    📅
                                                </div>
                                            )}

                                            <div className="flex flex-1 flex-col p-6">
                                                {event.category && (
                                                    <span className="inline-flex w-fit rounded-full bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-blue-700">
                                                        {event.category}
                                                    </span>
                                                )}

                                                <Link
                                                    href={`/agenda/${event.slug}`}
                                                    className="mt-4 block break-words text-xl font-bold text-[#173B68] transition hover:text-[#2563EB]"
                                                >
                                                    {event.title}
                                                </Link>

                                                <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#6B7E96]">
                                                    {event.description ||
                                                        "Informasi kegiatan sekolah."}
                                                </p>

                                                <div className="mt-5 space-y-2 border-t border-[#E5EAF1] pt-4 text-sm text-[#52647A]">
                                                    <p>
                                                        📅{" "}
                                                        {new Date(
                                                            event.event_date,
                                                        ).toLocaleDateString(
                                                            "id-ID",
                                                            {
                                                                day: "numeric",
                                                                month: "long",
                                                                year: "numeric",
                                                                timeZone: "UTC",
                                                            },
                                                        )}
                                                    </p>

                                                    {event.event_time && (
                                                        <p>
                                                            🕒{" "}
                                                            {event.event_time.slice(
                                                                0,
                                                                5,
                                                            )}{" "}
                                                            WIB
                                                        </p>
                                                    )}

                                                    {event.location && (
                                                        <p className="break-words">
                                                            📍 {event.location}
                                                        </p>
                                                    )}
                                                </div>

                                                <Link
                                                    href={`/agenda/${event.slug}`}
                                                    className="mt-6 inline-block text-sm font-bold text-[#2466AA] transition hover:translate-x-2"
                                                >
                                                    Selengkapnya →
                                                </Link>
                                            </div>
                                        </motion.article>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-2xl bg-[#F5F8FC] p-12 text-center">
                                    <h3 className="text-lg font-bold text-[#173B68]">
                                        Belum Ada Agenda Mendatang
                                    </h3>
                                    <p className="mt-2 text-sm text-[#6B7E96]">
                                        Nantikan informasi kegiatan sekolah
                                        berikutnya.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* School life */}
                    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
                        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                            <div className="grid grid-cols-2 gap-4">
                                <img
                                    src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=700&q=85"
                                    alt="Aktivitas siswa"
                                    className="h-52 w-full rounded-[22px] object-cover sm:h-64"
                                />
                                <img
                                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=85"
                                    alt="Kegiatan bersama"
                                    className="mt-10 h-52 w-full rounded-[22px] object-cover sm:h-64"
                                />
                            </div>

                            <div>
                                <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#E0A923]">
                                    Kehidupan Sekolah
                                </p>
                                <h2 className="mt-4 text-3xl font-black leading-tight text-[#173B68] sm:text-5xl">
                                    Banyak hal seru untuk ditemukan dan
                                    dipelajari.
                                </h2>
                                <p className="mt-6 leading-8 text-[#6B7E96]">
                                    Sekolah bukan hanya tentang pelajaran. Ada
                                    pengalaman, persahabatan, kegiatan, dan
                                    kesempatan untuk mencoba hal-hal baru.
                                </p>
                                <a
                                    href="#galeri"
                                    className="mt-8 inline-flex rounded-full bg-[#173B68] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#2466AA]"
                                >
                                    Lihat kegiatan sekolah →
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* News */}
                    <section id="berita" className="bg-[#F5F8FC] py-24">
                        <div className="mx-auto max-w-7xl px-6 lg:px-8">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className="flex flex-wrap items-end justify-between gap-5"
                            >
                                <div>
                                    <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#E0A923]">
                                        Kabar Sekolah
                                    </p>
                                    <h2 className="mt-4 text-3xl font-black text-[#173B68] sm:text-5xl">
                                        Cerita terbaru dari sekolah.
                                    </h2>
                                </div>

                                <Link
                                    href="/berita"
                                    className="inline-flex items-center rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#173B68]"
                                >
                                    Lihat Semua Berita →
                                </Link>
                            </motion.div>

                            <div className="mt-12 grid gap-8 md:grid-cols-3">
                                {publishedNews.length > 0 ? (
                                    publishedNews.map((item, index) => (
                                        <motion.article
                                            key={item.id}
                                            initial={{ opacity: 0, y: 40 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{
                                                once: true,
                                                amount: 0.15,
                                            }}
                                            transition={{
                                                duration: 0.6,
                                                delay: index * 0.15,
                                                ease: "easeOut",
                                            }}
                                            className="group"
                                        >
                                            <div className="overflow-hidden rounded-[22px] bg-white">
                                                <img
                                                    src={
                                                        item.image
                                                            ? item.image.startsWith(
                                                                  "http",
                                                              )
                                                                ? item.image
                                                                : `/storage/${item.image}`
                                                            : "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85"
                                                    }
                                                    alt={item.title}
                                                    className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                                                />
                                            </div>

                                            <p className="mt-6 text-xs font-extrabold tracking-widest text-[#D09C20]">
                                                {item.category ||
                                                    "BERITA SEKOLAH"}
                                            </p>

                                            <h3 className="mt-3 text-xl font-extrabold leading-snug text-[#173B68] transition hover:text-[#2466AA]">
                                                <Link
                                                    href={`/berita/${item.slug}`}
                                                >
                                                    {item.title}
                                                </Link>
                                            </h3>

                                            {item.excerpt && (
                                                <p className="mt-3 text-sm leading-7 text-[#6B7E96]">
                                                    {item.excerpt}
                                                </p>
                                            )}

                                            {item.published_at && (
                                                <p className="mt-3 text-xs text-[#8493A7]">
                                                    {new Date(
                                                        item.published_at,
                                                    ).toLocaleDateString(
                                                        "id-ID",
                                                        {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        },
                                                    )}
                                                </p>
                                            )}

                                            <Link
                                                href={`/berita/${item.slug}`}
                                                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#2466AA] transition hover:gap-3"
                                            >
                                                Baca Selengkapnya
                                                <span>→</span>
                                            </Link>
                                        </motion.article>
                                    ))
                                ) : (
                                    <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
                                        <h3 className="text-lg font-bold text-[#173B68]">
                                            Belum Ada Berita
                                        </h3>
                                        <p className="mt-2 text-sm text-[#6B7E96]">
                                            Berita terbaru sekolah akan
                                            ditampilkan di sini.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Gallery */}
                    <section
                        id="galeri"
                        className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="text-center"
                        >
                            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#E0A923]">
                                Galeri Sekolah
                            </p>

                            <h2 className="mt-4 text-3xl font-black text-[#173B68] sm:text-5xl">
                                Momen yang menjadi cerita.
                            </h2>

                            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#6B7E96]">
                                Lihat berbagai aktivitas dan pengalaman menarik
                                di SMP IT Ash Shidiqiyyah.
                            </p>
                        </motion.div>

                        {galleries.length > 0 ? (
                            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
                                {galleries.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{
                                            opacity: 0,
                                            y: 35,
                                            scale: 0.97,
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            y: 0,
                                            scale: 1,
                                        }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.1,
                                            ease: "easeOut",
                                        }}
                                        className={`overflow-hidden rounded-2xl bg-white shadow-sm ${
                                            index === 0 ? "sm:col-span-2" : ""
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setSelectedImage(item)
                                                }
                                                className="block w-full cursor-zoom-in"
                                            >
                                                <img
                                                    src={
                                                        item.image.startsWith(
                                                            "http",
                                                        )
                                                            ? item.image
                                                            : `/storage/${item.image}`
                                                    }
                                                    alt={item.title}
                                                    className="h-48 w-full object-cover transition duration-500 hover:scale-105 sm:h-72"
                                                />
                                            </button>
                                        </div>

                                        <div className="p-4">
                                            <h3 className="break-words font-bold text-[#173B68]">
                                                {item.title}
                                            </h3>

                                            {item.description && (
                                                <p className="mt-2 break-words text-sm leading-6 text-[#6B7E96]">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="mt-12 rounded-2xl border border-dashed border-gray-300 px-6 py-12 text-center">
                                <h3 className="font-bold text-[#173B68]">
                                    Galeri Belum Tersedia
                                </h3>

                                <p className="mt-2 text-sm text-[#6B7E96]">
                                    Dokumentasi kegiatan sekolah akan
                                    ditampilkan di sini.
                                </p>
                            </div>
                        )}

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="mt-10 text-center"
                        >
                            <a
                                href="/galeri"
                                className="inline-flex rounded-full bg-[#173B68] px-8 py-3 font-semibold text-white transition hover:bg-[#244F80]"
                            >
                                Lihat Semua Galeri
                            </a>
                        </motion.div>
                    </section>

                    {/* CTA */}
                    <section id="kontak" className="px-3 pb-5 sm:px-5">
                        <motion.div
                            initial={{ opacity: 0, y: 40, scale: 0.98 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#173B68] px-7 py-16 text-center sm:px-16 sm:py-20"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.08, 1],
                                    rotate: [0, 8, 0],
                                }}
                                transition={{
                                    duration: 10,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5"
                            />

                            <motion.div
                                animate={{
                                    scale: [1, 1.1, 1],
                                    rotate: [0, -8, 0],
                                }}
                                transition={{
                                    duration: 12,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -bottom-32 -left-16 h-64 w-64 rounded-full border-[35px] border-white/5"
                            />

                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.15,
                                        },
                                    },
                                }}
                                className="relative z-10 mx-auto max-w-2xl"
                            >
                                <motion.p
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.6 },
                                        },
                                    }}
                                    className="text-sm font-bold uppercase tracking-[0.2em] text-[#F4C84A]"
                                >
                                    Mari Bergabung
                                </motion.p>

                                <motion.h2
                                    variants={{
                                        hidden: { opacity: 0, y: 25 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.7 },
                                        },
                                    }}
                                    className="mt-5 text-3xl font-black text-white sm:text-5xl"
                                >
                                    Masa depan yang baik dimulai dari sini.
                                </motion.h2>

                                <motion.p
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.6 },
                                        },
                                    }}
                                    className="mt-5 leading-8 text-white/75"
                                >
                                    Kenali lebih dekat SMP IT Ash Shidiqiyyah
                                    dan temukan lingkungan belajar yang tepat
                                    untuk tumbuh dan berkembang.
                                </motion.p>

                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.6 },
                                        },
                                    }}
                                    className="mt-6 space-y-2 text-sm text-white/90"
                                >
                                    {profile?.address && (
                                        <p>Alamat: {profile.address}</p>
                                    )}

                                    {profile?.phone && (
                                        <p>Telepon: {profile.phone}</p>
                                    )}

                                    {profile?.email && (
                                        <p>Email: {profile.email}</p>
                                    )}
                                </motion.div>

                                <motion.a
                                    href={
                                        profile?.email
                                            ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
                                            : "#kontak"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -5, scale: 1.04 }}
                                    whileTap={{ scale: 0.97 }}
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.6 },
                                        },
                                    }}
                                    className="mt-8 inline-flex rounded-full bg-[#F4C84A] px-8 py-4 text-sm font-extrabold text-[#173B68] transition hover:bg-[#F8D66F]"
                                >
                                    Hubungi Sekolah →
                                </motion.a>
                            </motion.div>
                        </motion.div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="bg-white">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-12 sm:flex-row sm:items-center lg:px-8">
                        <div>
                            <p className="text-lg font-black text-[#173B68]">
                                {profile?.school_name ??
                                    "SMP IT ASH SHIDIQIYYAH"}
                            </p>
                            <p className="mt-2 text-sm text-[#8493A7]">
                                Belajar, bertumbuh, dan meraih masa depan.
                            </p>
                        </div>

                        <div className="text-sm text-[#8493A7] sm:text-right">
                            <p>
                                © {new Date().getFullYear()} SMP IT Ash
                                Shidiqiyyah.
                            </p>
                            <p className="mt-1">
                                Seluruh hak cipta dilindungi.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        className="absolute right-5 top-5 text-3xl font-bold text-white"
                        aria-label="Tutup galeri"
                    >
                        &times;
                    </button>

                    <div
                        className="w-full max-w-4xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={
                                selectedImage.image.startsWith("http")
                                    ? selectedImage.image
                                    : `/storage/${selectedImage.image}`
                            }
                            alt={selectedImage.title}
                            className="max-h-[75vh] w-full rounded-xl object-contain"
                        />

                        <h3 className="mt-4 text-center text-xl font-bold text-white">
                            {selectedImage.title}
                        </h3>

                        {selectedImage.description && (
                            <p className="mt-2 text-center text-sm text-gray-300">
                                {selectedImage.description}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
