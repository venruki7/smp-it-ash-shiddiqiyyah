import { Head } from "@inertiajs/react";
import PublicNavbar from "@/components/public-navbar";

type NewsItem = {
    title: string;
    slug: string;
    category: string | null;
    excerpt: string | null;
    content: string;
    image: string | null;
    published_at: string | null;
};

export default function ShowNews({ news }: { news: NewsItem }) {
    const imageUrl = news.image
        ? news.image.startsWith("http")
            ? news.image
            : `/storage/${news.image}`
        : "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85";

    return (
        <>
            <Head title={news.title} />

            <main className="min-h-screen bg-[#F5F8FC]">
                <PublicNavbar />

                <article className="mx-auto max-w-4xl px-6 py-16">
                    {/* Kategori */}
                    <p className="text-sm font-extrabold uppercase tracking-widest text-[#D09C20]">
                        {news.category || "BERITA SEKOLAH"}
                    </p>

                    {/* Judul */}
                    <h1 className="mt-4 text-3xl font-black leading-tight text-[#173B68] md:text-5xl">
                        {news.title}
                    </h1>

                    {/* Tanggal Publikasi */}
                    {news.published_at && (
                        <p className="mt-5 text-sm text-[#8493A7]">
                            {new Date(news.published_at).toLocaleDateString(
                                "id-ID",
                                {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                }
                            )}
                        </p>
                    )}

                    {/* Gambar Berita */}
                    <div className="mt-8 overflow-hidden rounded-3xl">
                        <img
                            src={imageUrl}
                            alt={news.title}
                            className="h-auto max-h-[520px] w-full object-cover"
                        />
                    </div>

                    {/* Ringkasan */}
                    {news.excerpt && (
                        <p className="mt-10 text-lg font-medium leading-8 text-[#52677F]">
                            {news.excerpt}
                        </p>
                    )}

                    {/* Isi Berita */}
                    <div className="mt-8 whitespace-pre-line text-base leading-8 text-[#334155]">
                        {news.content}
                    </div>
                </article>
            </main>
        </>
    );
}
