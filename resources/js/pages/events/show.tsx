import { Head, Link } from "@inertiajs/react";
import PublicNavbar from "@/components/public-navbar";

type EventItem = {
    id: number;
    title: string;
    slug: string;
    category: string | null;
    description: string | null;
    location: string | null;
    event_date: string;
    event_time: string | null;
    image: string | null;
};

export default function EventShow({ event }: { event: EventItem }) {
    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC",
        });
    };

    return (
        <>
            <Head title={event.title} />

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
                        maxWidth: "900px",
                        margin: "0 auto",
                        padding: "50px 24px",
                    }}
                >
                    <article
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "20px",
                            overflow: "hidden",
                            border: "1px solid #E5EAF1",
                        }}
                    >
                        {event.image && (
                            <img
                                src={`/storage/${event.image}`}
                                alt={event.title}
                                style={{
                                    width: "100%",
                                    maxHeight: "450px",
                                    objectFit: "cover",
                                }}
                            />
                        )}

                        <div style={{ padding: "32px" }}>
                            {event.category && (
                                <span
                                    style={{
                                        display: "inline-block",
                                        backgroundColor: "#EAF2FF",
                                        color: "#2563EB",
                                        padding: "7px 14px",
                                        borderRadius: "20px",
                                        fontSize: "12px",
                                        fontWeight: "700",
                                    }}
                                >
                                    {event.category}
                                </span>
                            )}

                            <h1
                                style={{
                                    fontSize: "32px",
                                    fontWeight: "800",
                                    marginTop: "18px",
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {event.title}
                            </h1>

                            <div
                                style={{
                                    marginTop: "22px",
                                    padding: "20px",
                                    backgroundColor: "#F5F8FC",
                                    borderRadius: "12px",
                                    display: "grid",
                                    gap: "12px",
                                    color: "#52647A",
                                    fontSize: "14px",
                                }}
                            >
                                <p>📅 {formatDate(event.event_date)}</p>

                                {event.event_time && (
                                    <p>
                                        🕒 {event.event_time.slice(0, 5)} WIB
                                    </p>
                                )}

                                {event.location && (
                                    <p>📍 {event.location}</p>
                                )}
                            </div>

                            <div style={{ marginTop: "32px" }}>
                                <h2
                                    style={{
                                        fontSize: "20px",
                                        fontWeight: "800",
                                        marginBottom: "14px",
                                    }}
                                >
                                    Tentang Kegiatan
                                </h2>

                                <p
                                    style={{
                                        color: "#52647A",
                                        lineHeight: "1.9",
                                        whiteSpace: "pre-line",
                                        overflowWrap: "anywhere",
                                    }}
                                >
                                    {event.description ||
                                        "Informasi kegiatan sekolah belum tersedia."}
                                </p>
                            </div>

                            <div
                                style={{
                                    marginTop: "35px",
                                    paddingTop: "24px",
                                    borderTop: "1px solid #E5EAF1",
                                }}
                            >
                                <Link
                                    href="/agenda"
                                    style={{
                                        display: "inline-block",
                                        backgroundColor: "#2563EB",
                                        color: "#FFFFFF",
                                        padding: "12px 20px",
                                        borderRadius: "10px",
                                        textDecoration: "none",
                                        fontWeight: "700",
                                        fontSize: "14px",
                                    }}
                                >
                                    Lihat Agenda Lainnya
                                </Link>
                            </div>
                        </div>
                    </article>
                </main>
            </div>
        </>
    );
}
