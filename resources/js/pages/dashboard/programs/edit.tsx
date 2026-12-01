
import { Head, Link, useForm } from "@inertiajs/react";

type Program = {
    id: number;
    title: string;
    description: string | null;
    image: string | null;
    is_published: boolean;
};

const inputStyle =
    "w-full box-border rounded-lg border border-input bg-background px-3 py-[11px] text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

const labelStyle =
    "mb-2 block text-sm font-semibold text-foreground";

export default function EditProgram({ program }: { program: Program }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: "put",
        title: program.title,
        description: program.description ?? "",
        image: null as File | null,
        is_published: program.is_published,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post(`/programs/${program.id}`, {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Edit Program Sekolah" />

            <div className="min-h-screen bg-background px-5 py-10 text-foreground">
                <div className="mx-auto max-w-[700px] rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                    <h1 className="mb-2 text-2xl font-bold text-card-foreground">
                        Edit Program Sekolah
                    </h1>

                    <p className="mb-7 text-sm text-muted-foreground">
                        Perbarui informasi program sekolah.
                    </p>

                    <form onSubmit={submit}>
                        <div className="mb-5">
                            <label className={labelStyle}>
                                Nama Program
                            </label>

                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData("title", e.target.value)
                                }
                                className={inputStyle}
                            />

                            {errors.title && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        <div className="mb-5">
                            <label className={labelStyle}>
                                Deskripsi Program
                            </label>

                            <textarea
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                rows={5}
                                className={`${inputStyle} resize-y`}
                            />

                            {errors.description && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <div className="mb-5">
                            <label className={labelStyle}>
                                Foto Saat Ini
                            </label>

                            {program.image ? (
                                <img
                                    src={`/storage/${program.image}`}
                                    alt={program.title}
                                    className="mb-3 max-h-[220px] w-full rounded-lg object-cover"
                                />
                            ) : (
                                <p className="mb-3 text-[13px] text-muted-foreground">
                                    Belum ada foto.
                                </p>
                            )}

                            <label className={labelStyle}>
                                Ganti Foto (Opsional)
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setData(
                                        "image",
                                        e.target.files?.[0] ?? null,
                                    )
                                }
                                className={`${inputStyle} p-[9px] file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-foreground cursor-pointer`}
                            />

                            {errors.image && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.image}
                                </p>
                            )}
                        </div>

                        <div className="mb-7 flex items-center gap-2.5">
                            <input
                                type="checkbox"
                                checked={data.is_published}
                                onChange={(e) =>
                                    setData(
                                        "is_published",
                                        e.target.checked,
                                    )
                                }
                                className="size-4 accent-primary"
                            />

                            <label className="text-sm text-foreground">
                                Publikasikan program
                            </label>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-primary px-5 py-[11px] font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                                {processing
                                    ? "Menyimpan..."
                                    : "Simpan Perubahan"}
                            </button>

                            <Link
                                href="/programs"
                                className="rounded-lg border border-border bg-muted px-5 py-[11px] font-semibold text-foreground transition hover:opacity-80"
                            >
                                Kembali
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
