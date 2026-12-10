import { useEffect, useRef } from "react";
import { Link } from "@inertiajs/react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { EventItem } from "./types";

export default function Agenda({ events }: { events: EventItem[] }) {
    const agendaListRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = agendaListRef.current;
        if (!element) return;

        const handleWheel = (event: WheelEvent) => {
            event.preventDefault();
            event.stopPropagation();
            element.scrollLeft += event.deltaY !== 0 ? event.deltaY : event.deltaX;
        };

        element.addEventListener("wheel", handleWheel, { passive: false });

        return () => {
            element.removeEventListener("wheel", handleWheel);
        };
    }, []);

    return (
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
                                            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8E2EF] bg-white text-[#173B68] shadow-sm transition hover:border-[#2466AA] hover:bg-[#2466AA] hover:text-white cursor-pointer"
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
                                            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8E2EF] bg-white text-[#173B68] shadow-sm transition hover:border-[#2466AA] hover:bg-[#2466AA] hover:text-white cursor-pointer"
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
                                            {/* Merender setiap agenda; event berisi data agenda dan index dipakai untuk jeda animasi. */}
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
    );
}
