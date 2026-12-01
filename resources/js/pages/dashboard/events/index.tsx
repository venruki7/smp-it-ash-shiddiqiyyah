
import { ArrowLeft } from "lucide-react";
import { Head, Link, router } from "@inertiajs/react";

type EventItem = {
    id: number;
    title: string;
    category: string | null;
    description: string | null;
    location: string | null;
    event_date: string;
    event_time: string | null;
    image: string | null;
    is_published: boolean;
};

const buttonStyle =
    "flex-1 rounded-lg px-3 py-2 text-center text-[13px] font-semibold transition";

export default function EventIndex({ events }: { events: EventItem[] }) {
    const handleDelete = (id: number) => {
        if (confirm("Apakah Anda yakin ingin menghapus agenda ini?")) {
            router.delete(`/events/${id}`);
        }
    };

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
            <Head title="Kelola Agenda" />

            <div className="min-h-screen bg-background px-6 py-7 text-foreground">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <Link
                                href="/dashboard"
                                className="mb-4 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-100"
                            >
                                <ArrowLeft size={17} />
                                Kembali ke Dasbor
                            </Link>

                            <h1 className="mt-4 text-2xl font-extrabold text-foreground">
                                Kelola Agenda Sekolah
                            </h1>

                            <p className="mt-2 text-sm text-muted-foreground">
                                Atur informasi kegiatan dan agenda sekolah.
                            </p>
                        </div>

                        <Link
                            href="/events/create"
                            className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
                        >
                            + Tambah Agenda
                        </Link>
                    </div>

                    {events.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {events.map((event) => (
                                <div
                                    key={event.id}
                                    className="overflow-hidden rounded-2xl border border-border bg-card"
                                >
                                    {event.image && (
                                        <img
                                            src={`/storage/${event.image}`}
                                            alt={event.title}
                                            className="h-[190px] w-full object-cover"
                                        />
                                    )}

                                    <div className="p-5">
                                        <span
                                            className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${
                                                event.is_published
                                                    ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                                                    : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                                            }`}
                                        >
                                            {event.is_published
                                                ? "Dipublikasikan"
                                                : "Draft"}
                                        </span>

                                        <h2 className="mt-3 text-lg font-bold text-card-foreground [overflow-wrap:anywhere]">
                                            {event.title}
                                        </h2>

                                        <p className="mt-2 text-[13px] text-muted-foreground">
                                            {formatDate(event.event_date)}
                                            {event.event_time &&
                                                ` • ${event.event_time.slice(0, 5)}`}
                                        </p>

                                        {event.location && (
                                            <p className="mt-1 text-[13px] text-muted-foreground">
                                                Lokasi: {event.location}
                                            </p>
                                        )}

                                        {event.category && (
                                            <p className="mt-1 text-[13px] text-muted-foreground">
                                                Kategori: {event.category}
                                            </p>
                                        )}

                                        <div className="mt-5 flex gap-2">
                                            <Link
                                                href={`/events/${event.id}/edit`}
                                                className={`${buttonStyle} border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900`}
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(event.id)
                                                }
                                                className={`${buttonStyle} border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-900 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900 cursor-pointer`}
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-border bg-card px-5 py-12 text-center">
                            <h2 className="text-lg font-bold text-card-foreground">
                                Belum Ada Agenda
                            </h2>

                            <p className="mt-2 text-sm text-muted-foreground">
                                Silakan tambahkan agenda kegiatan sekolah.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
