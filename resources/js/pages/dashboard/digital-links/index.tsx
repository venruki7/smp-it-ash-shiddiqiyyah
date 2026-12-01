
import { Head, Link, router } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";

type DigitalLink = {
    id: number;
    title: string;
    category: string;
    url: string | null;
    sort_order: number;
    is_active: boolean;
};

export default function DigitalLinksIndex({
    digitalLinks,
}: {
    digitalLinks: DigitalLink[];
}) {
    const handleDelete = (id: number) => {
        if (confirm("Apakah Anda yakin ingin menghapus tautan ini?")) {
            router.delete(`/digital-links/${id}`);
        }
    };

    return (
        <>
            <Head title="Kelola Pusat Digital" />

            <div className="min-h-screen bg-background px-5 py-8 text-foreground">
                <div className="mx-auto max-w-[1100px]">
                    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <Link
                                href="/dashboard"
                                className="mb-4 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-100"
                            >
                                <ArrowLeft size={17} />
                                Kembali ke Dasbor
                            </Link>

                            <h1 className="text-[28px] font-extrabold text-foreground">
                                Kelola Pusat Digital
                            </h1>

                            <p className="mt-1.5 text-muted-foreground">
                                Atur tautan layanan digital sekolah.
                            </p>
                        </div>

                        <Link
                            href="/digital-links/create"
                            className="rounded-lg bg-primary px-[18px] py-[11px] font-bold text-primary-foreground no-underline transition hover:opacity-90"
                        >
                            + Tambah Tautan
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-[14px] border border-border bg-card">
                        {digitalLinks.length > 0 ? (
                            <table className="w-full min-w-[750px] border-collapse">
                                <thead>
                                    <tr className="bg-muted">
                                        {[
                                            "No.",
                                            "Nama Layanan",
                                            "Kategori",
                                            "Urutan",
                                            "Status",
                                            "Aksi",
                                        ].map((heading) => (
                                            <th
                                                key={heading}
                                                className="p-[15px] text-left text-[13px] font-semibold text-muted-foreground"
                                            >
                                                {heading}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {digitalLinks.map((item, index) => (
                                        <tr
                                            key={item.id}
                                            className="border-t border-border transition hover:bg-muted/40"
                                        >
                                            <td className={cellClass}>
                                                {index + 1}
                                            </td>

                                            <td className={cellClass}>
                                                <div className="font-bold text-foreground">
                                                    {item.title}
                                                </div>

                                                <div className="mt-1 max-w-[250px] overflow-wrap-anywhere text-xs text-muted-foreground [overflow-wrap:anywhere]">
                                                    {item.url || "Belum ada URL"}
                                                </div>
                                            </td>

                                            <td className={cellClass}>
                                                {item.category}
                                            </td>

                                            <td className={cellClass}>
                                                {item.sort_order}
                                            </td>

                                            <td className={cellClass}>
                                                <span
                                                    className={`inline-block rounded-full px-2.5 py-[5px] text-xs font-bold ${
                                                        item.is_active
                                                            ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                                                            : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
                                                    }`}
                                                >
                                                    {item.is_active
                                                        ? "Aktif"
                                                        : "Nonaktif"}
                                                </span>
                                            </td>

                                            <td className={cellClass}>
                                                <div className="flex items-center gap-2">
                                                    <Link
                                                        href={`/digital-links/${item.id}/edit`}
                                                        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white no-underline transition hover:bg-blue-700"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(item.id)
                                                        }
                                                        className="rounded-lg bg-red-100 px-3 py-2 text-[13px] font-bold text-red-700 transition hover:bg-red-200 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900 cursor-pointer"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="px-5 py-[60px] text-center">
                                <div className="text-[40px]">🔗</div>

                                <h3 className="mt-3 font-extrabold text-foreground">
                                    Belum Ada Tautan
                                </h3>

                                <p className="mt-1.5 text-muted-foreground">
                                    Silakan tambahkan layanan Pusat Digital
                                    pertama.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

const cellClass =
    "p-[15px] text-[13px] text-muted-foreground align-middle";
