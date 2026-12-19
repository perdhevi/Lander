import { ReactNode } from 'react';
import {
  aiProjects, credentialProfiles, credentials, experience, isTodo, nav, profile, projects, proof, shelfLink,
  sections, skills, socials, BLOG, SHELF, Project, ProjectMedia,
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

// Bookcase beside the Shelf link in the top menu, drawn in the style of the FAQ widget's
// avatar (public/js/faq-widget.js). Its doors swing open; see .shelf-icon in site.css.
function ShelfIcon() {
  return (
    <svg className="shelf-icon" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <path d="M21 70v6m38-6v6" stroke="#664b3d" strokeWidth="5" strokeLinecap="round" />
      <rect x="14" y="7" width="52" height="65" rx="6" fill="#dba47c" stroke="#664b3d" strokeWidth="2" />
      <rect x="18" y="12" width="44" height="55" rx="2" fill="#49332a" />
      <g stroke="#2c2522" strokeWidth="1">
        <rect x="21" y="19" width="7" height="19" rx="1.5" fill="#0f766e" />
        <rect x="28" y="22" width="6" height="16" rx="1.5" fill="#edbd94" />
        <rect x="34" y="17" width="7" height="21" rx="1.5" fill="#d98d7c" />
        <rect x="45" y="20" width="7" height="19" rx="1.5" fill="#2dd4bf" transform="rotate(14 48 38)" />
      </g>
      <path d="M18 40h44" stroke="#dba47c" strokeWidth="4" />
      <path d="M30 48h20c6 0 9 15 5 16-4 1-5-5-8-5H33c-3 0-4 6-8 5-4-1-1-16 5-16Z" fill="#e8ecf0" stroke="#2c2522" strokeWidth="1.5" />
      <path d="M32 51v6m-3-3h6" stroke="#2c2522" strokeWidth="2" strokeLinecap="round" />
      <circle cx="46" cy="55.5" r="1.7" fill="#d98d7c" /><circle cx="49.5" cy="52" r="1.7" fill="#0f766e" />
      <g className="shelf-door shelf-door-left">
        <rect x="17" y="11" width="23" height="57" rx="2" fill="#edbd94" stroke="#664b3d" strokeWidth="1.5" />
        <rect x="21" y="16" width="15" height="47" rx="2" fill="none" stroke="#c28e68" strokeWidth="1.5" />
        <circle cx="36" cy="40" r="2" fill="#664b3d" />
      </g>
      <g className="shelf-door shelf-door-right">
        <rect x="40" y="11" width="23" height="57" rx="2" fill="#edbd94" stroke="#664b3d" strokeWidth="1.5" />
        <rect x="44" y="16" width="15" height="47" rx="2" fill="none" stroke="#c28e68" strokeWidth="1.5" />
        <circle cx="44" cy="40" r="2" fill="#664b3d" />
      </g>
    </svg>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top">{profile.name}</a>
        <nav aria-label="Main">
          <ul>
            {nav.map((n) => <li key={n.href}><A href={n.href}>{n.href === SHELF && <ShelfIcon />}{n.label}{isExternal(n.href) && <Arrow />}</A></li>)}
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
              {c.links && (
                <ul className="row-links">
                  {c.links.map((l) => <li key={l.href}><A href={l.href} label={`Verify: ${l.label}`}>{l.label}<Arrow /></A></li>)}
                </ul>
              )}
            </div>
            {c.href && <A href={c.href} className="row-link" label={`Verify: ${c.title}`}>{(c.cta ?? 'Verify').replace(' →', '')}<Arrow /></A>}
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
