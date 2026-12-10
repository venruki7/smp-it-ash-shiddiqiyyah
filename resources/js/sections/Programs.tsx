import { useRef } from "react";
import { Link } from "@inertiajs/react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProgramItem } from "./types";

export default function Programs({ programs }: { programs: ProgramItem[] }) {
    const programListRef = useRef<HTMLDivElement>(null);

    return (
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
                                            {/* Merender setiap program dari data backend; program adalah data item dan index adalah urutannya. */}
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
    );
}
