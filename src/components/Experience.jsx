import { motion } from 'framer-motion';

const experiences = [
    {
        role: "Software Engineer",
        company: "Vericap (Formerly EnverX)",
        period: "January 2024 - Present",
        description: [
            "Developed the investor-facing project and deal catalogues end to end, from schema design to REST APIs in NestJS and TypeORM. Each catalogue is shared through custom links with configurable permissions that control what each investor can view. Cut latency by ==35% (1000ms → 650ms)== across 35+ endpoints by parallelizing database calls and adding ==Redis caching== with write-through invalidation.",
            "Created the Node.js backend for an AI-powered asset manager working alongside an agentic FastAPI service. Workers extract facts, variables, and rule sets from uploaded documents and generate open items; the Node service ingests the results via webhooks and serves them live to the frontend. This cut manual audit work ==from days to 15-minute iterations==.",
            "Designed a secure, Google Drive–style data room that lets project developers share confidential due-diligence documents with investors. It supports nested parent–child permission inheritance, request-access flows, and viewer verification. It replaced compiling data rooms by hand outside the platform, so sensitive documents never leave the ecosystem.",
            "Wrote and maintained==150+ REST endpoints== across core modules, including project management and checklists, post-deal tax-credit administration, credit analytics, and authentication/KYB. Integrated ==AWS S3== (pre-signed uploads and downloads), ==Lambda== (ZIP generation and document tagging), ==SES== (templated emails), and ==SNS== (SMS).",
            "Set up a platform-wide Slack notification system with 18+ event triggers routed to 6 purpose-specific channels. It replaced the ops team's periodic manual checks with instant alerts, cutting response time to investor and developer queries and submissions to ==under 5 minutes==.",
            "Led the migration of the frontend to a ==Turborepo monorepo== with Admin and User apps sharing common packages, so components and logic are built once and reused across both apps, reducing duplicate work and development time.",
            "Reduced initial JS bundle size ==from 1MB+ to under 600kb== across multiple routes by auditing Turborepo build output, removing unused dependencies, eliminating dead code, and lazy loading heavy modules."
        ]
    },
    {
        role: "Frontend Intern",
        company: "EnverX",
        period: "August 2023 – December 2023",
        description: [
            "Integrated frontend with RESTful APIs, enabling smooth data exchange between client and server.",
            "Developed and maintained ==15+ reusable UI components== using React, Redux, Formik, and Bootstrap.",
            "Refactored performance and reduced page load times by ==~35%== for core features like Wallet and Transactions.",
            "Applied clean code and modular design principles across 20+ files, contributing to a ==25% reduction in reported UI bugs==."
        ]
    }
];

// Wraps ==marked== bits of a bullet in a highlighter stroke that sweeps in as the card scrolls into view.
const withHighlights = (text) =>
    text.split(/==(.+?)==/).map((part, i) => (i % 2 ? (
        <motion.mark
            key={i}
            className="hl"
            initial={{ backgroundSize: '0% 100%' }}
            whileInView={{ backgroundSize: '100% 100%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
        >
            {part}
        </motion.mark>
    ) : part));

const Experience = () => {
    return (
        <section id="experience">
            <div className="container">
                <p className="label" style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
                    <span className="tag">Index</span> / Experience
                </p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Experience
                </motion.h2>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            style={{
                                marginBottom: '3rem',
                                padding: '1.75rem 2rem',
                                background: 'var(--card-bg)',
                                border: 'var(--ink-border)',
                                boxShadow: 'var(--hard-shadow)',
                                position: 'relative'
                            }}
                        >
                            <span className="tag" style={{
                                position: 'absolute',
                                top: '-0.9rem',
                                left: '1.25rem',
                                background: 'var(--accent-color)',
                                color: 'var(--btn-text)',
                                border: 'var(--ink-border)'
                            }}>{String(index + 1).padStart(2, '0')}</span>
                            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, textTransform: 'uppercase', fontSize: '2rem', marginBottom: '0.5rem' }}>{exp.role}</h3>
                            <p className="label" style={{ display: 'inline-block', background: 'var(--accent-2)', border: 'var(--ink-border)', padding: '0.25rem 0.6rem', marginBottom: '1rem' }}>
                                {exp.company} {exp.company && exp.period && ' / '}{exp.period}
                            </p>
                            <ul className="exp-list" style={{ color: 'var(--muted)', paddingLeft: '1.5rem', margin: 0, listStyle: 'disc' }}>
                                {exp.description.map((point, idx) => (
                                    <li key={idx} style={{ marginBottom: '0.5rem' }}>{withHighlights(point)}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .exp-list li::marker { font-size: 0.75em; }
                /* Highlighter pen: a slightly uneven yellow stroke that sits a little behind the text's midline */
                .hl {
                    color: var(--text-color);
                    padding: 0.05em 0.25em;
                    margin: 0 -0.1em;
                    border-radius: 0.35em 0.7em 0.4em 0.6em;
                    background-image: linear-gradient(transparent 12%, rgba(255, 221, 51, 0.8) 12%, rgba(255, 221, 51, 0.8) 92%, transparent 92%);
                    background-repeat: no-repeat;
                    -webkit-box-decoration-break: clone;
                    box-decoration-break: clone;
                }
            `}</style>
        </section>
    );
};

export default Experience;
