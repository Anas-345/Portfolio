export const projects = [
    {
        id: 'taskflow',
        title: 'TaskFlow',
        category: 'Full Stack',
        tagline: 'Real-Time Collaborative Project & Task Workspace',
        description:
            'A full-stack collaborative task management platform featuring dynamic drag-and-drop Kanban boards, team workspace permissions, and live status synchronization.',
        longDescription:
            'TaskFlow was engineered to solve team alignment hurdles with real-time updates. It incorporates custom Kanban columns, task assignment chips, priority tags, and deadline trackers. The backend is designed with modular Express controllers, secure JWT session management, and robust MongoDB collections.',
        tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT Auth'],
        highlights: [
            'Drag-and-drop task reordering with optimistic UI updates',
            'Role-based access control (Admin, Member, Viewer)',
            'REST API with input validation and rate-limiting',
            'Real-time filter and search across thousands of tasks',
        ],
        demo: 'https://github.com/anasmunir',
        source: 'https://github.com/anasmunir',
        icon: 'CheckSquare',
        accent: 'from-cyan-500/40 via-sky-500/30 to-blue-600/40',
        badgeColor: 'border-cyan-400/40 text-cyan-300 bg-cyan-500/10',
        featured: true,
    },
    {
        id: 'chatsphere',
        title: 'ChatSphere',
        category: 'Full Stack',
        tagline: 'Instant Messaging Platform with WebSockets',
        description:
            'A low-latency messaging application offering direct messaging, group chat rooms, real-time typing indicators, and persistent chat history backed by PostgreSQL.',
        longDescription:
            'Built around real-time WebSocket communication, ChatSphere delivers instantaneous message delivery and broadcast channels. Features message persistence, avatar customizations, unread indicators, and responsive mobile-first chat layouts.',
        tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Socket.io', 'Tailwind CSS'],
        highlights: [
            'Sub-50ms message latency using Socket.io channels',
            'Normalized relational PostgreSQL schema for users and messages',
            'Live user presence (Online, Away, Offline status)',
            'Rich text message formatting and emoji reactions',
        ],
        demo: 'https://github.com/anasmunir',
        source: 'https://github.com/anasmunir',
        icon: 'MessageSquare',
        accent: 'from-emerald-500/40 via-teal-500/30 to-cyan-600/40',
        badgeColor: 'border-emerald-400/40 text-emerald-300 bg-emerald-500/10',
        featured: true,
    },
    {
        id: 'shophub',
        title: 'ShopHub',
        category: 'Full Stack',
        tagline: 'High-Performance E-Commerce Platform',
        description:
            'A full-featured online storefront with dynamic catalog filtering, instant search, cart state management, and seamless order checkout flows.',
        longDescription:
            'ShopHub provides an intuitive online shopping experience with faceted filtering, multi-category browsing, synchronized cart state via LocalStorage and backend sync, and a simulated checkout pipeline backed by PostgreSQL.',
        tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL'],
        highlights: [
            'Faceted multi-parameter search (price, rating, category)',
            'Optimistic cart updates with persistent state',
            'Clean relational SQL queries with indexing for speed',
            'Responsive checkout form with real-time field validation',
        ],
        demo: 'https://github.com/anasmunir',
        source: 'https://github.com/anasmunir',
        icon: 'ShoppingBag',
        accent: 'from-amber-500/40 via-orange-500/30 to-rose-500/40',
        badgeColor: 'border-amber-400/40 text-amber-300 bg-amber-500/10',
        featured: true,
    },
    {
        id: 'devfolio',
        title: 'DevPulse Terminal & API Explorer',
        category: 'Backend & APIs',
        tagline: 'Interactive Developer Tooling & API Sandbox',
        description:
            'A lightweight browser-based mock API debugger and JSON inspector built for developers to test REST endpoints with header formatting and response benchmarking.',
        longDescription:
            'Designed to assist backend development workflows by providing a fast, lightweight sandbox to inspect HTTP request/response payloads, latency metrics, and JWT headers without heavy desktop apps.',
        tech: ['React', 'JavaScript', 'Tailwind CSS', 'Web APIs'],
        highlights: [
            'Interactive JSON visualizer with collapsible syntax nodes',
            'Response time benchmarking and header inspection',
            'Exportable curl commands and collection sharing',
        ],
        demo: 'https://github.com/anasmunir',
        source: 'https://github.com/anasmunir',
        icon: 'Terminal',
        accent: 'from-purple-500/40 via-indigo-500/30 to-blue-600/40',
        badgeColor: 'border-purple-400/40 text-purple-300 bg-purple-500/10',
        featured: false,
    },
]