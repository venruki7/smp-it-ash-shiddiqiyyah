import { motion } from "motion/react";
import { MapPin, Phone, Mail } from "lucide-react";
import type { SchoolProfile } from "./types";

export default function CTA({
    profile,
}: {
    profile: SchoolProfile | null;
}) {
    const mapUrl = profile?.address
        ? `https://www.google.com/maps?q=${encodeURIComponent(profile.address)}&output=embed`
        : null;

    return (
        <section id="kontak" className="px-3 pb-5 sm:px-5">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#173B68] px-6 py-14 sm:px-10 sm:py-16 lg:px-16"
            >
                {/* Decorative Circles */}
                <motion.div
                    animate={{
                        scale: [1, 1.08, 1],
                        rotate: [0, 8, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/[0.05]"
                />

                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, -8, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/[0.05]"
                />

                <div className="relative z-10">
                    {/* CTA Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mx-auto mb-12 max-w-2xl text-center"
                    >
                        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#F4C84A]">
                            Mari Bergabung
                        </p>

                        <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                            Masa depan yang baik dimulai dari sini.
                        </h2>

                        <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
                            Kenali lebih dekat SMP IT Ash Shidiqiyyah dan
                            jadilah bagian dari lingkungan pendidikan yang
                            mendukung tumbuh kembang generasi berprestasi.
                        </p>
                    </motion.div>

                    {/* Maps & Contact */}
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
                        {/* Google Maps */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="flex flex-col"
                        >
                            <div className="mb-5 flex items-center gap-3">

                                <h3 className="text-xl font-bold text-white">
                                    Lokasi
                                </h3>
                            </div>

                            {mapUrl ? (
                                <div className="h-[280px] overflow-hidden rounded-2xl sm:h-[340px]">
                                    <iframe
                                        src={mapUrl}
                                        title="Lokasi SMP IT Ash Shidiqiyyah"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        allowFullScreen
                                        className="h-full w-full"
                                    />
                                </div>
                            ) : (
                                <div className="flex h-[280px] items-center justify-center rounded-2xl border border-white/15 text-center sm:h-[340px]">
                                    <div className="px-6">
                                        <MapPin className="mx-auto mb-3 h-10 w-10 text-white/50" />

                                        <p className="text-sm text-white/70">
                                            Informasi lokasi sekolah belum
                                            tersedia.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </motion.div>

                        {/* Contact Information */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="flex flex-col"
                        >
                            <div className="mb-5 flex items-center gap-3">

                                <h3 className="text-xl font-bold text-white">
                                    Informasi Kontak
                                </h3>
                            </div>

                            <div className="space-y-7">
                                {/* Address */}
                                {profile?.address && (
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                            <MapPin className="h-5 w-5 text-[#F4C84A]" />
                                        </div>

                                        <div>
                                            <h4 className="mb-1 font-semibold text-white">
                                                Alamat
                                            </h4>

                                            <p className="text-sm leading-relaxed text-white/75">
                                                {profile.address}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Phone */}
                                {profile?.phone && (
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                            <Phone className="h-5 w-5 text-[#F4C84A]" />
                                        </div>

                                        <div>
                                            <h4 className="mb-1 font-semibold text-white">
                                                Telepon
                                            </h4>

                                            <a
                                                href={`tel:${profile.phone}`}
                                                className="text-sm text-white/75 transition hover:text-[#F4C84A]"
                                            >
                                                {profile.phone}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {/* Email */}
                                {profile?.email && (
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                            <Mail className="h-5 w-5 text-[#F4C84A]" />
                                        </div>

                                        <div>
                                            <h4 className="mb-1 font-semibold text-white">
                                                Email
                                            </h4>

                                            <a
                                                href={`mailto:${profile.email}`}
                                                className="break-all text-sm text-white/75 transition hover:text-[#F4C84A]"
                                            >
                                                {profile.email}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {!profile?.address &&
                                    !profile?.phone &&
                                    !profile?.email && (
                                        <p className="text-sm text-white/70">
                                            Informasi kontak sekolah belum
                                            tersedia.
                                        </p>
                                    )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}