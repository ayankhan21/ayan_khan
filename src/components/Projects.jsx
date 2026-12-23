import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: 'Concurrent Event Streaming Platform (mini-Kafka)',
        tagline: 'A Kafka-inspired distributed event streaming system.',
        tags: ['Java', 'gRPC', 'React', 'Server-Sent Events', 'Docker'],
        why: 'A ground-up implementation of an event streaming system modeled after Apache Kafka, built to deeply understand partition-based message routing, consumer group coordination, and high-throughput concurrency under real load.',
        decisions: [
            'Sustained 10M events/min at under 2 ms p50 publish latency, peaking at 800K+ events/s, using segmented append-only logs, group commit, dedicated I/O thread pools, and gRPC streaming.',
            'Engineered crash-safe storage with CRC-checked recovery and fsync controls; every acknowledged event survived repeated kill -9 tests of the broker.',
            'Built consumer groups with broker-coordinated rebalancing, fenced offset commits, and partition-parallel fetch pipelines, with consumer failover losing zero records.',
            'Designed a real-time React + Server-Sent Events dashboard and containerized all services with Docker Compose for one-command reproducible demos.'
        ],
        links: []
    },
    {
        title: 'Convention Centre Listing App',
        tagline: 'A government platform for Bangalore residents to find and book community convention centres.',
        tags: ['React', 'Cloudflare Workers', 'Postgres', 'Cloudflare R2'],
        why: 'Built for a government body so residents of Bangalore can check availability at community convention centres and request bookings, while management gets one place to run it all.',
        decisions: [
            'Let residents check convention centre availability and request a booking.',
            'Build a full CRM for management to approve, edit and handle bookings, and manage listings.',
            'Decide the infrastructure based on the location of the actual users.',
            'Keep security the top priority throughout, since it handles public resident data and a government-run booking workflow.'
        ],
        links: []
    },
    {
        title: 'ClipBridge',
        tagline: 'Copy on my iPhone, paste on my Windows machine, all over the local network.',
        tags: ['TypeScript', 'Node.js', 'Fastify', 'HTTP/TCP', 'iOS Shortcuts', 'Windows'],
        why: 'I wanted to move whatever I copied on my iPhone to my Windows machine without routing it through cloud services or third-party storage.',
        decisions: [
            'Trigger an iOS Shortcut with Back Tap, which detects the clipboard content and sends it over the LAN to a Fastify server running on Windows.',
            'Write text and images straight to the Windows clipboard, and save PDFs and other files locally.',
            'Use HTTP over TCP for reliable transfer, and handle raw binary payloads.',
            'Authenticate every request with a shared secret token.',
            'Keep the architecture intentionally minimal: no database, no cloud backend, no user accounts.'
        ],
        links: [
            { label: 'Code', href: 'https://github.com/ayankhan21/clipbridge', icon: Github }
        ]
    },
    {
        title: 'SQL Visualizer',
        tagline: 'Watch a SQL query execute, step by step.',
        tags: ['Google AI Studio', 'Cloudflare Workers', 'SQL'],
        why: "My cousin wanted help understanding SQL. I wrote down everything he wanted plus a few of my own ideas, and built a tool I wish I'd had in college.",
        decisions: [
            'Animate each stage of execution so rows physically move into the result section.',
            'Let users pause, rewind and revisit any stage until it clicks.',
            'Ship prebuilt examples from beginner to intermediate, and allow custom queries on the existing tables.',
            'Cap the number of DOM elements for now to keep it smooth, with plans to lift the limit.',
            'Reuse an existing Cloudflare Worker to host it instead of setting up new infrastructure.'
        ],
        next: 'Importing your own .sql files and removing the DOM element limits.',
        links: [
            { label: 'Live demo', href: 'https://lnkd.in/g5J7MS9M', icon: ExternalLink },
            { label: 'Code', href: 'https://lnkd.in/gw6Jfbxt', icon: Github }
        ]
    },
    {
        title: 'Load Tester',
        tagline: 'An evolving lab where I learn how systems behave at load and scale.',
        tags: ['k6', 'Load testing', 'Caching', 'Replication'],
        why: "At work I don't see real scale or load, because it's an invite-only product. So I took the initiative to learn it myself, through trial and error.",
        decisions: [
            'Write seed scripts to populate realistic amounts of data, so tests run against something that looks like production.',
            "Use Grafana's k6 to fire concurrent load at the system and watch how it holds up.",
            'Test caching, replication and other optimization strategies, and measure what actually helps.',
            'Keep it evolving: try a strategy, break things, learn why, and iterate.'
        ],
        links: [
            { label: 'Code', href: 'https://github.com/ayankhan21/Load-tester', icon: Github }
        ]
    },
    {
        title: 'Life-Automation Scripts',
        tagline: 'Bash scripts that remove small daily frictions.',
        tags: ['Bash', 'Automation'],
        why: 'I keep experimenting with bash scripts to make my life a little easier.',
        decisions: [
            'A workday launcher that opens all my work apps and starts my local server in one go.',
            'A script that runs every day and collects my work commits into a log, so I can see what I have been building at work.'
        ],
        links: []
    },
    {
        title: 'Old Phone, New Life',
        tagline: 'An old Android phone turned into a riding navigation device and a retro desk clock.',
        tags: ['Claude Code', 'ADB Server', 'Android'],
        why: 'I had an old Android phone lying around and wanted to put it to use instead of letting it sit in a drawer.',
        decisions: [
            'Built it with Claude Code and an ADB server.',
            'Re-purposed the phone as a CarPlay-style navigation device for riding.',
            'When not in use for navigation, it switches to working as a retro desk clock.'
        ],
        links: []
    },
    {
        title: 'Interview Prep Kanban',
        tagline: 'A personal board that keeps me accountable.',
        tags: ['Kanban', 'LLM', 'Cloudflare Workers', 'Cloudflare D1'],
        why: 'I wanted something that kept me in interview-prep mode without relying on willpower alone.',
        decisions: [
            'Pre-plan an itinerary for every single day, so there is never a "what should I do today?" moment.',
            'Add LLM support to help me work through the plan and stay on track.'
        ],
        links: []
    }
];

const ProjectCard = ({ project, index }) => {
    const [open, setOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }}
            viewport={{ once: true }}
            transition={{ duration: 0.15 }}
            whileHover={{ boxShadow: '3px 3px 0 var(--text-color)' }}
            style={{
                backgroundColor: 'var(--card-bg)',
                border: 'var(--ink-border)',
                borderRadius: 0,
                boxShadow: 'var(--hard-shadow)',
                overflow: 'hidden'
            }}
        >
            <button
                onClick={() => setOpen(!open)}
                style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    color: 'inherit',
                    font: 'inherit',
                    textAlign: 'left',
                    padding: '1.75rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem'
                }}
            >
                <div>
                    <p className="label" style={{ marginBottom: '0.5rem' }}>
                        <span className="tag">{String(index + 1).padStart(2, '0')}</span>
                    </p>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, textTransform: 'uppercase', fontSize: '1.9rem', marginBottom: '0.25rem' }}>{project.title}</h3>
                    <p style={{ color: 'var(--muted)', marginBottom: '0.75rem' }}>{project.tagline}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {project.tags.map((tag, i) => (
                            <span key={tag} className="label" style={{
                                color: 'var(--text-color)',
                                padding: '0.2rem 0.6rem',
                                border: 'var(--ink-border)',
                                backgroundColor: i % 2 ? 'var(--accent-2)' : 'var(--bg-color)'
                            }}>{tag}</span>
                        ))}
                    </div>
                </div>
                <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={28} />
                </motion.div>
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                    >
                        <div style={{ padding: '0 1.75rem 1.75rem', borderTop: 'var(--ink-border)' }}>
                            <h4 style={{ margin: '1.5rem 0 0.5rem', color: 'var(--text-color)' }}>Why I built it</h4>
                            <p style={{ color: 'var(--muted)' }}>{project.why}</p>

                            <h4 style={{ margin: '1.5rem 0 0.5rem', color: 'var(--text-color)' }}>Decisions I took</h4>
                            <ul style={{ color: 'var(--muted)', paddingLeft: '1.5rem', listStyle: 'disc' }}>
                                {project.decisions.map((d) => (
                                    <li key={d} style={{ marginBottom: '0.4rem' }}>{d}</li>
                                ))}
                            </ul>

                            {project.next && (
                                <>
                                    <h4 style={{ margin: '1.5rem 0 0.5rem', color: 'var(--text-color)' }}>What's next</h4>
                                    <p style={{ color: 'var(--muted)' }}>{project.next}</p>
                                </>
                            )}

                            {project.links.length > 0 && (
                                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                                    {project.links.map(({ label, href, icon: Icon }) => (
                                        <a key={label} href={href} target="_blank" rel="noreferrer" className="btn"
                                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Icon size={18} /> {label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section id="projects">
            <div className="container">
                <p className="label" style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
                    <span className="tag">Index</span> / Projects
                </p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Projects
                </motion.h2>
                <p style={{ textAlign: 'center', color: 'var(--muted-2)', marginTop: '-2rem', marginBottom: '3rem' }}>
                    Small things I build to solve my own problems. Click one to see why and how.
                </p>
                <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {projects.map((project, index) => (
                        <ProjectCard key={project.title} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
