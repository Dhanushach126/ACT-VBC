export interface NavLink {
    name: string;
    href: string;
}

export interface Alumni {
    id: number;
    name: string;
    designation: string;
    imageUrl: string;
    testimonial: string;
}

export interface Notification {
    id: number;
    title: string;
    date: string;
    link: string;
}

export interface Event {
    id: number;
    title: string;
    date: string;
    description: string;
}

export interface NewsItem {
    id: number;
    title: string;
    date: string;
    images: string[];
    summary: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    isError?: boolean;
}