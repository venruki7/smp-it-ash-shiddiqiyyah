import { Link } from "@inertiajs/react";
import { motion } from "motion/react";
import type { NewsItem } from "./types";

export default function News({ publishedNews }: { publishedNews: NewsItem[] }) {
    return (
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
                                            // Merender setiap berita; item adalah data berita dan index menentukan jeda animasi.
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
    );
}
