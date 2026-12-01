import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import PublicNavbar from "@/components/public-navbar";

type GalleryItem = {
    id: number;
    title: string;
    description: string | null;
    image: string;
};

export default function GalleryIndex({
    galleries,
}: {
    galleries: GalleryItem[];
}) {
    const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(
        null,
    );

    return (
        <>
            <Head title="Galeri Sekolah" />

            <div className="min-h-screen bg-[#F8FAFC]">
                <PublicNavbar />

                <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                    <div className="text-center">
                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#E0A923]">
                            Dokumentasi Sekolah
                        </p>

                        <h1 className="mt-4 text-3xl font-black text-[#173B68] sm:text-5xl">
                            Galeri Kegiatan Sekolah
                        </h1>

                        <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#6B7E96]">
                            Berbagai momen, aktivitas, dan pengalaman menarik
                            dari keluarga besar SMP IT Ash Shiddiqiyyah.
                        </p>
                    </div>

                    {galleries.length > 0 ? (
                        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {galleries.map((item) => (
                                <div
                                    key={item.id}
                                    className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setSelectedImage(item)}
                                        className="block w-full cursor-zoom-in"
                                    >
                                        <img
                                            src={
                                                item.image.startsWith("http")
                                                    ? item.image
                                                    : `/storage/${item.image}`
                                            }
                                            alt={item.title}
                                            className="h-64 w-full object-cover transition duration-500 hover:scale-105"
                                        />
                                    </button>

                                    <div className="p-5">
                                        <h2 className="break-words text-lg font-bold text-[#173B68]">
                                            {item.title}
                                        </h2>

                                        {item.description && (
                                            <p className="mt-2 break-words text-sm leading-6 text-[#6B7E96]">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-14 rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center">
                            <h2 className="font-bold text-[#173B68]">
                                Belum Ada Dokumentasi
                            </h2>

                            <p className="mt-2 text-sm text-[#6B7E96]">
                                Foto kegiatan sekolah akan ditampilkan di sini.
                            </p>
                        </div>
                    )}
                </main>
            </div>
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        className="absolute right-5 top-5 text-3xl font-bold text-white"
                        aria-label="Tutup galeri"
                    >
                        &times;
                    </button>

                    <div
                        className="w-full max-w-4xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={
                                selectedImage.image.startsWith("http")
                                    ? selectedImage.image
                                    : `/storage/${selectedImage.image}`
                            }
                            alt={selectedImage.title}
                            className="max-h-[75vh] w-full rounded-xl object-contain"
                        />

                        <h3 className="mt-4 text-center text-xl font-bold text-white">
                            {selectedImage.title}
                        </h3>

                        {selectedImage.description && (
                            <p className="mt-2 text-center text-sm text-gray-300">
                                {selectedImage.description}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
