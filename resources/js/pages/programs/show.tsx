import { Head, Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import PublicNavbar from "@/components/public-navbar";

type Program = {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    image: string | null;
};

export default function ProgramShow({
    program,
}: {
    program: Program;
}) {
    return (
        <>
            <Head title={program.title} />

            <div className="min-h-screen bg-[#F8FAFC]">
                <PublicNavbar />

                <main className="mx-auto max-w-5xl px-6 py-14 lg:py-20">
                    <article>
                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#E0A923]">
                            Program Sekolah
                        </p>

                        <h1 className="mt-4 break-words text-3xl font-black leading-tight text-[#173B68] sm:text-5xl">
                            {program.title}
                        </h1>

                        {program.image && (
                            <img
                                src={`/storage/${program.image}`}
                                alt={program.title}
                                className="mt-10 max-h-[500px] w-full rounded-3xl object-cover shadow-sm"
                            />
                        )}

                        <div className="mt-10 rounded-3xl bg-white p-7 shadow-sm sm:p-10">
                            <h2 className="text-xl font-extrabold text-[#173B68]">
                                Tentang Program
                            </h2>

                            <p className="mt-5 whitespace-pre-line break-words text-base leading-8 text-[#61758E]">
                                {program.description ||
                                    "Informasi mengenai program ini sedang dipersiapkan."}
                            </p>
                        </div>

                        <div className="mt-10">
                            <Link
                                href="/#program"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#2466AA] px-6 py-3 font-bold text-white transition hover:bg-[#173B68]"
                            >
                                <ArrowLeft size={18} />
                                Kembali ke Program
                            </Link>
                        </div>
                    </article>
                </main>

                <footer className="bg-slate-950 px-6 py-10 text-white">
                    <div className="mx-auto flex max-w-5xl flex-col justify-between gap-5 md:flex-row">
                        <div>
                            <h3 className="text-lg font-bold">
                                SMP IT ASH SHIDDIQIYYAH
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
