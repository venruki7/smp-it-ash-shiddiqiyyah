
import { Head, Link, useForm } from "@inertiajs/react";

export default function CreateNews() {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        category: "",
        excerpt: "",
        content: "",
        image: null as File | null,
        is_published: false,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        post("/news", {
            forceFormData: true,
        });
    }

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
        colorScheme: "normal",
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
            <Head title="Tambah Berita" />

            <div className="min-h-screen bg-background p-6 text-foreground transition-colors md:p-10">
                <div className="mx-auto max-w-3xl">
                    {/* Header */}
                    <Link
                        href="/news"
                        className="text-sm font-medium text-blue-600 transition hover:text-blue-400 hover:underline"
                    >
                        ← Kembali ke Berita
                    </Link>

                    <div className="mt-6">
                        <h1 className="text-2xl font-bold text-foreground">
                            Tambah Berita
                        </h1>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Tambahkan berita atau kegiatan terbaru sekolah.
                        </p>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-6 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-colors md:p-8"
                    >
                        {/* Judul */}
                        <div>
                            <label style={labelStyle}>Judul Berita</label>

                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData("title", e.target.value)
                                }
                                placeholder="Masukkan judul berita"
                                className="placeholder:text-muted-foreground"
                                style={fieldStyle}
                            />

                            {errors.title && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        {/* Kategori */}
                        <div>
                            <label style={labelStyle}>Kategori Berita</label>

                            <select
                                value={data.category}
                                onChange={(e) =>
                                    setData("category", e.target.value)
                                }
                                style={fieldStyle}
                            >
                                <option value="">Pilih kategori</option>
                                <option value="Akademik">Akademik</option>
                                <option value="Kegiatan">Kegiatan</option>
                                <option value="Prestasi">Prestasi</option>
                                <option value="Pengumuman">Pengumuman</option>
                            </select>

                            {errors.category && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.category}
                                </p>
                            )}
                        </div>

                        {/* Ringkasan */}
                        <div>
                            <label style={labelStyle}>
                                Ringkasan Berita
                            </label>

                            <textarea
                                value={data.excerpt}
                                onChange={(e) =>
                                    setData("excerpt", e.target.value)
                                }
                                rows={3}
                                placeholder="Tuliskan ringkasan singkat berita"
                                className="resize-y placeholder:text-muted-foreground"
                                style={fieldStyle}
                            />

                            {errors.excerpt && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.excerpt}
                                </p>
                            )}
                        </div>

                        {/* Isi Berita */}
                        <div>
                            <label style={labelStyle}>Isi Berita</label>

                            <textarea
                                value={data.content}
                                onChange={(e) =>
                                    setData("content", e.target.value)
                                }
                                rows={8}
                                placeholder="Tuliskan isi berita secara lengkap"
                                className="resize-y placeholder:text-muted-foreground"
                                style={fieldStyle}
                            />

                            {errors.content && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.content}
                                </p>
                            )}
                        </div>

                        {/* Gambar */}
                        <div>
                            <label style={labelStyle}>Gambar Berita</label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setData(
                                        "image",
                                        e.target.files?.[0] ?? null,
                                    )
                                }
                                className="file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-950 dark:file:text-blue-300 dark:hover:file:bg-blue-900"
                                style={fieldStyle}
                            />

                            <p className="mt-2 text-xs text-muted-foreground">
                                Format gambar yang didukung mengikuti
                                validasi pada server.
                            </p>

                            {errors.image && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.image}
                                </p>
                            )}
                        </div>

                        {/* Publikasi */}
                        <div className="rounded-lg border border-border bg-muted p-4">
                            <label className="flex cursor-pointer items-start gap-3">
                                <input
                                    type="checkbox"
                                    checked={data.is_published}
                                    onChange={(e) =>
                                        setData(
                                            "is_published",
                                            e.target.checked,
                                        )
                                    }
                                    className="mt-1 h-4 w-4 accent-blue-600"
                                />

                                <div>
                                    <p className="text-sm font-semibold text-foreground">
                                        Publikasikan berita sekarang
                                    </p>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Berita akan ditampilkan kepada
                                        pengunjung website.
                                    </p>
                                </div>
                            </label>
                        </div>

                        {/* Tombol */}
                        <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
                            <Link
                                href="/news"
                                className="rounded-lg border border-border bg-background px-5 py-3 text-center text-sm font-semibold text-foreground transition hover:bg-accent hover:text-accent-foreground"
                            >
                                Batal
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing
                                    ? "Menyimpan..."
                                    : "Simpan Berita"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
