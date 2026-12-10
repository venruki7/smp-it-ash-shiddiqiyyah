import { Head, Link, useForm } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";

type DigitalLink = {
    id: number;
    title: string;
    description: string | null;
    category: string;
    url: string | null;
    slug: string | null;
    sort_order: number;
    is_active: boolean;
};

const inputClass =
    "w-full box-border rounded-lg border border-input bg-background px-[13px] py-[11px] text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

const labelClass = "mb-2 block text-sm font-semibold text-foreground";

const errorClass = "text-[13px] text-red-600 dark:text-red-400";

export default function EditDigitalLink({
    digitalLink,
}: {
    digitalLink: DigitalLink;
}) {
    const { data, setData, post, processing, errors } = useForm({
        title: digitalLink.title,
        description: digitalLink.description ?? "",
        category: digitalLink.category,
        url: digitalLink.url ?? "",
        sort_order: String(digitalLink.sort_order),
        is_active: digitalLink.is_active,
        _method: "put",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/digital-links/${digitalLink.id}`);
    };

    return (
        <>
            <Head title="Edit Pusat Digital" />

            <div className="min-h-screen bg-background px-5 py-10 text-foreground">
                <div className="mx-auto max-w-[850px]">
                    <div className="mb-[25px]">
                        <Link
                            href="/digital-links"
                            className="mb-4 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-100"
                        >
                            <ArrowLeft size={17} />
                            Kembali ke Pusat Digital
                        </Link>

                        <h1 className="mt-[15px] text-[28px] font-extrabold text-foreground">
                            Edit Pusat Digital
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Ubah informasi tautan layanan digital sekolah.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="rounded-[14px] border border-border bg-card p-[30px] text-card-foreground shadow-sm"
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
                                className={inputClass}
                                placeholder="Contoh: Website Resmi"
                            />

                            {errors.title && (
                                <p className={errorClass}>{errors.title}</p>
                            )}
                        </div>

                        {/* Deskripsi */}
                        <div className="mb-5">
                            <label className={labelClass}>Deskripsi</label>

                            <textarea
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                rows={3}
                                className={`${inputClass} resize-y`}
                                placeholder="Deskripsi singkat layanan..."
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

                        {/* URL Eksternal */}
                        <div className="mb-5">
                            <label className={labelClass}>
                                URL Eksternal
                            </label>

                            <input
                                type="text"
                                value={data.url}
                                onChange={(e) =>
                                    setData("url", e.target.value)
                                }
                                className={inputClass}
                                placeholder="https://contoh.com"
                            />

                            {errors.url && (
                                <p className={errorClass}>{errors.url}</p>
                            )}

                            <p className="mt-[6px] text-xs text-muted-foreground">
                                Pengunjung akan langsung diarahkan ke alamat URL ini.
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
                                        e.target.value === "1"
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
                        <div className="flex flex-wrap justify-end gap-2.5">
                            <Link
                                href="/digital-links"
                                className="rounded-lg bg-muted px-5 py-[11px] text-sm font-semibold text-foreground no-underline transition hover:bg-muted/80"
                            >
                                Batal
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="cursor-pointer rounded-lg bg-primary px-[22px] py-[11px] text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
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
