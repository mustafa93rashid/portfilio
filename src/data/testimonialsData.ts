export interface Testimonial {
    id: number;
    quote: string;
    name: string;
    role: string;
    avatar: string;
}

export const testimonialsData: Testimonial[] = [
    {
        id: 1,
        quote: "Their strategic approach to React architecture transformed our platform's performance. We saw a 40% increase in user engagement within the first month.",
        name: 'Sarah Jenkins',
        role: 'CTO at Streamline SaaS',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    },
    {
        id: 2,
        quote: "The bridge between high-end design and robust engineering is rare. They delivered a pixel-perfect interface that handles complex data beautifully.",
        name: 'Marcus Chen',
        role: 'Founder of NeoDesigns',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop',
    },
    {
        id: 3,
        quote: "Professional, communicative, and technically brilliant. They don't just write code; they build solutions that align with business objectives.",
        name: 'Elena Rodriguez',
        role: 'Product Manager at HealthSync',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop',
    },
];