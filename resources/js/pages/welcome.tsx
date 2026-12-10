import { Head, usePage } from "@inertiajs/react";
import PublicNavbar from "@/components/public-navbar";
import Hero from "@/sections/Hero";
import Programs from "@/sections/Programs";
import Agenda from "@/sections/Agenda";
import SchoolLife from "@/sections/SchoolLife";
import News from "@/sections/News";
import Gallery from "@/sections/Gallery";
import CTA from "@/sections/CTA";
import Footer from "@/sections/Footer";
import type {
    NewsItem,
    GalleryItem,
    ProgramItem,
    EventItem,
    SchoolProfile,
    DigitalLinkItem,
} from "@/sections/types";

export default function Welcome() {
    const {
        news: publishedNews = [],
        galleries = [],
        programs = [],
        events = [],
        profile,
    } = usePage<{
        auth?: { user?: unknown };
        news?: NewsItem[];
        galleries?: GalleryItem[];
        programs?: ProgramItem[];
        events?: EventItem[];
        profile: SchoolProfile | null;
        digitalLinks?: DigitalLinkItem[];
    }>().props;

    return (
        <>
            <Head title="SMP IT Ash Shidiqiyyah" />

            <div className="min-h-screen bg-white font-sans text-[#18385F]">
                <div className="bg-[#173B68] px-5 py-2 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
                    Selamat datang di{" "}
                    {profile?.school_name ?? "SMP IT Ash Shidiqiyyah"}
                </div>

                <PublicNavbar />

                <main>
                    <Hero profile={profile} />
                    <Programs programs={programs} />
                    <Agenda events={events} />
                    <SchoolLife />
                    <News publishedNews={publishedNews} />
                    <Gallery galleries={galleries} />
                    <CTA profile={profile} />
                </main>

                <Footer profile={profile} />
            </div>
        </>
    );
}
