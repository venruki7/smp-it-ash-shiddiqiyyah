import { Head, Link, router } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";

interface NewsItem {
    id: number;
    title: string;
    category: string | null;
    excerpt: string | null;
    is_published: boolean;
    published_at: string | null;
    created_at: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface NewsProps {
    news: {
        data: NewsItem[];
        links: PaginationLink[];
        current_page: number;
        last_page: number;
        total: number;
    };
}

export default function NewsIndex({ news }: NewsProps) {
    const deleteNews = (id: number) => {
        if (confirm("Apakah kamu yakin ingin menghapus berita ini?")) {
            router.delete(`/news/${id}`);
        }
    };

    return (
        <>
            <Head title="Kelola Berita" />

            <div className="min-h-screen bg-background p-6 text-foreground transition-colors sm:p-8">
                <div className="mx-auto max-w-7xl">
                    {/* Header */}
                    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <Link
                                href="/dashboard"
                                className="mb-4 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-100"
                            >
                                <ArrowLeft size={17} />
                                Kembali ke Dasbor
                            </Link>

                            <h1 className="text-2xl font-bold text-foreground">
                                Kelola Berita
                            </h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Kelola berita dan informasi sekolah.
                            </p>
                        </div>

                        <Link
                            href="/news/create"
                            className="rounded-lg bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            + Tambah Berita
                        </Link>
                    </div>

                    {/* Statistics */}
                    <div className="mb-6 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm">
                            <p className="text-sm text-muted-foreground">
                                Total Berita
                            </p>
                            <p className="mt-2 text-3xl font-bold text-foreground">
                                {news.total}
                            </p>
                        </div>

                        <div className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm">
                            <p className="text-sm text-muted-foreground">
                                Halaman Saat Ini
                            </p>
                            <p className="mt-2 text-3xl font-bold text-foreground">
                                {news.current_page} / {news.last_page}
                            </p>
                        </div>
                    </div>

                    {/* News Table */}
                    <div className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm">
                        <div className="border-b border-border px-6 py-5">
                            <h2 className="font-bold text-foreground">
                                Daftar Berita
                            </h2>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-muted text-muted-foreground">
                                    <tr>
                                        <th className="px-6 py-4">Judul</th>
                                        <th className="px-6 py-4">Kategori</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Tanggal</th>
                                        <th className="px-6 py-4 text-right">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {news.data.length > 0 ? (
                                        news.data.map((item) => (
                                            <tr
                                                key={item.id}
                                                className="transition-colors hover:bg-muted/50"
                                            >
                                                <td className="max-w-xs px-6 py-4">
                                                    <p className="font-semibold text-foreground">
                                                        {item.title}
                                                    </p>
                                                    <p className="mt-1 truncate text-xs text-muted-foreground">
                                                        {item.excerpt ||
                                                            "Tidak ada ringkasan"}
                                                    </p>
                                                </td>

                                                <td className="px-6 py-4 text-muted-foreground">
                                                    {item.category || "-"}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            item.is_published
                                                                ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                                                                : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"
                                                        }`}
                                                    >
                                                        {item.is_published
                                                            ? "Dipublikasikan"
                                                            : "Draft"}
                                                    </span>
                                                </td>

                                                <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">
                                                    {item.published_at
                                                        ? new Date(
                                                              item.published_at,
                                                          ).toLocaleDateString(
                                                              "id-ID",
                                                          )
                                                        : new Date(
                                                              item.created_at,
                                                          ).toLocaleDateString(
                                                              "id-ID",
                                                          )}
                                                </td>

                                                <td className="whitespace-nowrap px-6 py-4 text-right">
                                                    <Link
                                                        href={`/news/${item.id}/edit`}
                                                        className="mr-3 font-semibold text-blue-600 hover:text-blue-400"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        onClick={() =>
                                                            deleteNews(item.id)
                                                        }
                                                        className="font-semibold text-red-600 hover:text-red-400"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="px-6 py-12 text-center text-muted-foreground"
                                            >
                                                Belum ada berita. Silakan
                                                tambahkan berita pertama.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="flex flex-wrap justify-center gap-2 border-t border-border px-6 py-5">
                            {news.links.map((link, index) => (
                                <button
                                    key={index}
                                    disabled={!link.url}
                                    onClick={() =>
                                        link.url && router.visit(link.url)
                                    }
                                    className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                                        link.active
                                            ? "bg-blue-700 text-white"
                                            : "bg-muted text-foreground hover:bg-accent hover:text-accent-foreground"
                                    } disabled:cursor-not-allowed disabled:opacity-40`}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
