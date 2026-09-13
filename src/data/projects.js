import { Building2, ShoppingCart } from "lucide-react";

export const projects = [
    {
        id: 'e-commerce',
        title: 'Modern E-Commerce Platform',
        category: 'Full Stack',
        tagline: 'Scalable Online Storefront & Order Management System',
        description:
            'A full-stack e-commerce web application featuring dynamic product cataloging, seamless shopping cart management, secure checkout integration.',
        longDescription:
            'Engineered to deliver a fast and reliable shopping experience. It features persistent cart state, interactive product filtering by category and price, dynamic stock management, and a robust admin dashboard for managing inventory and customer orders.And also customers can add there favourite items to wishlist. The backend handles secure JWT authentication, input-validated REST endpoints, and optimized database queries.',
        tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT Auth'],
        highlights: [
            'Persistent cart management and instant optimistic price updates',
            'Admin dashboard for real-time inventory and order processing',
            'Secure checkout flow with JWT user authentication and role management',
            'Advanced product search, category filtering, and sorting',
        ],
        demo: 'https://e-commerce-ten-wheat-40.vercel.app/',
        source: 'https://github.com/Anas-345/E-Commerce-client',
        icon: ShoppingCart,
        accent: 'from-rose-600/40 via-rose-500/30 to-amber-600/40',
        badgeColor: 'border-rose-400/40 text-rose-300 bg-rose-500/10',
    },
    {
        id: 'landing-site',
        title: 'Construction & Architecture Showcase',
        category: 'Frontend',
        tagline: 'High-Performance Modern Architectural & Construction Landing Page',
        description:
            'A sleek, responsive showcase landing page for commercial and residential construction services, featuring interactive project galleries, service breakdowns, and dynamic quote request forms.',
        longDescription:
            'Engineered with modern frontend design principles to project structural strength, trust, and professionalism. Built with responsive layouts, smooth scroll navigation, interactive project showcases with lightboxes, clear service offerings, and optimized client inquiry forms.',
        tech: ['React', 'Tailwind CSS', 'Vite', 'Lucide React', 'Framer Motion'],
        highlights: [
            'Responsive mobile-first layout optimized for low loading times and quick interaction',
            'Interactive project portfolio showcase with category filtering',
            'Integrated quote request form with client-side validation',
            'Accessible, high-contrast UI with smooth section scrolling',
        ],
        demo: 'https://construction-landing-site-e8gq.vercel.app/',
        source: 'https://github.com/Anas-345/Construction-Landing-Site',
        icon: Building2,
        accent: 'from-amber-600/40 via-rose-600/30 to-amber-500/40',
        badgeColor: 'border-amber-400/40 text-amber-300 bg-amber-500/10',
    },
]