export const techCategories = [
    {
        id: 'frontend',
        label: 'Frontend & UI',
        description: 'Creating interactive, high-performance interfaces with modern frameworks.',
        skills: [
            { name: 'React', level: 'Intermediate', icon: 'Atom', desc: 'Hooks, Context, State Machines, Virtual DOM optimization' },
            { name: 'Tailwind CSS', level: 'Intermediate', icon: 'Wind', desc: 'Utility-first styling, design systems, responsive layouts' },
            { name: 'JavaScript (ES6+)', level: 'Intermediate', icon: 'Code', desc: 'Async/Await, Closures, Event Loop, DOM APIs' },
            { name: 'Framer Motion', level: 'Intermediate', icon: 'Sparkles', desc: 'Fluid spring physics, layout animations, gestures' },
            { name: 'HTML5 / Semantic Web', level: 'Advanced', icon: 'Globe', desc: 'Accessible markup, SEO metadata, Web APIs' },
        ],
    },
    {
        id: 'backend',
        label: 'Backend & APIs',
        description: 'Architecting secure RESTful endpoints, auth services, and real-time streaming.',
        skills: [
            { name: 'Node.js', level: 'Intermediate', icon: 'Server', desc: 'Event-driven architecture, file streams, async pipelines' },
            { name: 'Express.js', level: 'Intermediate', icon: 'Terminal', desc: 'Middleware pipelines, routing, error handling, JWT auth' },
            { name: 'RESTful API Design', level: 'Intermediate', icon: 'Cpu', desc: 'Resource modeling, status standards, validation schemas' },
        ],
    },
    {
        id: 'databases',
        label: 'Databases & Storage',
        description: 'Designing normalized schemas, indexes, and scalable data retrieval.',
        skills: [
            { name: 'PostgreSQL', level: 'Begginer', icon: 'Database', desc: 'Relational schemas, foreign keys, primary keys, Drizzle ORM' },
            { name: 'MongoDB', level: 'Begginer', icon: 'Leaf', desc: 'Document schemas, Mongoose ODM' },
            { name: 'SQL & Query Optimization', level: 'Begginer', icon: 'Layers', desc: 'CRUD operations,  normalization' },
        ],
    },
    {
        id: 'tools',
        label: 'Tools & Workflow',
        description: 'Industry-standard developer tooling, version control, and environments.',
        skills: [
            { name: 'Git & GitHub', level: 'Intermediate', icon: 'GitBranch', desc: 'Core version control workflows, repository management, and code tracking via GitHub.' },
            { name: 'Vite', level: 'Intermediate', icon: 'Zap', desc: 'Project initialization, fast local dev server setup, and React environment configuration.' },
            { name: 'Postman', level: 'Intermediate', icon: 'Send', desc: 'API testing, automated endpoint collections, mocking' },
        ],
    },
]