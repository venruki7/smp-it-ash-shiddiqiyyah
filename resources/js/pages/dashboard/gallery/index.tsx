
import { ArrowLeft } from "lucide-react";
import { Head, Link, router } from "@inertiajs/react";

type GalleryItem = {
    id: number;
    title: string;
    description: string | null;
    image: string;
    is_published: boolean;
    created_at: string;
};

export default function GalleryIndex({
    galleries,
}: {
    galleries: GalleryItem[];
}) {
    const deleteGallery = (id: number) => {
        if (confirm("Apakah kamu yakin ingin menghapus foto ini?")) {
            router.delete(`/gallery/${id}`);
        }
    };

    return (
        <>
            <Head title="Kelola Galeri" />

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

                            <h1 className="text-3xl font-black text-foreground">
                                Kelola Galeri
                            </h1>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Kelola foto kegiatan SMP IT Ash Shidiqiyyah.
                            </p>
                        </div>

                        <Link
                            href="/gallery/create"
                            className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90"
                        >
                            + Tambah Foto
                        </Link>
                    </div>

                    {galleries.length > 0 ? (
                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {galleries.map((item) => (
                                <article
                                    key={item.id}
                                    className="overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm"
                                >
                                    <img
                                        src={`/storage/${item.image}`}
                                        alt={item.title}
                                        className="h-56 w-full object-cover"
                                    />

                                    <div className="p-5">
                                        <div className="flex items-center justify-between gap-3">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-bold ${
                                                    item.is_published
                                                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                                                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400"
                                                }`}
                                            >
                                                {item.is_published
                                                    ? "Dipublikasikan"
                                                    : "Draft"}
                                            </span>
                                        </div>

                                        <h2 className="mt-4 text-lg font-extrabold text-card-foreground">
                                            {item.title}
                                        </h2>

                                        {item.description && (
                                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                                                {item.description}
                                            </p>
                                        )}

                                        <div className="mt-6 flex gap-3">
                                            <Link
                                                href={`/gallery/${item.id}/edit`}
                                                className="flex-1 rounded-full border border-primary px-4 py-2 text-center text-sm font-bold text-primary transition hover:bg-accent"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    deleteGallery(item.id)
                                                }
                                                className="flex-1 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-100 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-950/70"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-10 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
                            <h2 className="text-lg font-bold text-card-foreground">
                                Belum Ada Foto
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Foto kegiatan sekolah yang kamu unggah akan
                                muncul di sini.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
