import type { SchoolProfile } from "./types";

export default function Footer({ profile }: { profile: SchoolProfile | null }) {
    return (
<footer className="bg-white">
                            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-12 sm:flex-row sm:items-center lg:px-8">
                                <div>
                                    <p className="text-lg font-black text-[#173B68]">
                                        {profile?.school_name ??
                                            "SMP IT ASH SHIDIQIYYAH"}
                                    </p>
                                    <p className="mt-2 text-sm text-[#8493A7]">
                                        Belajar, bertumbuh, dan meraih masa depan.
                                    </p>
                                </div>

                                <div className="text-sm text-[#8493A7] sm:text-right">
                                    <p>
                                        © {new Date().getFullYear()} SMP IT Ash
                                        Shidiqiyyah.
                                    </p>
                                    <p className="mt-1">
                                        Seluruh hak cipta dilindungi.
                                    </p>
                                </div>
                            </div>
                        </footer>
    );
}
