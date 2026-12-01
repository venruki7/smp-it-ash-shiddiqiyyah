import { Head, Link, useForm } from "@inertiajs/react";

export default function CreateGallery() {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        description: "",
        image: null as File | null,
        is_published: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post("/gallery", {
            forceFormData: true,
        });
    };

    const inputStyle: React.CSSProperties = {
        width: "100%",
        padding: "12px 14px",
        border: "1px solid #D1D5DB",
        borderRadius: "10px",
        backgroundColor: "#FFFFFF",
        color: "#111827",
        colorScheme: "light",
        outline: "none",
    };

    const labelStyle: React.CSSProperties = {
        display: "block",
        marginBottom: "8px",
        color: "#173B68",
        fontWeight: 700,
        fontSize: "14px",
    };

    return (
        <>
            <Head title="Tambah Foto Galeri" />

            <main className="min-h-screen bg-[#F5F7FB] px-6 py-10">
                <div className="mx-auto max-w-3xl">
                    <Link
                        href="/gallery"
                        className="text-sm font-bold text-[#2466AA]"
                    >
                        ← Kembali ke Kelola Galeri
                    </Link>

                    <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm md:p-8">
                        <h1 className="text-2xl font-black text-[#173B68]">
                            Tambah Foto Galeri
                        </h1>

                        <p className="mt-2 text-sm text-[#6B7E96]">
                            Tambahkan dokumentasi kegiatan SMP IT Ash Shidiqiyyah.
                        </p>

                        <form onSubmit={submit} className="mt-8 space-y-6">
                            <div>
                                <label style={labelStyle}>
                                    Judul Foto
                                </label>

                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                    placeholder="Contoh: Kegiatan Belajar Mengajar"
                                    style={inputStyle}
                                />

                                {errors.title && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label style={labelStyle}>
                                    Deskripsi
                                </label>

                                <textarea
                                    value={data.description}
                                    onChange={(e) =>
                                        setData("description", e.target.value)
                                    }
                                    placeholder="Tuliskan deskripsi kegiatan..."
                                    rows={4}
                                    style={inputStyle}
                                />

                                {errors.description && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label style={labelStyle}>
                                    Upload Foto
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
                                    style={inputStyle}
                                />

                                <p className="mt-2 text-xs text-[#6B7E96]">
                                    Format JPG, JPEG, PNG, atau WEBP. Maksimal 5 MB.
                                </p>

                                {errors.image && (
                                    <p className="mt-2 text-sm text-red-600">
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
                                    className="h-4 w-4 accent-[#173B68]"
                                />

                                <label className="text-sm font-semibold text-[#173B68]">
                                    Publikasikan foto di website
                                </label>
                            </div>

                            <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-6">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-full bg-[#173B68] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#2466AA] disabled:opacity-50"
                                >
                                    {processing ? "Menyimpan..." : "Simpan Foto"}
                                </button>

                                <Link
                                    href="/gallery"
                                    className="rounded-full border border-gray-300 px-7 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50"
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
