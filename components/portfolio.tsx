"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { profile, type Project } from "@/content/profile";

const navItems = ["About", "Projects", "Skills", "Experience", "Contact"];
const anchor = (label: string) => label.toLowerCase();

const ASPECTS = ["aspect-[4/3]", "aspect-[3/4]", "aspect-square", "aspect-[16/10]"];

function SectionHeading({ eyebrow, children, id }: { eyebrow: string; children: ReactNode; id?: string }) {
  return (
    <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" id={id}>
      <div>
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[.22em] text-accent">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl tracking-[-.02em] text-ink sm:text-4xl">{children}</h2>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isPlaceholder = project.screenshot.includes("placeholder-project");
  const aspect = isPlaceholder ? ASPECTS[index % ASPECTS.length] : "aspect-video";
  return (
    <article className="group break-inside-avoid overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card">
      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`} className="block">
        <div className={`relative ${aspect} overflow-hidden bg-accent-soft`}>
          {!isPlaceholder ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.screenshot} alt={`${project.title} screenshot`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-accent-soft to-white p-6 text-center">
              <span className="font-display text-5xl text-accent/30">{project.number}</span>
              <span className="font-sans text-xs uppercase tracking-[.18em] text-muted">Preview coming soon</span>
            </div>
          )}
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/85 via-ink/20 to-transparent p-5 opacity-0 transition duration-300 group-hover:opacity-100">
            <p className="line-clamp-3 text-sm leading-6 text-white/90">{project.description}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[.14em] text-accent-soft">Open on GitHub <ArrowUpRight size={13} /></span>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl tracking-[-.015em] text-ink">{project.title}</h3>
            <span className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[.14em] text-muted">{project.number}</span>
          </div>
          <p className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[.16em] text-accent">{project.category.replace(" · ", " / ")}</p>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{project.details}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="rounded-full border border-line bg-paper px-2.5 py-0.5 font-sans text-[11px] text-ink/80">{t}</span>
            ))}
            {project.tech.length > 4 && <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 font-sans text-[11px] text-muted">+{project.tech.length - 4}</span>}
          </div>
        </div>
      </a>
    </article>
  );
}

export default function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const extra = profile as typeof profile & { achievements?: string[]; languages?: string[]; resume?: string };
  const projects = profile.projects.filter((project) => !project.draft);

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { setStatus("Select the address to copy it."); }
  }

  function contact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) return;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;
    setStatus("Email draft requested — review it in your email app.");
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#main" className="fixed left-4 top-3 z-50 -translate-y-20 rounded bg-ink px-3 py-2 text-xs text-white focus:translate-y-0">Skip to content</a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#about" aria-label={`${profile.name} home`} className="font-display text-xl tracking-[-.02em] text-ink">{profile.name}</a>
          <nav className={`${menu ? "absolute left-0 right-0 top-[57px] z-40 flex flex-col gap-4 border-b border-line bg-paper px-6 py-4 shadow-sm" : "hidden"} font-sans text-sm text-muted md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:p-0 md:shadow-none`} aria-label="Primary navigation">
            {navItems.map((item) => <a key={item} href={`#${anchor(item)}`} onClick={() => setMenu(false)} className="transition hover:text-accent">{item}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted transition hover:text-ink"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted transition hover:text-ink"><Linkedin size={18} /></a>
            <button type="button" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu} className="p-1 text-ink md:hidden">{menu ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Hero */}
        <section id="about" className="py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[.22em] text-accent">{profile.role}</p>
              <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-[-.03em] text-ink sm:text-6xl lg:text-7xl">{profile.tagline}</h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted">{profile.bio[0]} {profile.bio[1]}</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-accent">View projects <ArrowUpRight size={15} /></a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-medium text-ink transition hover:border-accent hover:text-accent">Get in touch</a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 transition hover:text-accent"><Mail size={15} /> {profile.email}</a>
                <span>{profile.location}</span>
                <span>{profile.availability}</span>
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-white p-8 shadow-soft">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[.22em] text-accent">At a glance</p>
              <dl className="mt-5 grid gap-5">
                <div className="border-t border-line pt-4"><dt className="text-xs uppercase tracking-[.13em] text-muted">Education</dt><dd className="mt-1 font-display text-lg text-ink">{profile.education.degree}</dd><dd className="text-sm text-muted">{profile.education.school} · {profile.education.grade}</dd></div>
                <div className="border-t border-line pt-4"><dt className="text-xs uppercase tracking-[.13em] text-muted">Focus</dt><dd className="mt-1 text-sm leading-6 text-ink">{profile.focus.map((f) => f.title).join(" · ")}</dd></div>
                <div className="border-t border-line pt-4"><dt className="text-xs uppercase tracking-[.13em] text-muted">Projects shipped</dt><dd className="mt-1 font-display text-lg text-ink">{projects.length} repositories</dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* Projects (Pinterest masonry) */}
        <section id="projects" className="border-t border-line py-20 sm:py-24">
          <SectionHeading eyebrow={`01 / Selected work · ${projects.length} projects`}>Things I’ve built</SectionHeading>
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [column-fill:_balance]">
            {projects.map((project, index) => (
              <div key={project.id} className="mb-5 break-inside-avoid">
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-line py-20 sm:py-24">
          <SectionHeading eyebrow="02 / Technical skills">Tools for thoughtful software</SectionHeading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {profile.skills.map((group) => (
              <div key={group.category} className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                <h3 className="font-display text-lg text-ink">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full bg-accent-soft px-2.5 py-0.5 font-sans text-[11px] text-accent">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {(extra.interests?.length || extra.coursework?.length) && (
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {extra.interests?.length ? (
                <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                  <h3 className="font-display text-lg text-ink">Areas I’m exploring</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{extra.interests.join(" · ")}</p>
                </div>
              ) : null}
              {extra.coursework?.length ? (
                <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                  <h3 className="font-display text-lg text-ink">Coursework</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{extra.coursework.join(" · ")}</p>
                </div>
              ) : null}
            </div>
          )}
        </section>

        {/* Experience & education */}
        <section id="experience" className="border-t border-line py-20 sm:py-24">
          <SectionHeading eyebrow="03 / Experience & education">Learning by building</SectionHeading>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-5">
              {profile.experience.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-sm text-muted">Experience entries will appear here once added.</div>
              ) : profile.experience.map((item) => (
                <div key={`${item.org}-${item.role}`} className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl text-ink">{item.org}</h3>
                      <p className="mt-1 text-sm font-medium text-accent">{item.role}</p>
                    </div>
                    <span className="text-xs text-muted">{item.period}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.details}</p>
                </div>
              ))}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl text-ink">{profile.education.school}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">{profile.education.degree}</p>
                  </div>
                  <span className="text-xs text-muted">{profile.education.dates}</span>
                </div>
                <p className="mt-3 text-sm text-muted">{profile.education.grade}</p>
              </div>
            </div>
            <div className="space-y-5">
              {profile.educationHistory && profile.educationHistory.length > 1 && (
                <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                  <h3 className="font-display text-lg text-ink">Education history</h3>
                  <ul className="mt-4 space-y-4">
                    {profile.educationHistory.map((e) => (
                      <li key={`${e.degree}-${e.dates}`} className="border-t border-line pt-3 first:border-0 first:pt-0">
                        <p className="font-medium text-ink">{e.degree}</p>
                        <p className="text-sm text-muted">{e.school} · {e.grade}</p>
                        <p className="text-xs text-muted">{e.dates}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {(extra.achievements?.length || extra.languages?.length) && (
                <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                  {extra.achievements?.length ? (
                    <div>
                      <h3 className="font-display text-lg text-ink">Achievements</h3>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{extra.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  ) : null}
                  {extra.languages?.length ? (
                    <div className={extra.achievements?.length ? "mt-5" : ""}>
                      <h3 className="font-display text-lg text-ink">Languages</h3>
                      <p className="mt-3 text-sm text-muted">{extra.languages.join(" · ")}</p>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-line py-20 sm:py-24">
          <SectionHeading eyebrow="04 / Contact">Let’s build something useful.</SectionHeading>
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="max-w-sm text-base leading-7 text-muted">{profile.availability}. If you have a thoughtful product or engineering problem, I’d like to hear about it.</p>
              <div className="mt-7 flex items-center gap-2">
                <a href={`mailto:${profile.email}`} className="text-sm font-medium text-accent underline decoration-accent/30 underline-offset-4">{profile.email}</a>
                <button type="button" onClick={copyEmail} aria-label="Copy email address" className="p-1 text-accent">{copied ? <Check size={15} /> : <Copy size={15} />}</button>
              </div>
              <span role="status" className="mt-2 block min-h-4 text-xs text-accent">{copied ? "Copied" : status}</span>
              <div className="mt-8 flex gap-4 text-muted">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-ink"><Github size={20} /></a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-ink"><Linkedin size={20} /></a>
              </div>
            </div>
            <form onSubmit={contact} className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs uppercase tracking-[.12em] text-muted">Name<input id="name" name="name" required maxLength={100} className="mt-2 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm normal-case tracking-normal outline-none focus:border-accent" /></label>
              <label className="text-xs uppercase tracking-[.12em] text-muted">Email<input id="email" name="email" type="email" required maxLength={160} className="mt-2 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm normal-case tracking-normal outline-none focus:border-accent" /></label>
              <label className="text-xs uppercase tracking-[.12em] text-muted sm:col-span-2">Message<textarea id="message" name="message" required maxLength={2000} rows={4} className="mt-2 block w-full resize-y rounded-lg border border-line bg-white p-3 text-sm normal-case tracking-normal outline-none focus:border-accent" /></label>
              <button type="submit" className="rounded-full bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[.13em] text-white transition hover:bg-accent sm:col-span-2 sm:w-fit">Send message <ArrowUpRight className="inline" size={14} /></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <span className="text-sm text-muted">© {new Date().getFullYear()} {profile.name}</span>
          <a href="#about" className="text-sm text-muted transition hover:text-accent">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
