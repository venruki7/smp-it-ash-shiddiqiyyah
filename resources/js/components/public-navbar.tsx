
import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { AnimatePresence, motion } from "motion/react";
import {
    Globe,
    UserPlus,
    GraduationCap,
    Monitor,
    BookOpen,
    Users,
    Wallet,
    Building2,
} from "lucide-react";

type DigitalLink = {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    category: string;
};

type SharedProps = {
    schoolProfile: {
        logo: string | null;
    } | null;
    digitalLinks: DigitalLink[];
};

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

const dropdownVariants = {
    hidden: {
        opacity: 0,
        y: -8,
        scale: 0.98,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.2,
            ease: "easeOut" as const,
        },
    },
    exit: {
        opacity: 0,
        y: -6,
        scale: 0.98,
        transition: {
            duration: 0.15,
            ease: "easeIn" as const,
        },
    },
};

const categoryVariants = {
    hidden: {
        opacity: 0,
        y: 8,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.2,
            ease: "easeOut" as const,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        x: -6,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.18,
            ease: "easeOut" as const,
        },
    },
};

export default function PublicNavbar() {
    const { schoolProfile, digitalLinks } =
        usePage().props as unknown as SharedProps;

    const [showDigitalMenu, setShowDigitalMenu] = useState(false);

    const categories = [
        "Informasi Sekolah",
        "Layanan Akademik",
        "Manajemen Sekolah",
    ];

    const openDigitalMenu = () => setShowDigitalMenu(true);
    const closeDigitalMenu = () => setShowDigitalMenu(false);

    return (
        <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur"
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
                {/* Logo Sekolah */}
                <Link href="/" className="flex items-center">
                    {schoolProfile?.logo ? (
                        <img
                            src={`/storage/${schoolProfile.logo}`}
                            alt="Logo Sekolah"
                            className="h-16 w-auto object-fill"
                        />
                    ) : (
                        <div className="flex h-16 w-20 items-center justify-center rounded-full bg-[#EAF2FF] text-2xl">
                            🎓
                        </div>
                    )}
                </Link>

                {/* Navigasi Desktop */}
                <nav className="hidden items-center gap-7 text-sm font-semibold text-[#526982] lg:flex">
                    <Link
                        href="/"
                        className="transition hover:text-[#2466AA]"
                    >
                        Beranda
                    </Link>

                    <Link
                        href="/profil"
                        className="transition hover:text-[#2466AA]"
                    >
                        Profil
                    </Link>

                    <Link
                        href="/#program"
                        className="transition hover:text-[#2466AA]"
                    >
                        Program
                    </Link>

                    <Link
                        href="/agenda"
                        className="transition hover:text-[#2466AA]"
                    >
                        Agenda
                    </Link>

                    <Link
                        href="/berita"
                        className="transition hover:text-[#2466AA]"
                    >
                        Berita
                    </Link>

                    <Link
                        href="/galeri"
                        className="transition hover:text-[#2466AA]"
                    >
                        Galeri
                    </Link>

                    <Link
                        href="/#kontak"
                        className="transition hover:text-[#2466AA]"
                    >
                        Kontak
                    </Link>

                    {/* Dropdown Pusat Digital */}
                    <div
                        className="relative"
                        onMouseEnter={openDigitalMenu}
                        onMouseLeave={closeDigitalMenu}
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

                            <motion.span
                                animate={{
                                    rotate: showDigitalMenu ? 180 : 0,
                                }}
                                transition={{
                                    duration: 0.2,
                                    ease: "easeInOut",
                                }}
                                className="text-xs"
                            >
                                ⌄
                            </motion.span>
                        </button>

                        <AnimatePresence>
                            {showDigitalMenu && (
                                <motion.div
                                    variants={dropdownVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    className="absolute right-0 top-full z-[100] w-[340px] pt-1 origin-top-right"
                                >
                                    <div className="rounded-2xl border border-[#E5EAF1] bg-white p-3 shadow-xl">
                                        {categories.map((category, categoryIndex) => {
                                            const links = digitalLinks.filter(
                                                (item) =>
                                                    item.category === category,
                                            );

                                            if (links.length === 0) return null;

                                            return (
                                                <motion.div
                                                    key={category}
                                                    variants={categoryVariants}
                                                    initial="hidden"
                                                    animate="visible"
                                                    transition={{
                                                        delay: categoryIndex * 0.05,
                                                    }}
                                                    className="px-3 py-2"
                                                >
                                                    <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#D09C20]">
                                                        {category}
                                                    </p>

                                                    {links.map((item, index) => {
                                                        const Icon =
                                                            getDigitalLinkIcon(
                                                                item.title,
                                                            );

                                                        return (
                                                            <motion.a
                                                                key={item.id}
                                                                href={`/pusat-digital/${item.slug}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                variants={itemVariants}
                                                                initial="hidden"
                                                                animate="visible"
                                                                transition={{
                                                                    delay: index * 0.035,
                                                                }}
                                                                whileHover={{
                                                                    x: 4,
                                                                }}
                                                                className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[#EAF2FF]"
                                                            >
                                                                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#2466AA]">
                                                                    <Icon
                                                                        size={18}
                                                                        strokeWidth={2}
                                                                    />
                                                                </div>

                                                                <div>
                                                                    <span className="block text-sm font-semibold text-[#173B68]">
                                                                        {item.title}
                                                                    </span>

                                                                    {item.description && (
                                                                        <span className="mt-1 block text-xs font-normal leading-relaxed text-[#718096]">
                                                                            {item.description}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                        </motion.a>
                                                    );
                                                })}
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </nav>
            </div>

            {/* Navigasi Mobile */}
            <div className="border-t border-gray-100 px-5 py-3 lg:hidden">
                <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-[#526982]">
                    <Link
                        href="/"
                        className="transition hover:text-[#2466AA]"
                    >
                        Beranda
                    </Link>

                    <Link
                        href="/profil"
                        className="transition hover:text-[#2466AA]"
                    >
                        Profil
                    </Link>

                    <Link
                        href="/#program"
                        className="transition hover:text-[#2466AA]"
                    >
                        Program
                    </Link>

                    <Link
                        href="/agenda"
                        className="transition hover:text-[#2466AA]"
                    >
                        Agenda
                    </Link>

                    <Link
                        href="/berita"
                        className="transition hover:text-[#2466AA]"
                    >
                        Berita
                    </Link>

                    <Link
                        href="/galeri"
                        className="transition hover:text-[#2466AA]"
                    >
                        Galeri
                    </Link>

                    <Link
                        href="/#kontak"
                        className="transition hover:text-[#2466AA]"
                    >
                        Kontak
                    </Link>

                    {/* Dropdown Pusat Digital Mobile */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setShowDigitalMenu(!showDigitalMenu)
                            }
                            className="flex items-center gap-2 transition hover:text-[#2466AA]"
                            aria-expanded={showDigitalMenu}
                        >
                            Pusat Digital

                            <motion.span
                                animate={{
                                    rotate: showDigitalMenu ? 180 : 0,
                                }}
                                transition={{
                                    duration: 0.2,
                                    ease: "easeInOut",
                                }}
                                className="text-xs"
                            >
                                ⌄
                            </motion.span>
                        </button>

                        <AnimatePresence>
                            {showDigitalMenu && (
                                <motion.div
                                    variants={dropdownVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    className="absolute left-0 top-full z-[100] mt-3 w-[min(340px,85vw)] origin-top-left rounded-2xl border border-[#E5EAF1] bg-white p-3 shadow-xl"
                                >
                                    {categories.map((category, categoryIndex) => {
                                        const links = digitalLinks.filter(
                                            (item) =>
                                                item.category === category,
                                        );

                                        if (links.length === 0) return null;

                                        return (
                                            <motion.div
                                                key={category}
                                                variants={categoryVariants}
                                                initial="hidden"
                                                animate="visible"
                                                transition={{
                                                    delay: categoryIndex * 0.05,
                                                }}
                                                className="px-3 py-2"
                                            >
                                                <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#D09C20]">
                                                    {category}
                                                </p>

                                                {links.map((item, index) => {
                                                    const Icon =
                                                        getDigitalLinkIcon(
                                                            item.title,
                                                        );

                                                    return (
                                                        <motion.a
                                                            key={item.id}
                                                            href={`/pusat-digital/${item.slug}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            variants={itemVariants}
                                                            initial="hidden"
                                                            animate="visible"
                                                            transition={{
                                                                delay: index * 0.035,
                                                            }}
                                                            whileHover={{
                                                                x: 4,
                                                            }}
                                                            className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[#EAF2FF]"
                                                        >
                                                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#2466AA]">
                                                                <Icon
                                                                    size={18}
                                                                    strokeWidth={2}
                                                                />
                                                            </div>

                                                            <div>
                                                                <span className="block text-sm font-semibold text-[#173B68]">
                                                                    {item.title}
                                                                </span>

                                                                {item.description && (
                                                                    <span className="mt-1 block text-xs font-normal leading-relaxed text-[#718096]">
                                                                        {item.description}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </motion.a>
                                                    );
                                                })}
                                            </motion.div>
                                        );
                                    })}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </nav>
            </div>
        </motion.header>
    );
}
    