import { Head, Link } from "@inertiajs/react";
import DOMPurify from "isomorphic-dompurify";

type DigitalLink = {
    id: number;
    title: string;
    description: string | null;
    category: string;
    url: string | null;
    slug: string;
    content: string | null;
    image: string | null;
};

export default function DigitalLinkShow({
    digitalLink,
}: {
    digitalLink: DigitalLink;
}) {
    return (
        <>
            <Head title={digitalLink.title} />

            <div
                style={{
                    minHeight: "100vh",
                    backgroundColor: "#F8FAFC",
                    color: "#173B68",
                }}
            >
                <header
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderBottom: "1px solid #E2E8F0",
                        padding: "18px 24px",
                    }}
                >
                    <div
                        style={{
                            maxWidth: "1100px",
                            margin: "0 auto",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "15px",
                            flexWrap: "wrap",
                        }}
                    >
                        <Link
                            href="/"
                            style={{
                                color: "#173B68",
                                fontWeight: 800,
                                fontSize: "18px",
                                textDecoration: "none",
                            }}
                        >
                            SMP IT Ash Shidiqiyyah
                        </Link>

                        <Link
                            href="/"
                            style={{
                                color: "#2466AA",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: 600,
                            }}
                        >
                            ← Kembali ke Beranda
                        </Link>
                    </div>
                </header>

                <main
                    style={{
                        maxWidth: "1100px",
                        margin: "0 auto",
                        padding: "55px 24px 80px",
                    }}
                >
                    <div style={{ marginBottom: "30px" }}>
                        <p
                            style={{
                                color: "#D09C20",
                                fontSize: "13px",
                                fontWeight: 800,
                                textTransform: "uppercase",
                                letterSpacing: "1px",
                                marginBottom: "12px",
                            }}
                        >
                            {digitalLink.category}
                        </p>

                        <h1
                            style={{
                                fontSize: "clamp(30px, 5vw, 44px)",
                                fontWeight: 800,
                                lineHeight: 1.2,
                                marginBottom: "15px",
                            }}
                        >
                            {digitalLink.title}
                        </h1>

                        {digitalLink.description && (
                            <p
                                style={{
                                    color: "#64748B",
                                    fontSize: "16px",
                                    lineHeight: 1.8,
                                    maxWidth: "750px",
                                }}
                            >
                                {digitalLink.description}
                            </p>
                        )}
                    </div>

                    {digitalLink.image && (
                        <img
                            src={`/storage/${digitalLink.image}`}
                            alt={digitalLink.title}
                            style={{
                                width: "100%",
                                maxHeight: "450px",
                                objectFit: "cover",
                                borderRadius: "18px",
                                marginBottom: "35px",
                            }}
                        />
                    )}

                    <article
                        className="digital-public-content"
                        dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(
                                digitalLink.content ?? "",
                            ),
                        }}
                    />

                    {digitalLink.url && (
                        <div style={{ marginTop: "30px" }}>
                            <a
                                href={digitalLink.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: "inline-block",
                                    padding: "13px 24px",
                                    backgroundColor: "#2466AA",
                                    color: "#FFFFFF",
                                    borderRadius: "9px",
                                    textDecoration: "none",
                                    fontWeight: 700,
                                    fontSize: "14px",
                                }}
                            >
                                Kunjungi Layanan →
                            </a>
                        </div>
                    )}
                </main>

                <footer
                    style={{
                        backgroundColor: "#173B68",
                        color: "#FFFFFF",
                        padding: "25px",
                        textAlign: "center",
                        fontSize: "13px",
                    }}
                >
                    © {new Date().getFullYear()} SMP IT Ash Shidiqiyyah
                </footer>
            </div>
        </>
    );
}
