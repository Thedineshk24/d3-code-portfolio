# Typed Static Portfolio Modules

- **Status:** accepted

All verified career, education, certification, project, and social data lives in strongly typed TypeScript modules under `src/data/` rather than a headless CMS or untyped markdown frontmatter. Because every date, employer, metric, and URL must remain strictly faithful to verified source records, compile-time TypeScript schemas paired with pure transformation functions give us zero-latency SSG rendering and deterministic property-based testing.
