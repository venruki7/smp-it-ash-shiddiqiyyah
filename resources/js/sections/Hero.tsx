import { motion } from "motion/react";
import type { SchoolProfile } from "./types";

export default function Hero({ profile }: { profile: SchoolProfile | null }) {
    return (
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
                                                href="/profil"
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
    );
}
