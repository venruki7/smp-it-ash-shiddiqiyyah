
import { Head, Link, useForm } from "@inertiajs/react";

type GalleryItem = {
    id: number;
    title: string;
    description: string | null;
    image: string;
    is_published: boolean;
};

export default function EditGallery({
    gallery,
}: {
    gallery: GalleryItem;
}) {
    const { data, setData, post, processing, errors } = useForm({
        title: gallery.title,
        description: gallery.description ?? "",
        image: null as File | null,
        is_published: gallery.is_published,
        _method: "put",
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post(`/gallery/${gallery.id}`, {
            forceFormData: true,
        });
    };

    const imageUrl = gallery.image.startsWith("http")
        ? gallery.image
        : `/storage/${gallery.image}`;

    const inputStyle =
        "w-full rounded-[10px] border border-input bg-background px-3.5 py-3 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

    const labelStyle =
        "mb-2 block text-sm font-bold text-foreground";

    return (
        <>
            <Head title="Edit Foto Galeri" />

            <main className="min-h-screen bg-background px-6 py-10 text-foreground">
                <div className="mx-auto max-w-3xl">
                    <Link
                        href="/gallery"
                        className="text-sm font-bold text-primary transition hover:opacity-80"
                    >
                        ← Kembali ke Kelola Galeri
                    </Link>

                    <div className="mt-6 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm md:p-8">
                        <h1 className="text-2xl font-black text-card-foreground">
                            Edit Foto Galeri
                        </h1>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Perbarui informasi dan dokumentasi foto kegiatan sekolah.
                        </p>

                        <form onSubmit={submit} className="mt-8 space-y-6">
                            <div>
                                <label className={labelStyle}>
                                    Judul Foto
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
                                    <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelStyle}>
                                    Deskripsi
                                </label>

                                <textarea
                                    value={data.description}
                                    onChange={(e) =>
                                        setData("description", e.target.value)
                                    }
                                    rows={4}
                                    className={inputStyle}
                                />

                                {errors.description && (
                                    <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelStyle}>
                                    Foto Saat Ini
                                </label>

                                <img
                                    src={imageUrl}
                                    alt={gallery.title}
                                    className="mb-4 h-56 w-full rounded-xl object-cover"
                                />

                                <label className={labelStyle}>
                                    Ganti Foto (Opsional)
                                </label>

                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(e) =>
                                        setData(
                                            "image",
                                            e.target.files?.[0] ?? null
                                        )
                                    }
                                    className={`${inputStyle} file:mr-4 file:rounded-lg file:border-0 file:bg-muted file:px-3 file:py-2 file:text-sm file:font-semibold file:text-foreground cursor-pointer`}
                                />

                                <p className="mt-2 text-xs text-muted-foreground">
                                    Format JPG, JPEG, PNG, atau WEBP. Maksimal 5 MB.
                                </p>

                                {errors.image && (
                                    <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                        {errors.image}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={data.is_published}
                                    onChange={(e) =>
                                        setData("is_published", e.target.checked)
                                    }
                                    className="h-4 w-4 accent-primary"
                                />

                                <label className="text-sm font-semibold text-foreground">
                                    Publikasikan foto di website
                                </label>
                            </div>

                            <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
                                >
                                    {processing
                                        ? "Menyimpan..."
                                        : "Simpan Perubahan"}
                                </button>

                                <Link
                                    href="/gallery"
                                    className="rounded-full border border-border px-7 py-3 text-sm font-bold text-foreground transition hover:bg-accent"
                                >
                                    Batal
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </>
    );
}
