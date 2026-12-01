
import { Head, Link, useForm } from "@inertiajs/react";

const inputStyle =
    "w-full rounded-lg border border-input bg-background px-3 py-[11px] text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

const labelStyle =
    "mb-[7px] block text-sm font-semibold text-foreground";

export default function EventCreate() {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        category: "",
        description: "",
        location: "",
        event_date: "",
        event_time: "",
        image: null as File | null,
        is_published: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post("/events", {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Tambah Agenda" />

            <div className="min-h-screen bg-background px-6 py-7 text-foreground">
                <div className="mx-auto max-w-[850px]">
                    <div className="mb-6">
                        <Link
                            href="/events"
                            className="text-sm font-semibold text-primary transition hover:opacity-80"
                        >
                            ← Kembali ke Agenda
                        </Link>

                        <h1 className="mt-4 text-2xl font-extrabold text-foreground">
                            Tambah Agenda Sekolah
                        </h1>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Masukkan informasi kegiatan sekolah.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="grid gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7"
                    >
                        <div>
                            <label className={labelStyle}>
                                Nama Kegiatan
                            </label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData("title", e.target.value)
                                }
                                placeholder="Contoh: Peringatan Hari Kemerdekaan"
                                className={inputStyle}
                            />
                            {errors.title && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className={labelStyle}>Kategori</label>
                            <input
                                type="text"
                                value={data.category}
                                onChange={(e) =>
                                    setData("category", e.target.value)
                                }
                                placeholder="Contoh: Keagamaan, Akademik, Olahraga"
                                className={inputStyle}
                            />
                            {errors.category && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.category}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className={labelStyle}>
                                Deskripsi Kegiatan
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                rows={5}
                                placeholder="Jelaskan informasi kegiatan sekolah..."
                                className={`${inputStyle} resize-y`}
                            />
                            {errors.description && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className={labelStyle}>
                                Lokasi Kegiatan
                            </label>
                            <input
                                type="text"
                                value={data.location}
                                onChange={(e) =>
                                    setData("location", e.target.value)
                                }
                                placeholder="Contoh: Lapangan Sekolah"
                                className={inputStyle}
                            />
                            {errors.location && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.location}
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className={labelStyle}>
                                    Tanggal Kegiatan
                                </label>
                                <input
                                    type="date"
                                    value={data.event_date}
                                    onChange={(e) =>
                                        setData("event_date", e.target.value)
                                    }
                                    className={`${inputStyle} cursor-pointer`}
                                />
                                {errors.event_date && (
                                    <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                        {errors.event_date}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelStyle}>
                                    Waktu Kegiatan
                                </label>
                                <input
                                    type="time"
                                    value={data.event_time}
                                    onChange={(e) =>
                                        setData("event_time", e.target.value)
                                    }
                                    className={`${inputStyle} cursor-pointer`}
                                />
                                {errors.event_time && (
                                    <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                        {errors.event_time}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className={labelStyle}>
                                Foto Kegiatan
                            </label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) =>
                                    setData(
                                        "image",
                                        e.target.files?.[0] ?? null,
                                    )
                                }
                                className={`${inputStyle} p-[9px] file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-foreground cursor-pointer`}
                            />
                            <p className="mt-1.5 text-xs text-muted-foreground">
                                Format JPG, PNG, atau WEBP. Maksimal 5 MB.
                            </p>
                            {errors.image && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.image}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
                                <input
                                    type="checkbox"
                                    checked={data.is_published}
                                    onChange={(e) =>
                                        setData(
                                            "is_published",
                                            e.target.checked,
                                        )
                                    }
                                    className="size-[17px] accent-primary"
                                />
                                Publikasikan agenda
                            </label>
                            {errors.is_published && (
                                <p className="mt-1 text-[13px] text-red-600 dark:text-red-400">
                                    {errors.is_published}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-wrap justify-end gap-2.5 border-t border-border pt-5">
                            <Link
                                href="/events"
                                className="rounded-lg border border-border bg-muted px-[18px] py-[11px] text-sm font-semibold text-foreground transition hover:opacity-80"
                            >
                                Batal
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-primary px-5 py-[11px] font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                                {processing
                                    ? "Menyimpan..."
                                    : "Simpan Agenda"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
