
import { Head, Link, useForm } from "@inertiajs/react";
import DigitalLinkEditor from "@/components/digital-link-editor";

const readImageAsBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            if (typeof reader.result === "string") {
                resolve(reader.result);
            } else {
                reject(new Error("Gagal membaca gambar."));
            }
        };

        reader.onerror = () => reject(new Error("Gagal membaca gambar."));

        reader.readAsDataURL(file);
    });
};

const inputClass =
    "w-full box-border rounded-lg border border-input bg-background px-[13px] py-[11px] text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

const labelClass =
    "mb-[7px] block text-sm font-bold text-foreground";

const errorClass =
    "mt-[5px] text-[13px] text-red-600 dark:text-red-400";

export default function DigitalLinkCreate() {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        description: "",
        category: "Informasi Sekolah",
        url: "",
        content: "",
        image_data: "",
        sort_order: "0",
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post("/digital-links");
    };

    return (
        <>
            <Head title="Tambah Tautan Pusat Digital" />

            <div className="min-h-screen bg-background px-5 py-8 text-foreground">
                <div className="mx-auto max-w-[750px]">
                    <div className="mb-[25px]">
                        <Link
                            href="/digital-links"
                            className="text-sm font-bold text-primary no-underline hover:underline"
                        >
                            ← Kembali ke Pusat Digital
                        </Link>

                        <h1 className="mt-[18px] text-[27px] font-extrabold text-foreground">
                            Tambah Tautan
                        </h1>

                        <p className="mt-[5px] text-sm text-muted-foreground">
                            Tambahkan layanan baru ke menu Pusat Digital.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="rounded-[14px] border border-border bg-card p-7 text-card-foreground"
                    >
                        {/* Nama Layanan */}
                        <div className="mb-5">
                            <label className={labelClass}>
                                Nama Layanan
                            </label>

                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData("title", e.target.value)
                                }
                                placeholder="Contoh: Website Resmi"
                                className={inputClass}
                            />

                            {errors.title && (
                                <p className={errorClass}>{errors.title}</p>
                            )}
                        </div>

                        {/* Deskripsi */}
                        <div className="mb-5">
                            <label className={labelClass}>
                                Deskripsi Layanan
                            </label>

                            <textarea
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                placeholder="Jelaskan fungsi atau kegunaan layanan ini..."
                                rows={3}
                                className={`${inputClass} resize-y font-[inherit]`}
                            />

                            {errors.description && (
                                <p className={errorClass}>
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* Kategori */}
                        <div className="mb-5">
                            <label className={labelClass}>Kategori</label>

                            <select
                                value={data.category}
                                onChange={(e) =>
                                    setData("category", e.target.value)
                                }
                                className={inputClass}
                            >
                                <option value="Informasi Sekolah">
                                    Informasi Sekolah
                                </option>
                                <option value="Layanan Akademik">
                                    Layanan Akademik
                                </option>
                                <option value="Manajemen Sekolah">
                                    Manajemen Sekolah
                                </option>
                            </select>

                            {errors.category && (
                                <p className={errorClass}>
                                    {errors.category}
                                </p>
                            )}
                        </div>

                        {/* URL */}
                        <div className="mb-5">
                            <label className={labelClass}>URL Layanan</label>

                            <input
                                type="url"
                                value={data.url}
                                onChange={(e) =>
                                    setData("url", e.target.value)
                                }
                                placeholder="https://contoh.com"
                                className={inputClass}
                            />

                            {errors.url && (
                                <p className={errorClass}>{errors.url}</p>
                            )}
                        </div>

                        {/* Konten Halaman */}
                        <div className="mb-5">
                            <label className={labelClass}>
                                Konten Halaman
                            </label>

                            <DigitalLinkEditor
                                content={data.content}
                                onChange={(content) =>
                                    setData("content", content)
                                }
                            />

                            {errors.content && (
                                <p className={errorClass}>
                                    {errors.content}
                                </p>
                            )}
                        </div>

                        {/* Gambar Halaman */}
                        <div className="mb-5">
                            <label className={labelClass}>
                                Gambar Halaman
                            </label>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={async (e) => {
                                    const file = e.target.files?.[0];

                                    if (!file) return;

                                    if (
                                        ![
                                            "image/jpeg",
                                            "image/png",
                                            "image/webp",
                                        ].includes(file.type)
                                    ) {
                                        alert(
                                            "Format gambar harus JPG, PNG, atau WEBP.",
                                        );
                                        e.target.value = "";
                                        return;
                                    }

                                    if (file.size > 5 * 1024 * 1024) {
                                        alert("Ukuran gambar maksimal 5 MB.");
                                        e.target.value = "";
                                        return;
                                    }

                                    try {
                                        const base64 =
                                            await readImageAsBase64(file);
                                        setData("image_data", base64);
                                    } catch {
                                        alert("Gagal membaca gambar.");
                                    }
                                }}
                                className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:font-semibold file:text-foreground cursor-pointer`}
                            />

                            {errors.image_data && (
                                <p className={errorClass}>
                                    {errors.image_data}
                                </p>
                            )}

                            <p className="mt-[6px] text-xs text-muted-foreground">
                                Format JPG, PNG, atau WEBP. Maksimal 5 MB.
                            </p>
                        </div>

                        {/* Urutan */}
                        <div className="mb-5">
                            <label className={labelClass}>
                                Urutan Tampilan
                            </label>

                            <input
                                type="number"
                                min="0"
                                value={data.sort_order}
                                onChange={(e) =>
                                    setData("sort_order", e.target.value)
                                }
                                className={inputClass}
                            />

                            <p className="mt-[5px] text-xs text-muted-foreground">
                                Angka lebih kecil akan ditampilkan lebih dahulu.
                            </p>

                            {errors.sort_order && (
                                <p className={errorClass}>
                                    {errors.sort_order}
                                </p>
                            )}
                        </div>

                        {/* Status */}
                        <div className="mb-[25px]">
                            <label className={labelClass}>
                                Status Layanan
                            </label>

                            <select
                                value={data.is_active ? "1" : "0"}
                                onChange={(e) =>
                                    setData(
                                        "is_active",
                                        e.target.value === "1",
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="1">Aktif</option>
                                <option value="0">Nonaktif</option>
                            </select>

                            {errors.is_active && (
                                <p className={errorClass}>
                                    {errors.is_active}
                                </p>
                            )}
                        </div>

                        {/* Tombol */}
                        <div className="flex justify-end gap-2.5">
                            <Link
                                href="/digital-links"
                                className="rounded-lg bg-muted px-[18px] py-[11px] font-bold text-foreground no-underline transition hover:bg-muted/80"
                            >
                                Batal
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-primary px-5 py-[11px] font-bold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                            >
                                {processing
                                    ? "Menyimpan..."
                                    : "Simpan Tautan"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
