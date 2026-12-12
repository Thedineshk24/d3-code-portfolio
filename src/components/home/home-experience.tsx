"use client";

import Link from "next/link";
import { DaybreakChapter, Rich, RiseLines, StillFrame, SunriseGlyph, type Vars } from "@/components/daybreak/daybreak-parts";
import { DaybreakShell } from "@/components/daybreak/daybreak-shell";
import { HomeContact } from "@/components/home/home-contact";
import { experienceEntries, featuredProjects, portfolioOwner, workflowStages } from "@/data";
import { homeChapters, homeCopy, homeMeta } from "@/data/home";
import { stills } from "@/data/stills";
import type { ExperienceEntry, FeaturedProject, ProjectAccessClassification, WorkflowStage } from "@/types/portfolio";

const ACCESS_TONE: Record<ProjectAccessClassification, string> = {
  "Public Live": "live",
  "Architecture Case Study": "case",
  "Proprietary Internal": "internal",
};

/* ----------------------------------------------------------------- cover */

function Cover() {
  return (
    <section id="top" className="op-chapter op-cover" data-chapter="top" aria-label={portfolioOwner.name} style={{ height: "170vh" }}>
      <div className="op-stage">
        <div className="op-cover-inner">
          <p className="op-cover-by">{homeMeta.kicker}</p>
          <h1 className="op-cover-title pf-cover-title" aria-label={portfolioOwner.name}>
            <span>{homeMeta.firstName}</span>
            <SunriseGlyph className="op-cover-glyph" />
            <em>{homeMeta.lastName}</em>
          </h1>
          <p className="pf-cover-tagline">{homeMeta.tagline}</p>
          <ul className="op-cover-chips">
            {homeMeta.chips.map((c) => (
              <li key={c} className="op-chip">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <p className="op-cover-cue" aria-hidden="true">
          <span className="op-cue-sun" />
          scroll to sunrise
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- frames */

function Stats() {
  const metrics = portfolioOwner.heroMetrics;
  return (
    <ul className="pf-stats" style={{ "--K": metrics.length } as Vars}>
      {metrics.map((m, k) => (
        <li key={m.label} style={{ "--k": k } as Vars}>
          <span className="pf-stat-value">{m.value}</span>
          <span className="pf-stat-label">{m.label}</span>
        </li>
      ))}
    </ul>
  );
}

function Bloom({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="op-bloom" style={{ "--m": items.length } as Vars}>
      <h3 className="op-bloom-title">
        <Rich text={title} />
      </h3>
      <ul>
        {items.map((item, j) => (
          <li key={item} style={{ "--j": j, "--r": `${((j * 53) % 7) - 3}deg` } as Vars}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project, index, total }: { project: FeaturedProject; index: number; total: number }) {
  const links = [
    project.liveUrl ? { href: project.liveUrl, label: "visit live" } : null,
    project.repoUrl ? { href: project.repoUrl, label: "source" } : null,
    project.articleUrl ? { href: project.articleUrl, label: "write-up" } : null,
  ].filter((l): l is { href: string; label: string } => l !== null);

  return (
    <article className="pf-project" aria-label={project.title}>
      <div className="pf-project-main">
        <div className="pf-project-meta">
          <span className={`pf-tag pf-tag-${ACCESS_TONE[project.access]}`}>{project.access}</span>
          <span className="pf-tag">{project.category}</span>
          <span className="pf-project-count" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
        <h3 className="pf-project-title">{project.title}</h3>
        <p className="pf-project-org">
          {project.organization} · {project.period}
        </p>
        <p className="pf-project-tagline">{project.tagline}</p>
        {links.length ? (
          <div className="pf-project-links">
            {links.map((l) => (
              <a key={l.href} className="pf-button pf-button-small" href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
        ) : null}
      </div>
      <div className="pf-project-side">
        <p className="pf-label">how it flows</p>
        <ol className="pf-flow">
          {project.schematic.nodes.map((node) => (
            <li key={node.id} title={node.detail}>
              {node.label}
            </li>
          ))}
        </ol>
        <p className="pf-label">what it changed</p>
        <ul className="pf-outcomes">
          {project.outcomes.slice(0, 2).map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
        <ul className="pf-stack" aria-label="Stack">
          {project.stack.slice(0, 6).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Timeline({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="pf-timeline" style={{ "--m": entry.roles.length } as Vars}>
      <div className="pf-timeline-head">
        <h3>{entry.organization}</h3>
        <p>
          {entry.totalSpan ? `${entry.totalSpan} · ` : ""}
          {entry.location}
        </p>
      </div>
      {entry.summaryNote ? <p className="pf-note">{entry.summaryNote}</p> : null}
      <ol>
        {entry.roles.map((role, j) => (
          <li key={role.id} style={{ "--j": j } as Vars}>
            <span className="pf-dot" aria-hidden="true" />
            <div>
              <p className="pf-role">{role.title}</p>
              <p className="pf-when">
                {role.start} – {role.end}
                {role.durationLabel ? ` · ${role.durationLabel}` : ""}
              </p>
              {j === 0 && role.highlights[0] ? <p className="pf-highlight">{role.highlights[0]}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Independent({ entries }: { entries: readonly ExperienceEntry[] }) {
  return (
    <div className="pf-indie" style={{ "--K": entries.length } as Vars}>
      <p className="op-chip">founder &amp; independent</p>
      <ul>
        {entries.map((entry, k) => {
          const role = entry.roles[0];
          return (
            <li key={entry.id} style={{ "--k": k } as Vars}>
              <h3>
                {entry.url ? (
                  <a href={entry.url} target="_blank" rel="noreferrer">
                    {entry.organization} ↗
                  </a>
                ) : (
                  entry.organization
                )}
              </h3>
              {role ? (
                <>
                  <p className="pf-role">{role.title}</p>
                  <p className="pf-when">
                    {role.start} – {role.end}
                  </p>
                  {role.highlights[0] ? <p className="pf-highlight">{role.highlights[0]}</p> : null}
                </>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Practice({ stage }: { stage: WorkflowStage }) {
  return (
    <div className="pf-practice">
      <span className="pf-practice-step" aria-hidden="true">
        {stage.step}
      </span>
      <div className="pf-practice-body">
        <h3>{stage.title}</h3>
        <p>{stage.summary}</p>
        <ul>
          {stage.practices.map((p) => (
            <li key={p} className="op-chip">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function NowBuilding() {
  const { about } = portfolioOwner;
  return (
    <div className="op-card pf-now">
      <p className="pf-tag pf-tag-live">{about.currentBuildBadge}</p>
      <h3 className="pf-now-title">{about.currentBuildTitle}</h3>
      <p>{about.currentBuildBody}</p>
    </div>
  );
}

function Curiosities() {
  const { about } = portfolioOwner;
  return (
    <div className="op-card op-checklist" style={{ "--m": about.curiosities.length } as Vars}>
      <p className="op-card-title">
        <SunriseGlyph className="op-card-glyph" /> {about.curiositiesTitle.toLowerCase()}
      </p>
      <ul>
        {about.curiosities.map((item, j) => (
          <li key={item} style={{ "--j": j } as Vars}>
            <svg viewBox="0 0 28 28" aria-hidden="true">
              <circle cx="14" cy="14" r="12" />
              <path d="M8 14.5l4 4 8-9" pathLength={1} />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Paperwork() {
  const { education, certifications, languages } = portfolioOwner;
  return (
    <div className="op-card pf-paperwork">
      <div>
        <p className="pf-label">education</p>
        <ul className="pf-plain">
          {education
            .filter((e) => e.period)
            .map((e) => (
              <li key={e.institution}>
                <strong>{e.institution}</strong>
                <span>
                  {e.degree} · {e.period}
                </span>
              </li>
            ))}
        </ul>
      </div>
      <div>
        <p className="pf-label">certifications</p>
        <ul className="pf-stack">
          {certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="pf-label">languages</p>
        <ul className="pf-stack">
          {languages.map((l) => (
            <li key={l.name}>
              {l.name} · {l.proficiency.toLowerCase()}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- contact */

function Contact() {
  return (
    <div className="pf-contact">
      <div className="pf-contact-copy">
        <h2 className="pf-contact-title">
          <Rich text={homeCopy.contactTitle} />
        </h2>
        <p className="pf-contact-body">{homeCopy.contactBody}</p>
        <ul className="pf-socials">
          {portfolioOwner.socials.map((s) => (
            <li key={s.label}>
              <a
                className="op-chip op-chip-link"
                href={s.href}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <strong>{s.label}</strong> {s.handle}
              </a>
            </li>
          ))}
        </ul>
        <p className="pf-more">
          more of me, in long form:{" "}
          <Link href="/manifesto">DINESH.md</Link> · <Link href="/optimism">optimist.md</Link>
        </p>
      </div>
      <HomeContact email={portfolioOwner.email} />
      <p className="pf-footer">
        © {new Date().getFullYear()} {portfolioOwner.name} · {homeCopy.footer}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ page */

export function HomeExperience() {
  const docthub = experienceEntries.find((e) => e.track === "Engineering Leadership");
  const independent = experienceEntries.filter((e) => e.track === "Founder & Independent");

  return (
    <DaybreakShell
      file={homeMeta.file}
      chapters={homeChapters}
      hudLinks={
        <>
          <Link href="/manifesto">DINESH.md</Link>
          <Link href="/optimism">optimist.md</Link>
        </>
      }
    >
      <Cover />

      <DaybreakChapter
        id="hello"
        number={1}
        title="hello"
        frames={[
          <RiseLines key="o" lines={homeCopy.helloOpener} size="xl" />,
          <StillFrame key="room" still={stills.room} />,
          <Stats key="s" />,
          <RiseLines key="c" lines={homeCopy.helloCloser} size="lg" align="right" />,
        ]}
      />

      <DaybreakChapter
        id="toolbox"
        number={2}
        title="the toolbox"
        frames={[<Bloom key="b" title={homeCopy.toolboxTitle} items={portfolioOwner.topSkills} />]}
      />

      <DaybreakChapter
        id="work"
        number={3}
        title="selected work"
        frameVh={100}
        frames={[
          <RiseLines key="i" lines={homeCopy.workIntro} size="lg" />,
          ...featuredProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} total={featuredProjects.length} />
          )),
        ]}
      />

      <DaybreakChapter
        id="path"
        number={4}
        title="the path so far"
        frames={[
          <RiseLines key="i" lines={homeCopy.pathIntro} size="lg" align="right" />,
          <StillFrame key="letters" still={stills.letters} />,
          ...(docthub ? [<Timeline key="d" entry={docthub} />] : []),
          <Independent key="f" entries={independent} />,
        ]}
      />

      <DaybreakChapter
        id="practice"
        number={5}
        title="how I work"
        frames={[
          <RiseLines key="i" lines={homeCopy.practiceIntro} size="lg" />,
          ...workflowStages.map((s) => <Practice key={s.id} stage={s} />),
        ]}
      />

      <DaybreakChapter
        id="beyond"
        number={6}
        title="beyond tickets"
        frames={[
          <NowBuilding key="n" />,
          <Curiosities key="c" />,
          <StillFrame key="tickets" still={stills.tickets} />,
          <StillFrame key="quiet" still={stills.quiet} />,
          <Paperwork key="p" />,
        ]}
      />

      <DaybreakChapter id="contact" title="say hello" flow={<Contact />} />
    </DaybreakShell>
  );
}
