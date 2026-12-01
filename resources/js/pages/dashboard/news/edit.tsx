
import { Head, Link, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";
import { ArrowLeft, Save } from "lucide-react";

interface NewsItem {
    id: number;
    title: string;
    category: string | null;
    excerpt: string | null;
    content: string;
    image: string | null;
    is_published: boolean;
    published_at: string | null;
}

interface Props {
    item: NewsItem;
}

export default function EditNews({ item }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        title: item.title ?? "",
        category: item.category ?? "",
        excerpt: item.excerpt ?? "",
        content: item.content ?? "",
        image: item.image ?? "",
        is_published: Boolean(item.is_published),
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        put(`/news/${item.id}`, {
            preserveScroll: true,
        });
    };

    const fieldStyle: React.CSSProperties = {
        display: "block",
        width: "100%",
        padding: "12px 16px",
        border: "1px solid var(--input)",
        borderRadius: "8px",
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
        fontSize: "14px",
        outlineColor: "#2563eb",
    };

    const labelStyle: React.CSSProperties = {
        display: "block",
        marginBottom: "8px",
        fontSize: "14px",
        fontWeight: 600,
        color: "var(--foreground)",
    };

    return (
        <>
            <Head title="Edit Berita" />

            <div className="min-h-screen bg-background p-6 text-foreground transition-colors sm:p-8">
                <div className="mx-auto max-w-4xl">
                    <Link
                        href="/news"
                        className="mb-6 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900"
                    >
                        <ArrowLeft size={16} />
                        Kembali
                    </Link>

                    <div className="mb-6">
                        <h1 className="text-2xl font-bold tracking-tight">
                            Edit Berita
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Ubah informasi dan konten berita sekolah.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8"
                    >
                        <div>
                            <label style={labelStyle}>
                                Judul Berita
                            </label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData("title", e.target.value)
                                }
                                placeholder="Masukkan judul berita"
                                style={fieldStyle}
                                required
                            />
                            {errors.title && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        <div>
                            <label style={labelStyle}>
                                Kategori
                            </label>
                            <input
                                type="text"
                                value={data.category}
                                onChange={(e) =>
                                    setData("category", e.target.value)
                                }
                                placeholder="Contoh: Kegiatan Sekolah"
                                style={fieldStyle}
                            />
                            {errors.category && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.category}
                                </p>
                            )}
                        </div>

                        <div>
                            <label style={labelStyle}>
                                Ringkasan Berita
                            </label>
                            <textarea
                                value={data.excerpt}
                                onChange={(e) =>
                                    setData("excerpt", e.target.value)
                                }
                                placeholder="Masukkan ringkasan berita"
                                rows={3}
                                style={fieldStyle}
                            />
                            {errors.excerpt && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.excerpt}
                                </p>
                            )}
                        </div>

                        <div>
                            <label style={labelStyle}>
                                Konten Berita
                            </label>
                            <textarea
                                value={data.content}
                                onChange={(e) =>
                                    setData("content", e.target.value)
                                }
                                placeholder="Tuliskan isi berita..."
                                rows={12}
                                style={fieldStyle}
                                required
                            />
                            {errors.content && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.content}
                                </p>
                            )}
                        </div>

                        <div>
                            <label style={labelStyle}>
                                Gambar Berita
                            </label>

                            {data.image && (
                                <div className="mb-3">
                                    <img
                                        src={
                                            data.image.startsWith("http")
                                                ? data.image
                                                : `/storage/${data.image.replace(/^\/?storage\//, "")}`
                                        }
                                        alt="Gambar berita"
                                        className="max-h-56 rounded-lg border border-border object-cover"
                                    />
                                </div>
                            )}

                            <input
                                type="text"
                                value={data.image}
                                onChange={(e) =>
                                    setData("image", e.target.value)
                                }
                                placeholder="Masukkan path gambar berita"
                                style={fieldStyle}
                            />
                            <p className="mt-2 text-xs text-muted-foreground">
                                Kosongkan jika tidak menggunakan gambar.
                            </p>
                            {errors.image && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.image}
                                </p>
                            )}
                        </div>

                        <div className="rounded-lg border border-border bg-muted/50 p-4">
                            <label className="flex cursor-pointer items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={data.is_published}
                                    onChange={(e) =>
                                        setData(
                                            "is_published",
                                            e.target.checked
                                        )
                                    }
                                    className="h-4 w-4 rounded border-border accent-blue-600"
                                />
                                <span className="text-sm font-semibold">
                                    Terbitkan berita
                                </span>
                            </label>
                            <p className="mt-1 ml-7 text-xs text-muted-foreground">
                                Aktifkan agar berita dapat dilihat oleh
                                pengunjung website.
                            </p>
                        </div>

                        <div className="flex flex-col-reverse justify-end gap-3 border-t border-border pt-6 sm:flex-row">
                            <Link
                                href="/news"
                                className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted"
                            >
                                Batal
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Save size={16} />
                                {processing ? "Menyimpan..." : "Simpan Perubahan"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
