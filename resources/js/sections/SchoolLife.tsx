export default function SchoolLife() {
    return (
<section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
                                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                                    <div className="grid grid-cols-2 gap-4">
                                        <img
                                            src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=700&q=85"
                                            alt="Aktivitas siswa"
                                            className="h-52 w-full rounded-[22px] object-cover sm:h-64"
                                        />
                                        <img
                                            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=85"
                                            alt="Kegiatan bersama"
                                            className="mt-10 h-52 w-full rounded-[22px] object-cover sm:h-64"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#E0A923]">
                                            Kehidupan Sekolah
                                        </p>
                                        <h2 className="mt-4 text-3xl font-black leading-tight text-[#173B68] sm:text-5xl">
                                            Banyak hal seru untuk ditemukan dan
                                            dipelajari.
                                        </h2>
                                        <p className="mt-6 leading-8 text-[#6B7E96]">
                                            Sekolah bukan hanya tentang pelajaran. Ada
                                            pengalaman, persahabatan, kegiatan, dan
                                            kesempatan untuk mencoba hal-hal baru.
                                        </p>
                                        <a
                                            href="#galeri"
                                            className="mt-8 inline-flex rounded-full bg-[#173B68] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#2466AA]"
                                        >
                                            Lihat kegiatan sekolah →
                                        </a>
                                    </div>
                                </div>
                            </section>
    );
}
