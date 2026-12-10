export type NewsItem = {
    id: number;
    slug: string;
    title: string;
    category: string | null;
    excerpt: string | null;
    image: string | null;
    published_at: string | null;
};

export type GalleryItem = {
    id: number;
    title: string;
    description: string | null;
    image: string;
    is_published: boolean;
};

export type ProgramItem = {
    id: number;
    title: string;
    description: string | null;
    image: string | null;
    slug: string;
    is_published: boolean;
};

export type EventItem = {
    id: number;
    title: string;
    slug: string;
    category: string | null;
    description: string | null;
    location: string | null;
    event_date: string;
    event_time: string | null;
    image: string | null;
    is_published: boolean;
};

export type SchoolProfile = {
    school_name: string;
    tagline: string | null;
    history: string | null;
    vision: string | null;
    mission: string | null;
    address: string | null;
    phone: string | null;
    email: string | null;
    logo: string | null;
    hero_image: string | null;
};

export type DigitalLinkItem = {
    id: number;
    title: string;
    description: string | null;
    category: string;
    url: string | null;
    slug: string;
    sort_order: number;
    is_active: boolean;
};
