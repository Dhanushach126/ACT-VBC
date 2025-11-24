import { NavLink, Alumni, Notification, Event, NewsItem } from './types';

export const NAV_LINKS: NavLink[] = [
    { name: 'HOME', href: '#' },
    { name: 'ABOUT US', href: '#about' },
    { name: 'ADMISSIONS', href: '#admissions' },
    { name: 'IQAC', href: '#iqac' },
    { name: 'LIBRARY', href: '#library' },
    { name: 'PUBLICATIONS', href: '#publications' },
    { name: 'COMMITTEES', href: '#committees' },
];

export const HERO_IMAGES = [
    "https://picsum.photos/seed/college1/1600/600",
    "https://picsum.photos/seed/college2/1600/600",
    "https://picsum.photos/seed/college3/1600/600",
];

export const ALUMNI_DATA: Alumni[] = [
    {
        id: 1,
        name: "Justice K.S. Hegde",
        designation: "Supreme Court Judge (Retd.)",
        imageUrl: "https://picsum.photos/seed/judge1/200/200",
        testimonial: "The foundation of my legal career was built within these walls. The faculty's dedication to jurisprudence is unmatched."
    },
    {
        id: 2,
        name: "Smt. Rohini Salian",
        designation: "Public Prosecutor",
        imageUrl: "https://picsum.photos/seed/lawyer2/200/200",
        testimonial: "Vaikunta Baliga College taught me not just the law, but the courage required to uphold it against all odds."
    },
    {
        id: 3,
        name: "Mr. Harish Salve",
        designation: "Senior Advocate",
        imageUrl: "https://picsum.photos/seed/lawyer3/200/200",
        testimonial: "An institution that values ethics as highly as academic excellence. Proud to be an alumnus."
    }
];

export const NOTIFICATIONS: Notification[] = [
    { id: 1, title: "Admission Open for 2024-25 Academic Year", date: "2024-05-15", link: "#" },
    { id: 2, title: "Exam Schedule for 5th Semester LLB", date: "2024-05-10", link: "#" },
    { id: 3, title: "Circular regarding Moot Court Competition", date: "2024-05-08", link: "#" },
    { id: 4, title: "Guest Lecture by Hon. Justice Santosh", date: "2024-05-01", link: "#" },
    { id: 5, title: "Library hours extended during exam week", date: "2024-04-28", link: "#" },
    { id: 6, title: "Results of Inter-Collegiate Debate", date: "2024-04-25", link: "#" },
    { id: 7, title: "Scholarship Applications Deadline", date: "2024-04-20", link: "#" },
    { id: 8, title: "Blood Donation Camp Registration", date: "2024-04-15", link: "#" },
];

export const UPCOMING_EVENTS: Event[] = [
    { id: 1, title: "National Moot Court Competition", date: "June 12, 2024", description: "Annual national level competition hosting 30+ colleges." },
    { id: 2, title: "Legal Aid Camp at Udupi", date: "June 18, 2024", description: "Providing free legal advice to the community." },
    { id: 3, title: "Freshers Day Celebration", date: "July 01, 2024", description: "Welcoming the new batch of aspiring lawyers." },
    { id: 4, title: "Constitutional Law Seminar", date: "July 15, 2024", description: "Keynote by eminent jurists." },
    { id: 5, title: "Alumni Meet 2024", date: "August 10, 2024", description: "Reconnecting with our distinguished past students." },
];

export const NEWS_ITEMS: NewsItem[] = [
    {
        id: 1,
        title: "Annual Sports Day 2024",
        date: "May 20, 2024",
        summary: "Students displayed true sportsmanship in various athletic events.",
        images: [
            "https://picsum.photos/seed/sports1/400/300",
            "https://picsum.photos/seed/sports2/400/300",
            "https://picsum.photos/seed/sports3/400/300"
        ]
    },
    {
        id: 2,
        title: "Convocation Ceremony",
        date: "May 05, 2024",
        summary: "Celebrating the graduation of the class of 2023 with grandeur.",
        images: [
            "https://picsum.photos/seed/grad1/400/300",
            "https://picsum.photos/seed/grad2/400/300",
        ]
    },
    {
        id: 3,
        title: "Environmental Law Workshop",
        date: "April 22, 2024",
        summary: "A hands-on workshop discussing the legal frameworks for conservation.",
        images: [
            "https://picsum.photos/seed/env1/400/300",
            "https://picsum.photos/seed/env2/400/300",
            "https://picsum.photos/seed/env3/400/300"
        ]
    }
];