export const profile = {
  name: 'Anas Munir',
  initials: 'AM',
  title: 'Full-Stack Developer & CS Student',
  roles: [
    'Full-Stack Developer',
    'React & Next.js Architect',
    'Node.js & Express Specialist',
    'CS Student @ 3rd Semester',
    'Clean Architecture Enthusiast',
  ],
  status: '3rd Semester · Computer Science Major',
  availability: 'Available for Summer Internships & Freelance Work',
  location: 'Pakistan · Open to Remote Worldwide',
  tagline:
    'Engineering high-performance web systems end-to-end — fusing modern React interfaces with robust Node.js microservices and resilient SQL/NoSQL architectures.',
  bio: "I'm a 3rd-semester Computer Science undergraduate passionate about building scalable, production-grade web systems. I bridge the gap between aesthetic, ultra-fluid interfaces and solid algorithmic backends with real-time architectures.",
  work: 'Crafting end-to-end full-stack architectures using React, Next.js, and Tailwind on the client, coupled with Node.js, Express, PostgreSQL, and MongoDB on the server. I focus on performance, type safety, API design, and intuitive UX.',
  passion:
    "Beyond writing code, I actively explore system design, distributed systems, open-source tooling, and algorithmic problem solving. I thrive on solving complex engineering puzzles that turn into elegant products.",
  email: 'anas.munir@example.com',
  phone: '+92 300 0000000',
  github: 'https://github.com/anasmunir',
  linkedin: 'https://www.linkedin.com/in/anasmunir',
  twitter: 'https://x.com/anasmunir',
}

export const socials = [
  { name: 'GitHub', handle: '@anasmunir', href: 'https://github.com/anasmunir', icon: 'Github' },
  {
    name: 'LinkedIn',
    handle: 'in/anasmunir',
    href: 'https://www.linkedin.com/in/anasmunir',
    icon: 'Linkedin',
  },
  { name: 'X (Twitter)', handle: '@anasmunir', href: 'https://x.com/anasmunir', icon: 'X' },
  { name: 'Email', handle: 'anas.munir@example.com', href: 'mailto:anas.munir@example.com', icon: 'Mail' },
]

export const stats = [
  { value: '3rd', label: 'Semester CS Major', sub: 'Strong CS Core' },
  { value: '15+', label: 'Tech Stack Skills', sub: 'Full-Stack Ecosystem' },
  { value: '10+', label: 'Projects Engineered', sub: 'End-to-End Apps' },
  { value: '99.9%', label: 'Uptime Mindset', sub: 'Reliable Codebases' },
]

export const aboutBento = [
  {
    id: 'bio',
    title: 'Who I Am & Academic Drive',
    desc: "Currently in my 3rd semester studying Computer Science. I combine theoretical foundations — Data Structures, Object-Oriented Design, Database Management — with hands-on full-stack development.",
    badge: 'Academics & Passion',
    colSpan: 'md:col-span-2',
    gradient: 'from-cyan-500/10 via-blue-500/5 to-transparent',
    borderGlow: 'hover:border-cyan-400/40',
  },
  {
    id: 'learning',
    title: 'Currently Exploring',
    desc: 'Deep diving into System Design, Redis caching layers, Docker containerization, and advanced Framer Motion choreography.',
    badge: 'Continuous Growth',
    colSpan: 'md:col-span-1',
    gradient: 'from-purple-500/10 via-indigo-500/5 to-transparent',
    borderGlow: 'hover:border-indigo-400/40',
  },
  {
    id: 'craft',
    title: 'My Engineering Philosophy',
    desc: 'Clean code is non-negotiable. I prioritize modular architectures, meaningful test coverage, intuitive developer experience, and delightful micro-interactions.',
    badge: 'Quality Standard',
    colSpan: 'md:col-span-1',
    gradient: 'from-emerald-500/10 via-teal-500/5 to-transparent',
    borderGlow: 'hover:border-emerald-400/40',
  },
  {
    id: 'stack-highlight',
    title: 'Full-Stack Delivery',
    desc: 'From architectural schema planning in PostgreSQL to reactive state machines in React, delivering secure and performant user experiences.',
    badge: 'Execution',
    colSpan: 'md:col-span-2',
    gradient: 'from-sky-500/10 via-blue-600/5 to-transparent',
    borderGlow: 'hover:border-sky-400/40',
  },
]

export const techCategories = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    description: 'Creating interactive, high-performance interfaces with modern frameworks.',
    skills: [
      { name: 'React', level: 'Advanced', icon: 'Atom', desc: 'Hooks, Context, State Machines, Virtual DOM optimization' },
      { name: 'Tailwind CSS', level: 'Advanced', icon: 'Wind', desc: 'Utility-first styling, design systems, responsive layouts' },
      { name: 'JavaScript (ES6+)', level: 'Advanced', icon: 'Code', desc: 'Async/Await, Closures, Event Loop, DOM APIs' },
      { name: 'Framer Motion', level: 'Intermediate', icon: 'Sparkles', desc: 'Fluid spring physics, layout animations, gestures' },
      { name: 'HTML5 / Semantic Web', level: 'Advanced', icon: 'Globe', desc: 'Accessible markup, SEO metadata, Web APIs' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    description: 'Architecting secure RESTful endpoints, auth services, and real-time streaming.',
    skills: [
      { name: 'Node.js', level: 'Advanced', icon: 'Server', desc: 'Event-driven architecture, file streams, async pipelines' },
      { name: 'Express.js', level: 'Advanced', icon: 'Terminal', desc: 'Middleware pipelines, routing, error handling, JWT auth' },
      { name: 'RESTful API Design', level: 'Advanced', icon: 'Cpu', desc: 'Resource modeling, status standards, validation schemas' },
      { name: 'WebSocket / Socket.io', level: 'Intermediate', icon: 'Radio', desc: 'Bi-directional real-time communication & rooms' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Storage',
    description: 'Designing normalized schemas, indexes, and scalable data retrieval.',
    skills: [
      { name: 'PostgreSQL', level: 'Intermediate', icon: 'Database', desc: 'Relational schemas, foreign keys, complex joins & indexing' },
      { name: 'MongoDB', level: 'Intermediate', icon: 'Leaf', desc: 'Document schemas, aggregation pipelines, Mongoose ODM' },
      { name: 'SQL & Query Optimization', level: 'Intermediate', icon: 'Layers', desc: 'CRUD operations, transactions, normalization' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Workflow',
    description: 'Industry-standard developer tooling, version control, and environments.',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced', icon: 'GitBranch', desc: 'Branching strategies, PR workflows, merge conflict resolution' },
      { name: 'Vite & Webpack', level: 'Advanced', icon: 'Zap', desc: 'Fast HMR, asset bundling, build optimization' },
      { name: 'Postman', level: 'Advanced', icon: 'Send', desc: 'API testing, automated endpoint collections, mocking' },
      { name: 'Linux & Bash', level: 'Intermediate', icon: 'TerminalSquare', desc: 'CLI automation, shell scripts, environment config' },
    ],
  },
]

export const experienceRoadmap = [
  {
    period: '2025 — Present',
    role: 'Full-Stack Developer & Independent Builder',
    organization: 'Self-Directed & Open Source',
    type: 'Projects',
    location: 'Remote',
    description:
      'Engineered full-stack applications with real-time messaging, secure user authentication, complex state persistence, and responsive UI choreography.',
    highlights: [
      'Developed TaskFlow, a real-time collaborative workspace with drag-and-drop mechanics.',
      'Constructed ChatSphere utilizing WebSockets for multi-user instant messaging.',
      'Implemented robust auth security flows using JWT, bcrypt, and HTTP-only cookies.',
    ],
    tags: ['React', 'Node.js', 'PostgreSQL', 'MongoDB', 'WebSockets'],
  },
  {
    period: '2024 — Present',
    role: 'BS in Computer Science (3rd Semester)',
    organization: 'University Studies',
    type: 'Education',
    location: 'Campus',
    description:
      'Mastering the core principles of computation, algorithm design, memory management, object-oriented systems, and database management.',
    highlights: [
      'Key Coursework: Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Systems.',
      'Hands-on lab assignments in C++, Java, and SQL for performance analysis and algorithmic problem solving.',
      'Collaborated in academic hackathons and peer coding circles.',
    ],
    tags: ['Algorithms', 'Data Structures', 'OOP', 'SQL', 'Computer Systems'],
  },
  {
    period: '2023 — 2024',
    role: 'Frontend Engineering & Web Foundations',
    organization: 'Self-Taught Milestone',
    type: 'Milestone',
    location: 'Self-Paced',
    description:
      'Mastered vanilla JavaScript fundamentals, DOM manipulation, asynchronous programming, modern CSS systems, and React component architecture.',
    highlights: [
      'Built 15+ responsive interactive components and micro-apps.',
      'Adopted Tailwind CSS for streamlined, maintainable design systems.',
      'Integrated RESTful APIs and asynchronous data fetching patterns.',
    ],
    tags: ['JavaScript', 'HTML5/CSS3', 'React Basics', 'Git Workflow'],
  },
]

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
