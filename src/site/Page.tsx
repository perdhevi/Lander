import { ReactNode } from 'react';
import {
  aiProjects, credentialProfiles, credentials, experience, isTodo, nav, profile, projects, proof, shelfLink,
  sections, skills, socials, BLOG, Project, ProjectMedia,
} from '../data/content';
import type { Post } from './blog';

// The home page. Rendered to static HTML at build time (see scripts/prerender.mjs);
// it ships no client-side JavaScript of its own.

const isExternal = (href: string) => /^https?:\/\//.test(href);

function A({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) {
  return isExternal(href)
    ? <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">{children}</a>
    : <a href={href} className={className} aria-label={label}>{children}</a>;
}

// Copy that is still a TODO in content.ts shows as a visible dashed marker.
function T({ value }: { value: string }) {
  return isTodo(value) ? <span className="todo">{value}</span> : <>{value}</>;
}

function Arrow() {
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top">{profile.name}</a>
        <nav aria-label="Sections">
          <ul>
            {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const buttons = [
    { label: 'Email', href: `mailto:${profile.email}`, primary: true },
    { label: 'Résumé (PDF)', href: profile.resume },
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
  ];
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <p className="eyebrow">
        <span>{profile.location}</span>
        <span aria-hidden="true"> · </span>
        <T value={profile.remote} />
      </p>
      <h1 id="hero-name">{profile.name}</h1>
      <p className="headline"><T value={profile.headline} /></p>
      <p className="summary">{profile.summary}</p>
      <ul className="buttons">
        {buttons.map((b) => (
          <li key={b.label}>
            {isTodo(b.href)
              ? <span className="btn btn-todo" data-todo={b.href}>{b.label} <span className="todo">TODO</span></span>
              : <A href={b.href} className={b.primary ? 'btn btn-primary' : 'btn'}>{b.label}</A>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Proof() {
  return (
    <section className="proof" aria-label="At a glance">
      <dl>
        {proof.map((p) => (
          <div className="proof-item" key={p.label}>
            <dt>{p.href ? <A href={p.href}>{p.label}</A> : p.label}</dt>
            <dd><T value={p.value} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Media({ media, label }: { media?: ProjectMedia; label: string }) {
  if (media) {
    return (
      <div className={media.fit === 'contain' ? 'media media-contain' : 'media'}>
        <img src={media.src} alt={media.alt} width={media.width} height={media.height} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className="media media-empty" role="img" aria-label={`Placeholder for a ${label} GIF or screenshot`}>
      <span className="todo">TODO: GIF or screenshot</span>
    </div>
  );
}

function SectionHead({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}

function ProjectCard({ p, media = true }: { p: Project; media?: boolean }) {
  return (
    <article className="card">
      {media && <Media media={p.media} label={p.title} />}
      <div className="card-body">
        <p className="kicker">{p.kicker}</p>
        <h3>{p.title}</h3>
        <p>{p.outcome}</p>
        <ul className="tags" aria-label="Stack">
          {p.stack.map((s) => <li key={s}><T value={s} /></li>)}
        </ul>
        {p.links.length > 0 ? (
          <ul className="links">
            {p.links.map((l) => (
              <li key={l.href}>
                <A href={l.href} label={`${p.title}: ${l.label ?? l.kind}`}>{l.label ?? l.kind}<Arrow /></A>
              </li>
            ))}
          </ul>
        ) : <p className="links"><span className="todo">TODO: links</span></p>}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <>
      <section className="section" aria-labelledby="projects">
        <SectionHead id="projects" title="Open-source AI projects" lead={sections.aiProjectsLead} />
        <div className="cards cards-2">
          {aiProjects.map((p) => <ProjectCard key={p.title} p={p} media={false} />)}
        </div>
      </section>
      <section className="section" aria-labelledby="apps">
        <SectionHead id="apps" title="Published apps and experiments" lead={sections.projectsLead} />
        <div className="cards cards-2">
          {projects.map((p) => <ProjectCard key={p.title} p={p} />)}
        </div>
        <div className="shelf-link">
          <p>{shelfLink.text}</p>
          <A className="btn" href={shelfLink.href}>{shelfLink.label}<Arrow /></A>
        </div>
      </section>
    </>
  );
}

function Experience() {
  return (
    <section className="section" aria-labelledby="experience">
      <SectionHead id="experience" title="Experience" lead={sections.experienceLead} />
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.title}>
            <p className="when">{e.when}</p>
            <h3>{e.title}</h3>
            {e.org && <p className="org">{e.org}</p>}
            {e.text && <p>{e.text}</p>}
            {e.points && <ul className="points">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
          </li>
        ))}
      </ol>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section" aria-labelledby="certifications">
      <SectionHead id="certifications" title="Certifications" lead={sections.certificationsLead} />
      <ul className="rows">
        {credentials.map((c) => (
          <li className="row" key={c.title}>
            <p className="when">{c.when}</p>
            <div>
              <h3>{c.title}</h3>
              {(c.text || c.expired) && <p>{[c.text, c.expired && `Expired ${c.expired}.`].filter(Boolean).join(' ')}</p>}
            </div>
            <A href={c.href} className="row-link" label={`${c.cta.replace(' →', '')}: ${c.title}`}>{c.cta.replace(' →', '')}<Arrow /></A>
          </li>
        ))}
      </ul>
      <ul className="more inline-links">
        {credentialProfiles.map((l) => <li key={l.href}><A href={l.href}>{l.label}<Arrow /></A></li>)}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" aria-labelledby="skills">
      <SectionHead id="skills" title="Skills" />
      <dl className="skills">
        {skills.map((g) => (
          <div key={g.group}>
            <dt>{g.group}</dt>
            <dd>{g.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

function Writing({ posts }: { posts: Post[] }) {
  return (
    <section className="section" aria-labelledby="writing">
      <SectionHead id="writing" title="Writing" lead={sections.writingLead} />
      {posts.length > 0 && (
        <ul className="rows">
          {posts.map((p) => (
            <li className="row row-2" key={p.link}>
              <p className="when"><time dateTime={p.date.slice(0, 10)}>{fmtDate(p.date)}</time></p>
              <div>
                <h3><A href={p.link}>{p.title}</A></h3>
                {p.excerpt && <p>{p.excerpt}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="more"><A href={BLOG}>All posts on the blog<Arrow /></A></p>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">{sections.contactTitle}</h2>
        <p><a className="btn btn-primary" href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <ul className="socials">
          {socials.filter((s) => !s.href.startsWith('mailto:')).map((s) => (
            <li key={s.label}><A href={s.href}>{s.label}</A></li>
          ))}
        </ul>
        <p className="fine">{profile.name} · {profile.location}</p>
      </div>
    </footer>
  );
}

export default function Page({ posts }: { posts: Post[] }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="wrap">
        <Hero />
        <Proof />
        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <Writing posts={posts} />
      </main>
      <Contact />
    </>
  );
}
