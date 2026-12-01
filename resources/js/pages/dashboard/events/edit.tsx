
import { Head, Link, useForm } from "@inertiajs/react";

type EventItem = {
    id: number;
    title: string;
    category: string | null;
    description: string | null;
    location: string | null;
    event_date: string;
    event_time: string | null;
    image: string | null;
    is_published: boolean;
};

const inputStyle =
    "w-full rounded-lg border border-input bg-background px-3 py-[11px] text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

const labelStyle =
    "mb-[7px] block text-sm font-semibold text-foreground";

export default function EventEdit({ event }: { event: EventItem }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: "put",
        title: event.title,
        category: event.category ?? "",
        description: event.description ?? "",
        location: event.location ?? "",
        event_date: event.event_date.slice(0, 10),
        event_time: event.event_time?.slice(0, 5) ?? "",
        image: null as File | null,
        is_published: event.is_published,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(`/events/${event.id}`, {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Edit Agenda" />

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
                            Edit Agenda Sekolah
                        </h1>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Perbarui informasi kegiatan sekolah.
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

                            {event.image && (
                                <div className="mb-3">
                                    <img
                                        src={`/storage/${event.image}`}
                                        alt={event.title}
                                        className="h-[120px] w-[180px] rounded-lg object-cover"
                                    />
                                    <p className="mt-1.5 text-xs text-muted-foreground">
                                        Foto yang saat ini digunakan
                                    </p>
                                </div>
                            )}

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
                                Kosongkan jika tidak ingin mengganti foto.
                                Maksimal 5 MB.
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
                                    : "Simpan Perubahan"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
