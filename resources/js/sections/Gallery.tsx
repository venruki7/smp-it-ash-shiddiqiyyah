import { useState } from "react";
import { motion } from "motion/react";
import type { GalleryItem } from "./types";

export default function Gallery({ galleries }: { galleries: GalleryItem[] }) {
    const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

    return (
        <>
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
                                            {/* Merender setiap foto galeri; item berisi data foto dan index mengatur animasi bertahap. */}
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
