
import { ArrowLeft } from "lucide-react";
import { Head, Link, router } from "@inertiajs/react";

type Program = {
    id: number;
    title: string;
    description: string | null;
    image: string | null;
    is_published: boolean;
};

const buttonStyle =
    "inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold transition";

export default function Index({ programs }: { programs: Program[] }) {
    const handleDelete = (id: number) => {
        if (confirm("Yakin ingin menghapus program ini?")) {
            router.delete(`/programs/${id}`);
        }
    };

    return (
        <>
            <Head title="Kelola Program Sekolah" />

            <div className="min-h-screen bg-background px-6 py-10 text-foreground">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <Link
                                href="/dashboard"
                                className="mb-4 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-100"
                            >
                                <ArrowLeft size={17} />
                                Kembali ke Dasbor
                            </Link>

                            <h1 className="mt-4 text-2xl font-bold text-foreground">
                                Kelola Program Sekolah
                            </h1>

                            <p className="mt-2 text-sm text-muted-foreground">
                                Tambah dan atur program sekolah.
                            </p>
                        </div>

                        <Link
                            href="/programs/create"
                            className={`${buttonStyle} bg-primary text-primary-foreground hover:opacity-90`}
                        >
                            + Tambah Program
                        </Link>
                    </div>

                    {programs.length === 0 ? (
                        <div className="rounded-xl border border-border bg-card px-6 py-12 text-center text-muted-foreground">
                            Belum ada program sekolah.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {programs.map((program) => (
                                <div
                                    key={program.id}
                                    className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
                                >
                                    {program.image && (
                                        <img
                                            src={`/storage/${program.image}`}
                                            alt={program.title}
                                            className="h-[190px] w-full object-cover"
                                        />
                                    )}

                                    <div className="p-5">
                                        <div className="mb-3 flex items-start justify-between gap-3">
                                            <h2 className="text-lg font-bold text-card-foreground">
                                                {program.title}
                                            </h2>

                                            <span
                                                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                                    program.is_published
                                                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                                                        : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                                                }`}
                                            >
                                                {program.is_published
                                                    ? "Dipublikasikan"
                                                    : "Draft"}
                                            </span>
                                        </div>

                                        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                                            {program.description ||
                                                "Tidak ada deskripsi."}
                                        </p>

                                        <div className="flex gap-2">
                                            <Link
                                                href={`/programs/${program.id}/edit`}
                                                className={`${buttonStyle} border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900`}
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(program.id)
                                                }
                                                className={`${buttonStyle} border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-900 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900 cursor-pointer`}
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
