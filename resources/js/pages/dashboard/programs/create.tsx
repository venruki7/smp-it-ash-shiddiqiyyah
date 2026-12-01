
import { Head, Link, useForm } from "@inertiajs/react";

const inputStyle =
    "w-full box-border rounded-lg border border-input bg-background px-3 py-[11px] text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

const labelStyle =
    "mb-2 block text-sm font-semibold text-foreground";

export default function CreateProgram() {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        description: "",
        image: null as File | null,
        is_published: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post("/programs", {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Tambah Program Sekolah" />

            <div className="min-h-screen bg-background px-5 py-10 text-foreground">
                <div className="mx-auto max-w-[700px] rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                    <h1 className="mb-2 text-2xl font-bold text-card-foreground">
                        Tambah Program Sekolah
                    </h1>

                    <p className="mb-7 text-sm text-muted-foreground">
                        Isi informasi program yang ingin ditambahkan.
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
                                placeholder="Contoh: Program Tahfidz Al-Quran"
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
                                placeholder="Jelaskan program sekolah..."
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
                                Foto Program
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
                                    : "Simpan Program"}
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
