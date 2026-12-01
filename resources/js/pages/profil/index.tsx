import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

type SchoolProfile = {
    school_name: string;
    tagline: string | null;
    history: string | null;
    vision: string | null;
    mission: string | null;
    address: string | null;
    logo: string | null;
    hero_image: string | null;
    phone: string | null;
    email: string | null;
};

type GalleryItem = {
    id: number;
    title: string;
    description: string | null;
    image: string;
};

type DigitalLinkItem = {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    category: string;
};

export default function ProfileIndex({
    profile,
    galleries,
    digitalLinks,
}: {
    profile: SchoolProfile | null;
    galleries: GalleryItem[];
    digitalLinks: DigitalLinkItem[];
}) {
    const [showDigitalMenu, setShowDigitalMenu] = useState(false);

    return (
        <>
            <Head title="Profil Sekolah" />

            <div className="min-h-screen bg-[#F8FAFC]">
                {/* Navbar */}
                <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
                        {/* Logo Sekolah */}
                        <a href="/" className="flex items-center">
                            {profile?.logo ? (
                                <img
                                    src={`/storage/${profile.logo}`}
                                    alt="Logo Sekolah"
                                    className="h-16 w-auto object-fill"
                                />
                            ) : (
                                <div className="flex h-16 w-20 items-center justify-center rounded-full bg-[#EAF2FF] text-2xl">
                                    🎓
                                </div>
                            )}
                        </a>

                        {/* Navigasi Desktop */}
                        <nav className="hidden items-center gap-7 text-sm font-semibold text-[#526982] lg:flex">
                            <a
                                href="/"
                                className="transition hover:text-[#2466AA]"
                            >
                                Beranda
                            </a>
                            <a href="/profil" className="text-[#2466AA]">
                                Profil
                            </a>
                            <a
                                href="/#program"
                                className="transition hover:text-[#2466AA]"
                            >
                                Program
                            </a>
                            <a
                                href="/agenda"
                                className="transition hover:text-[#2466AA]"
                            >
                                Agenda
                            </a>
                            <a
                                href="/berita"
                                className="transition hover:text-[#2466AA]"
                            >
                                Berita
                            </a>
                            <a
                                href="/#galeri"
                                className="transition hover:text-[#2466AA]"
                            >
                                Galeri
                            </a>
                            <a
                                href="/#kontak"
                                className="transition hover:text-[#2466AA]"
                            >
                                Kontak
                            </a>

                            {/* Dropdown Pusat Digital */}
                            <div
                                className="relative"
                                onMouseEnter={() => setShowDigitalMenu(true)}
                                onMouseLeave={() => setShowDigitalMenu(false)}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowDigitalMenu(!showDigitalMenu)
                                    }
                                    className={`flex items-center gap-2 py-3 transition hover:text-[#2466AA] ${
                                        showDigitalMenu ? "text-[#2466AA]" : ""
                                    }`}
                                    aria-expanded={showDigitalMenu}
                                >
                                    Pusat Digital
                                    <span
                                        className={`text-xs transition-transform duration-200 ${
                                            showDigitalMenu ? "rotate-180" : ""
                                        }`}
                                    >
                                        ⌄
                                    </span>
                                </button>

                                {showDigitalMenu && (
                                    <div className="absolute right-0 top-full z-[100] w-[340px] pt-1">
                                        <div className="rounded-2xl border border-[#E5EAF1] bg-white p-3 shadow-xl">
                                            {[
                                                "Informasi Sekolah",
                                                "Layanan Akademik",
                                                "Manajemen Sekolah",
                                            ].map((category) => {
                                                const links =
                                                    digitalLinks.filter(
                                                        (item) =>
                                                            item.category ===
                                                            category,
                                                    );

                                                if (links.length === 0)
                                                    return null;

                                                return (
                                                    <div
                                                        key={category}
                                                        className="px-3 py-2"
                                                    >
                                                        <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#D09C20]">
                                                            {category}
                                                        </p>

                                                        {links.map((item) => (
                                                            <a
                                                                key={item.id}
                                                                href={`/pusat-digital/${item.slug}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="block rounded-lg px-3 py-2.5 transition hover:bg-[#EAF2FF] hover:text-[#2466AA]"
                                                            >
                                                                <span className="block text-sm font-semibold text-[#173B68]">
                                                                    {item.title}
                                                                </span>

                                                                {item.description && (
                                                                    <span className="mt-1 block text-xs font-normal leading-relaxed text-[#718096]">
                                                                        {
                                                                            item.description
                                                                        }
                                                                    </span>
                                                                )}
                                                            </a>
                                                        ))}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </nav>
                    </div>

                    {/* Navigasi Mobile */}
                    <div className="border-t border-gray-100 px-5 py-3 lg:hidden">
                        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-[#526982]">
                            <a
                                href="/"
                                className="transition hover:text-[#2466AA]"
                            >
                                Beranda
                            </a>
                            <a href="/profil" className="text-[#2466AA]">
                                Profil
                            </a>
                            <a
                                href="/#program"
                                className="transition hover:text-[#2466AA]"
                            >
                                Program
                            </a>
                            <a
                                href="/agenda"
                                className="transition hover:text-[#2466AA]"
                            >
                                Agenda
                            </a>
                            <a
                                href="/berita"
                                className="transition hover:text-[#2466AA]"
                            >
                                Berita
                            </a>
                            <a
                                href="/#galeri"
                                className="transition hover:text-[#2466AA]"
                            >
                                Galeri
                            </a>
                            <a
                                href="/#kontak"
                                className="transition hover:text-[#2466AA]"
                            >
                                Kontak
                            </a>

                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowDigitalMenu(!showDigitalMenu)
                                    }
                                    className="flex items-center gap-2 transition hover:text-[#2466AA]"
                                >
                                    Pusat Digital
                                    <span className="text-xs">⌄</span>
                                </button>

                                {showDigitalMenu && (
                                    <div className="absolute left-0 top-full z-[100] mt-3 w-[min(340px,85vw)] rounded-2xl border border-[#E5EAF1] bg-white p-3 shadow-xl">
                                        {[
                                            "Informasi Sekolah",
                                            "Layanan Akademik",
                                            "Manajemen Sekolah",
                                        ].map((category) => {
                                            const links = digitalLinks.filter(
                                                (item) =>
                                                    item.category === category,
                                            );

                                            if (links.length === 0) return null;

                                            return (
                                                <div
                                                    key={category}
                                                    className="px-3 py-2"
                                                >
                                                    <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#D09C20]">
                                                        {category}
                                                    </p>

                                                    {links.map((item) => (
                                                        <a
                                                            key={item.id}
                                                            href={`/pusat-digital/${item.slug}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="block rounded-lg px-3 py-2.5 transition hover:bg-[#EAF2FF]"
                                                        >
                                                            <span className="block text-sm font-semibold text-[#173B68]">
                                                                {item.title}
                                                            </span>

                                                            {item.description && (
                                                                <span className="mt-1 block text-xs font-normal leading-relaxed text-[#718096]">
                                                                    {
                                                                        item.description
                                                                    }
                                                                </span>
                                                            )}
                                                        </a>
                                                    ))}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </nav>
                    </div>
                </header>

                {/* Hero */}
                <section
                    className="relative flex min-h-[340px] items-center justify-center bg-gray-100 bg-cover bg-center px-6 py-20 text-center"
                    style={
                        profile?.hero_image
                            ? {
                                  backgroundImage: `linear-gradient(rgba(255,255,255,0.78), rgba(255,255,255,0.88)), url(/storage/${profile.hero_image})`,
                              }
                            : undefined
                    }
                >
                    <div className="relative z-10 max-w-3xl">
                        {profile?.logo && (
                            <img
                                src={`/storage/${profile.logo}`}
                                alt="Logo sekolah"
                                className="mx-auto mb-5 h-40 w-40 object-contain"
                            />
                        )}

                        <p className="mb-3 font-semibold tracking-widest text-[#173B68]">
                            PROFIL SEKOLAH
                        </p>

                        <h1 className="text-3xl font-black text-[#173B68] sm:text-5xl">
                            {profile?.school_name || "SMP IT Ash Shidiqiyyah"}
                        </h1>

                        {profile?.tagline && (
                            <p className="mt-4 text-lg text-[#173B68]">
                                {profile.tagline}
                            </p>
                        )}
                    </div>
                </section>

                {/* Tentang Sekolah */}
                <section className="mx-auto max-w-6xl px-6 py-16">
                    <div className="grid gap-10 md:grid-cols-2 md:items-center">
                        <div>
                            <span className="font-bold text-[#2466AA]">
                                TENTANG KAMI
                            </span>

                            <h2 className="mt-3 text-3xl font-black text-[#173B68]">
                                Mengenal Sekolah Kami
                            </h2>

                            <div className="mt-6 whitespace-pre-line text-base leading-8 text-gray-600">
                                {profile?.history ||
                                    "Informasi sejarah sekolah belum tersedia."}
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-3xl bg-blue-100 shadow-sm">
                            {profile?.hero_image ? (
                                <img
                                    src={`/storage/${profile.hero_image}`}
                                    alt="Foto sekolah"
                                    className="h-[350px] w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-[350px] items-center justify-center text-[#2466AA]">
                                    Foto sekolah belum tersedia
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Visi dan Misi */}
                <section className="bg-white px-6 py-16">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-10 text-center">
                            <span className="font-bold text-[#2466AA]">
                                ARAH DAN TUJUAN
                            </span>
                            <h2 className="mt-3 text-3xl font-black text-[#173B68]">
                                Visi dan Misi Sekolah
                            </h2>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173B68] text-xl font-black text-white">
                                    V
                                </div>
                                <h3 className="text-2xl font-extrabold text-[#173B68]">
                                    Visi
                                </h3>
                                <p className="mt-4 whitespace-pre-line leading-8 text-gray-600">
                                    {profile?.vision ||
                                        "Visi sekolah belum tersedia."}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-yellow-100 bg-yellow-50 p-8">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0A923] text-xl font-black text-white">
                                    M
                                </div>
                                <h3 className="text-2xl font-extrabold text-[#173B68]">
                                    Misi
                                </h3>
                                <p className="mt-4 whitespace-pre-line leading-8 text-gray-600">
                                    {profile?.mission ||
                                        "Misi sekolah belum tersedia."}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Lokasi dan Kontak Sekolah */}
                <section className="bg-gray-50 px-6 py-16">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-10 text-center">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-yellow-600">
                                Lokasi Sekolah
                            </p>
                            <h2 className="text-3xl font-bold text-[#173B68]">
                                Lokasi dan Kontak Sekolah
                            </h2>
                            <p className="mt-3 text-gray-600">
                                Temukan lokasi dan informasi kontak SMP IT Ash
                                Shiddiqiyyah.
                            </p>
                        </div>

                        <div className="grid gap-8 lg:grid-cols-2">
                            {/* Bagian 1: Google Maps */}
                            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                                <iframe
                                    title="Lokasi SMP IT Ash Shiddiqiyyah"
                                    src={`https://www.google.com/maps?q=${encodeURIComponent(profile?.address ?? "")}&output=embed`}
                                    width="100%"
                                    height="400"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>

                            {/* Bagian 2: Informasi Kontak */}
                            <div className="flex flex-col justify-center rounded-2xl bg-white p-8 shadow-sm">
                                <h3 className="mb-6 text-xl font-bold text-[#173B68]">
                                    Informasi Kontak
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <p className="mb-2 text-sm font-semibold text-gray-500">
                                            Alamat Lengkap
                                        </p>
                                        <p className="leading-relaxed text-gray-800">
                                            {profile?.address ??
                                                "Alamat belum tersedia."}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="mb-2 text-sm font-semibold text-gray-500">
                                            Nomor Telepon
                                        </p>
                                        <a
                                            href={
                                                profile?.phone
                                                    ? `tel:${profile.phone}`
                                                    : undefined
                                            }
                                            className="text-[#2466AA] transition hover:underline"
                                        >
                                            {profile?.phone ??
                                                "Nomor telepon belum tersedia."}
                                        </a>
                                    </div>

                                    <div>
                                        <p className="mb-2 text-sm font-semibold text-gray-500">
                                            Alamat Email
                                        </p>
                                        <a
                                            href={
                                                profile?.email
                                                    ? `mailto:${profile.email}`
                                                    : undefined
                                            }
                                            className="break-all text-[#2466AA] transition hover:underline"
                                        >
                                            {profile?.email ??
                                                "Email belum tersedia."}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-slate-950 px-6 py-10 text-white">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row">
                        <div>
                            <h3 className="text-lg font-bold">
                                SMP IT ASH SHIDIQIYYAH
                            </h3>
                            <p className="mt-2 text-sm text-gray-400">
                                Membangun generasi berilmu dan berakhlak mulia.
                            </p>
                        </div>

                        <div className="text-sm text-gray-400 md:self-end">
                            © 2026 SMP IT Ash Shiddiqiyyah. All rights reserved.
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
