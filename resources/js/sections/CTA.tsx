import { motion } from "motion/react";
import type { SchoolProfile } from "./types";

export default function CTA({ profile }: { profile: SchoolProfile | null }) {
    return (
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
    );
}
