import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import PublicNavbar from "@/components/public-navbar";

type EventItem = {
    id: number;
    title: string;
    category: string | null;
    description: string | null;
    location: string | null;
    event_date: string;
    event_time: string | null;
    image: string | null;
    slug: string;
};

export default function EventIndex({ events }: { events: EventItem[] }) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("Semua");
    const [status, setStatus] = useState("Semua");
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 6;

    const getEventStatus = (date: string) => {
        const today = new Date();

        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0"),
        ].join("-");

        const eventDate = date.slice(0, 10);

        if (eventDate < todayString) {
            return {
                label: "Selesai",
                background: "#F1F5F9",
                color: "#64748B",
            };
        }

        if (eventDate === todayString) {
            return {
                label: "Berlangsung Hari Ini",
                background: "#DCFCE7",
                color: "#15803D",
            };
        }

        return {
            label: "Akan Datang",
            background: "#EAF2FF",
            color: "#2563EB",
        };
    };

    const categories = [
        "Semua",
        ...new Set(
            events
                .map((event) => event.category)
                .filter((item): item is string => Boolean(item)),
        ),
    ];

    // Filter agenda berdasarkan pencarian dan kategori
    const filteredEvents = events.filter((event) => {
        const matchesSearch = event.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "Semua" || event.category === category;

        const eventStatus = getEventStatus(event.event_date).label;

        const matchesStatus = status === "Semua" || eventStatus === status;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    // Menghitung jumlah halaman
    const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);

    // Mengambil agenda sesuai halaman aktif
    const paginatedEvents = filteredEvents.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage,
    );

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC",
        });
    };

    return (
        <>
            <Head title="Agenda Sekolah" />

            <div
                style={{
                    minHeight: "100vh",
                    backgroundColor: "#F5F8FC",
                    color: "#173B68",
                }}
            >
                <PublicNavbar />

                <main
                    style={{
                        maxWidth: "1200px",
                        margin: "0 auto",
                        padding: "60px 24px",
                    }}
                >
                    <div style={{ marginBottom: "40px" }}>
                        <p
                            style={{
                                color: "#2563EB",
                                fontSize: "13px",
                                fontWeight: "800",
                                letterSpacing: "2px",
                                textTransform: "uppercase",
                            }}
                        >
                            Kalender Sekolah
                        </p>

                        <h1
                            style={{
                                fontSize: "34px",
                                fontWeight: "800",
                                marginTop: "10px",
                            }}
                        >
                            Agenda dan Kegiatan Sekolah
                        </h1>

                        <p
                            style={{
                                color: "#6B7E96",
                                marginTop: "12px",
                                lineHeight: "1.7",
                            }}
                        >
                            Temukan informasi kegiatan dan aktivitas mendatang
                            SMP IT Ash Shidiqiyyah.
                        </p>

                        {/* Pencarian dan Filter */}
                        <div
                            style={{
                                display: "flex",
                                gap: "12px",
                                flexWrap: "wrap",
                                marginTop: "28px",
                                marginBottom: "32px",
                            }}
                        >
                            <input
                                type="text"
                                placeholder="Cari agenda sekolah..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setCurrentPage(1);
                                }}
                                style={{
                                    flex: "1",
                                    minWidth: "220px",
                                    padding: "14px 18px",
                                    border: "1px solid #D8E1EC",
                                    borderRadius: "12px",
                                    backgroundColor: "#FFFFFF",
                                    color: "#173B68",
                                    outline: "none",
                                }}
                            />

                            <select
                                value={category}
                                onChange={(e) => {
                                    setCategory(e.target.value);
                                    setCurrentPage(1);
                                }}
                                style={{
                                    minWidth: "180px",
                                    padding: "14px 18px",
                                    border: "1px solid #D8E1EC",
                                    borderRadius: "12px",
                                    backgroundColor: "#FFFFFF",
                                    color: "#173B68",
                                    cursor: "pointer",
                                }}
                            >
                                {categories.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    setCurrentPage(1);
                                }}
                                style={{
                                    minWidth: "180px",
                                    padding: "14px 18px",
                                    border: "1px solid #D8E1EC",
                                    borderRadius: "12px",
                                    backgroundColor: "#FFFFFF",
                                    color: "#173B68",
                                    cursor: "pointer",
                                }}
                            >
                                <option value="Semua">Semua Status</option>
                                <option value="Akan Datang">Akan Datang</option>
                                <option value="Berlangsung Hari Ini">
                                    Berlangsung Hari Ini
                                </option>
                                <option value="Selesai">Selesai</option>
                            </select>
                        </div>
                    </div>

                    {/* Daftar Agenda */}
                    {filteredEvents.length > 0 ? (
                        <>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns:
                                        "repeat(auto-fit, minmax(280px, 1fr))",
                                    gap: "24px",
                                }}
                            >
                                {paginatedEvents.map((event) => (
                                    <Link
                                        key={event.id}
                                        href={`/agenda/${event.slug}`}
                                        style={{
                                            backgroundColor: "#FFFFFF",
                                            borderRadius: "18px",
                                            overflow: "hidden",
                                            border: "1px solid #E5EAF1",
                                            textDecoration: "none",
                                            color: "#173B68",
                                            display: "block",
                                            transition: "transform 0.2s ease",
                                        }}
                                    >
                                        {event.image ? (
                                            <img
                                                src={`/storage/${event.image}`}
                                                alt={event.title}
                                                style={{
                                                    width: "100%",
                                                    height: "210px",
                                                    objectFit: "cover",
                                                }}
                                            />
                                        ) : (
                                            <div
                                                style={{
                                                    height: "210px",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    backgroundColor: "#EAF2FF",
                                                    fontSize: "48px",
                                                }}
                                            >
                                                📅
                                            </div>
                                        )}

                                        <div style={{ padding: "24px" }}>
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent:
                                                        "space-between",
                                                    gap: "8px",
                                                    flexWrap: "wrap",
                                                    marginBottom: "16px",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        backgroundColor:
                                                            getEventStatus(
                                                                event.event_date,
                                                            ).background,
                                                        color: getEventStatus(
                                                            event.event_date,
                                                        ).color,
                                                        padding: "6px 12px",
                                                        borderRadius: "20px",
                                                        fontSize: "12px",
                                                        fontWeight: "700",
                                                    }}
                                                >
                                                    {
                                                        getEventStatus(
                                                            event.event_date,
                                                        ).label
                                                    }
                                                </span>

                                                {event.category && (
                                                    <span
                                                        style={{
                                                            backgroundColor:
                                                                "#EAF2FF",
                                                            color: "#2563EB",
                                                            padding: "6px 12px",
                                                            borderRadius:
                                                                "20px",
                                                            fontSize: "12px",
                                                            fontWeight: "700",
                                                        }}
                                                    >
                                                        {event.category}
                                                    </span>
                                                )}
                                            </div>

                                            <h2
                                                style={{
                                                    fontSize: "20px",
                                                    fontWeight: "800",
                                                    marginTop: "16px",
                                                    overflowWrap: "anywhere",
                                                }}
                                            >
                                                {event.title}
                                            </h2>

                                            <p
                                                style={{
                                                    color: "#6B7E96",
                                                    fontSize: "14px",
                                                    lineHeight: "1.7",
                                                    marginTop: "10px",
                                                }}
                                            >
                                                {event.description ||
                                                    "Informasi kegiatan sekolah."}
                                            </p>

                                            <div
                                                style={{
                                                    borderTop:
                                                        "1px solid #E5EAF1",
                                                    marginTop: "18px",
                                                    paddingTop: "16px",
                                                    display: "grid",
                                                    gap: "10px",
                                                    color: "#52647A",
                                                    fontSize: "13px",
                                                }}
                                            >
                                                <p>
                                                    📅{" "}
                                                    {formatDate(
                                                        event.event_date,
                                                    )}
                                                </p>

                                                {event.event_time && (
                                                    <p>
                                                        🕒{" "}
                                                        {event.event_time.slice(
                                                            0,
                                                            5,
                                                        )}{" "}
                                                        WIB
                                                    </p>
                                                )}

                                                {event.location && (
                                                    <p>📍 {event.location}</p>
                                                )}
                                            </div>

                                            <p
                                                style={{
                                                    marginTop: "20px",
                                                    color: "#2563EB",
                                                    fontWeight: "700",
                                                    fontSize: "14px",
                                                }}
                                            >
                                                Lihat Detail Agenda →
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        gap: "12px",
                                        marginTop: "40px",
                                        flexWrap: "wrap",
                                    }}
                                >
                                    <button
                                        onClick={() =>
                                            setCurrentPage((page) => page - 1)
                                        }
                                        disabled={currentPage === 1}
                                        style={{
                                            padding: "10px 18px",
                                            borderRadius: "10px",
                                            border: "1px solid #D8E1EC",
                                            backgroundColor: "#FFFFFF",
                                            color: "#173B68",
                                            cursor:
                                                currentPage === 1
                                                    ? "not-allowed"
                                                    : "pointer",
                                            opacity:
                                                currentPage === 1 ? 0.5 : 1,
                                        }}
                                    >
                                        Sebelumnya
                                    </button>

                                    <span
                                        style={{
                                            fontWeight: "700",
                                            fontSize: "14px",
                                        }}
                                    >
                                        {currentPage} / {totalPages}
                                    </span>

                                    <button
                                        onClick={() =>
                                            setCurrentPage((page) => page + 1)
                                        }
                                        disabled={currentPage === totalPages}
                                        style={{
                                            padding: "10px 18px",
                                            borderRadius: "10px",
                                            border: "1px solid #D8E1EC",
                                            backgroundColor: "#FFFFFF",
                                            color: "#173B68",
                                            cursor:
                                                currentPage === totalPages
                                                    ? "not-allowed"
                                                    : "pointer",
                                            opacity:
                                                currentPage === totalPages
                                                    ? 0.5
                                                    : 1,
                                        }}
                                    >
                                        Berikutnya
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div
                            style={{
                                backgroundColor: "#FFFFFF",
                                borderRadius: "18px",
                                padding: "60px 20px",
                                textAlign: "center",
                            }}
                        >
                            <h2
                                style={{
                                    fontSize: "20px",
                                    fontWeight: "700",
                                }}
                            >
                                {search || category !== "Semua" || status !== "Semua"
                                    ? "Agenda Tidak Ditemukan"
                                    : "Belum Ada Agenda Mendatang"}
                            </h2>

                            <p
                                style={{
                                    color: "#6B7E96",
                                    marginTop: "10px",
                                }}
                            >
                                {search || category !== "Semua"
                                    ? "Coba gunakan kata kunci atau kategori lainnya."
                                    : "Silakan kunjungi kembali halaman ini untuk melihat kegiatan sekolah berikutnya."}
                            </p>
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}
