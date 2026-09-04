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