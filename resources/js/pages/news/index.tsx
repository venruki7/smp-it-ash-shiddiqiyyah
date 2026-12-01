import { Head, Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import PublicNavbar from "@/components/public-navbar";

type NewsItem = {
    id: number;
    slug: string;
    title: string;
    category: string | null;
    excerpt: string | null;
    image: string | null;
    published_at: string | null;
};

export default function NewsIndex({ news }: { news: NewsItem[] }) {
    return (
        <>
            <Head title="Berita Sekolah" />

            <main className="min-h-screen bg-[#F5F8FC]">
                <PublicNavbar />

                <section className="mx-auto max-w-7xl px-6 py-16">
                    <p className="text-sm font-extrabold uppercase tracking-widest text-[#D09C20]">
                        Kabar Sekolah
                    </p>

                    <h1 className="mt-4 text-3xl font-black text-[#173B68] sm:text-5xl">
                        Berita dan Kegiatan Sekolah
                    </h1>

                    <p className="mt-5 max-w-2xl leading-8 text-[#6B7E96]">
                        Temukan informasi, kegiatan, dan berbagai cerita terbaru
                        dari SMP IT Ash Shidiqiyyah.
                    </p>

                    {news.length > 0 ? (
                        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {news.map((item) => (
                                <article
                                    key={item.id}
                                    className="overflow-hidden rounded-[22px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <img
                                        src={
                                            item.image
                                                ? item.image.startsWith("http")
                                                    ? item.image
                                                    : `/storage/${item.image}`
                                                : "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85"
                                        }
                                        alt={item.title}
                                        className="h-60 w-full object-cover"
                                    />

                                    <div className="p-6">
                                        <p className="text-xs font-extrabold tracking-widest text-[#D09C20]">
                                            {item.category || "BERITA SEKOLAH"}
                                        </p>

                                        <h2 className="mt-3 text-xl font-extrabold leading-snug text-[#173B68]">
                                            {item.title}
                                        </h2>

                                        {item.excerpt && (
                                            <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#6B7E96]">
                                                {item.excerpt}
                                            </p>
                                        )}

                                        {item.published_at && (
                                            <p className="mt-4 text-xs text-[#8493A7]">
                                                {new Date(
                                                    item.published_at,
                                                ).toLocaleDateString("id-ID", {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                })}
                                            </p>
                                        )}

                                        <Link
                                            href={`/berita/${item.slug}`}
                                            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#2466AA]"
                                        >
                                            Baca selengkapnya →
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-12 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
                            <h2 className="text-lg font-bold text-[#173B68]">
                                Belum Ada Berita
                            </h2>
                            <p className="mt-2 text-sm text-[#6B7E96]">
                                Berita sekolah akan ditampilkan di sini.
                            </p>
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}
