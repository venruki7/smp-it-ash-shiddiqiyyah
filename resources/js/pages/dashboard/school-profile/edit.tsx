
import { Head, Link, useForm } from "@inertiajs/react";
import { FormEvent } from "react";
import { ArrowLeft } from "lucide-react";

type SchoolProfile = {
    id: number;
    school_name: string;
    tagline: string | null;
    history: string | null;
    vision: string | null;
    mission: string | null;
    address: string | null;
    phone: string | null;
    email: string | null;
    logo: string | null;
    hero_image: string | null;
};

export default function EditSchoolProfile({
    profile,
}: {
    profile: SchoolProfile | null;
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: "put",
        school_name: profile?.school_name ?? "SMP IT Ash Shidiqiyyah",
        tagline: profile?.tagline ?? "",
        history: profile?.history ?? "",
        vision: profile?.vision ?? "",
        mission: profile?.mission ?? "",
        address: profile?.address ?? "",
        phone: profile?.phone ?? "",
        email: profile?.email ?? "",
        logo: null as File | null,
        hero_image: null as File | null,
    });

    const inputStyle =
        "w-full rounded-lg border border-input bg-background px-3 py-3 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

    const labelStyle =
        "mb-2 block text-sm font-semibold text-foreground";

    function handleSubmit(e: FormEvent) {
        e.preventDefault();

        post("/school-profile", {
            forceFormData: true,
        });
    }

    return (
        <>
            <Head title="Edit Profil Sekolah" />

            <div className="min-h-screen bg-background px-6 py-10 text-foreground">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-8">
                        <Link
                            href="/dashboard"
                            className="mb-4 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-100"
                        >
                            <ArrowLeft size={17} />
                            Kembali ke Dasbor
                        </Link>

                        <h1 className="mt-4 text-3xl font-black text-foreground">
                            Profil Sekolah
                        </h1>

                        <p className="mt-2 text-muted-foreground">
                            Kelola informasi dan identitas SMP IT Ash
                            Shiddiqiyyah.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-8"
                    >
                        <div>
                            <h2 className="text-lg font-bold text-card-foreground">
                                Identitas Sekolah
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Informasi dasar sekolah.
                            </p>
                        </div>

                        {[
                            {
                                label: "Nama Sekolah",
                                name: "school_name" as const,
                            },
                            { label: "Tagline", name: "tagline" as const },
                            { label: "Alamat", name: "address" as const },
                            { label: "Nomor Telepon", name: "phone" as const },
                            { label: "Email", name: "email" as const },
                        ].map((field) => (
                            <div key={field.name}>
                                <label className={labelStyle}>
                                    {field.label}
                                </label>
                                <input
                                    type="text"
                                    value={data[field.name]}
                                    onChange={(e) =>
                                        setData(field.name, e.target.value)
                                    }
                                    className={inputStyle}
                                />
                                {errors[field.name] && (
                                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                        {errors[field.name]}
                                    </p>
                                )}
                            </div>
                        ))}

                        <div className="border-t border-border pt-6">
                            <h2 className="text-lg font-bold text-card-foreground">
                                Sejarah, Visi, dan Misi
                            </h2>
                        </div>

                        {[
                            {
                                label: "Sejarah Sekolah",
                                name: "history" as const,
                            },
                            { label: "Visi Sekolah", name: "vision" as const },
                            { label: "Misi Sekolah", name: "mission" as const },
                        ].map((field) => (
                            <div key={field.name}>
                                <label className={labelStyle}>
                                    {field.label}
                                </label>
                                <textarea
                                    rows={5}
                                    value={data[field.name]}
                                    onChange={(e) =>
                                        setData(field.name, e.target.value)
                                    }
                                    className={inputStyle}
                                />
                                {errors[field.name] && (
                                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                        {errors[field.name]}
                                    </p>
                                )}
                            </div>
                        ))}

                        <div className="border-t border-border pt-6">
                            <h2 className="text-lg font-bold text-card-foreground">
                                Logo Sekolah
                            </h2>

                            {profile?.logo && (
                                <img
                                    src={`/storage/${profile.logo}`}
                                    alt="Logo sekolah"
                                    className="my-4 h-24 w-24 object-contain"
                                />
                            )}

                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={(e) =>
                                    setData("logo", e.target.files?.[0] ?? null)
                                }
                                className="mt-3 block w-full text-sm text-foreground file:mr-4 file:rounded-lg file:border-0 file:bg-muted file:px-3 file:py-2 file:text-sm file:font-semibold file:text-foreground cursor-pointer"
                            />

                            {errors.logo && (
                                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                    {errors.logo}
                                </p>
                            )}

                            <p className="mt-2 text-xs text-muted-foreground">
                                Format JPG, PNG, atau WEBP. Maksimal 5 MB.
                            </p>
                        </div>

                        <div className="border-t border-border pt-6">
                            <h2 className="text-lg font-bold text-card-foreground">
                                Foto Hero Halaman Utama
                            </h2>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Gambar utama yang tampil sebagai background
                                halaman depan.
                            </p>

                            {profile?.hero_image && (
                                <img
                                    src={`/storage/${profile.hero_image}`}
                                    alt="Foto Hero"
                                    className="my-4 h-48 w-full rounded-xl object-cover"
                                />
                            )}

                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={(e) =>
                                    setData(
                                        "hero_image",
                                        e.target.files?.[0] ?? null,
                                    )
                                }
                                className="mt-3 block w-full text-sm text-foreground file:mr-4 file:rounded-lg file:border-0 file:bg-muted file:px-3 file:py-2 file:text-sm file:font-semibold file:text-foreground cursor-pointer"
                            />

                            {errors.hero_image && (
                                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                    {errors.hero_image}
                                </p>
                            )}

                            <p className="mt-2 text-xs text-muted-foreground">
                                Format JPG, PNG, atau WEBP. Maksimal 5 MB.
                                Kosongkan jika tidak ingin mengganti foto.
                            </p>
                        </div>

                        <div className="flex justify-end border-t border-border pt-6">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50 cursor-pointer"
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
