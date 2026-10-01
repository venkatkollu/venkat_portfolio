"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Menu, X } from "lucide-react";
import { profile, type Project } from "@/content/profile";

const navItems = ["About", "Projects", "Skills", "Experience", "Contact"];
const anchor = (label: string) => label.toLowerCase();

function SectionHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="mb-10">
      <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[.18em] text-[#416b98]">{eyebrow}</p>
      <h2 className="font-serif text-3xl tracking-[-.035em] text-[#172335] sm:text-4xl">{children}</h2>
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <article className="grid gap-5 border-t border-[#d9e0e8] py-7 md:grid-cols-[72px_1fr_auto] md:items-start md:gap-7">
      <span className="font-sans text-sm tabular-nums text-[#416b98]">{project.number || `0${index + 1}`}</span>
      <div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3 className="font-serif text-2xl tracking-[-.025em] text-[#172335]">{project.title}</h3>
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[.14em] text-[#748196]">{project.category.replace(" · ", " / ")}</span>
        </div>
        <p className="mt-2 max-w-2xl text-[15px] leading-7 text-[#4b596b]">{project.description}</p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#687588]">{project.details}</p>
        <p className="mt-4 font-sans text-[11px] uppercase tracking-[.1em] text-[#416b98]">{project.tech.join(" · ")}</p>
      </div>
      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 self-start font-sans text-xs text-[#416b98] underline decoration-[#b9cce0] underline-offset-4 hover:text-[#172335]" aria-label={`View ${project.title} on GitHub`}>GitHub <ArrowUpRight size={14} /></a>}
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
    <div className="min-h-screen bg-white text-[#172335]">
      <a href="#main" className="fixed left-4 top-3 z-50 -translate-y-20 bg-[#172335] px-3 py-2 text-xs text-white focus:translate-y-0">Skip to content</a>
      <header className="border-b border-[#e1e6ec]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-10">
          <a href="#about" aria-label={`${profile.name} home`} className="font-serif text-xl tracking-[-.02em]">{profile.name}</a>
          <nav className={`${menu ? "absolute left-0 right-0 top-[73px] z-40 flex bg-white px-6 py-4 shadow-sm" : "hidden"} flex-col gap-4 border-b border-[#e1e6ec] font-sans text-sm text-[#4b596b] md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:p-0 md:shadow-none`} aria-label="Primary navigation">
            {navItems.map((item) => <a key={item} href={`#${anchor(item)}`} onClick={() => setMenu(false)} className="hover:text-[#416b98]">{item}</a>)}
          </nav>
          <button type="button" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu} className="p-1 text-[#172335] md:hidden">{menu ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-6 lg:px-10">
        <section id="about" className="border-b border-[#e1e6ec] py-20 sm:py-28">
          <div className="max-w-4xl">
            <p className="mb-6 font-sans text-xs font-semibold uppercase tracking-[.18em] text-[#416b98]">{profile.role}</p>
            <h1 className="max-w-4xl font-serif text-5xl leading-[.98] tracking-[-.055em] text-[#172335] sm:text-7xl">{profile.tagline}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#536174]">{profile.bio[0]} {profile.bio[1]}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
              <a href={`mailto:${profile.email}`} className="font-medium text-[#416b98] underline decoration-[#b9cce0] underline-offset-4">{profile.email}</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#536174] hover:text-[#416b98]"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#536174] hover:text-[#416b98]"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
              {extra.resume && <a href={extra.resume} target="_blank" rel="noopener noreferrer" className="font-medium text-[#416b98]">CV <ArrowUpRight className="inline" size={14} /></a>}
            </div>
          </div>
          <dl className="mt-16 grid max-w-3xl gap-7 border-t border-[#e1e6ec] pt-6 text-sm sm:grid-cols-3">
            <div><dt className="mb-2 text-xs uppercase tracking-[.13em] text-[#8a96a6]">Based in</dt><dd>{profile.location}</dd></div>
            <div><dt className="mb-2 text-xs uppercase tracking-[.13em] text-[#8a96a6]">Education</dt><dd>{profile.education.school}</dd></div>
            <div><dt className="mb-2 text-xs uppercase tracking-[.13em] text-[#8a96a6]">Currently</dt><dd>{profile.availability}</dd></div>
          </dl>
        </section>

        <section id="projects" className="border-b border-[#e1e6ec] py-20 sm:py-24"><SectionHeading eyebrow="01 / Selected work">Projects I’m proud of</SectionHeading><div>{projects.map((project, index) => <ProjectRow key={project.id} project={project} index={index} />)}</div></section>

        <section id="skills" className="border-b border-[#e1e6ec] py-20 sm:py-24"><SectionHeading eyebrow="02 / Technical skills">Tools for thoughtful software</SectionHeading><div className="grid gap-8 border-t border-[#d9e0e8] pt-7 sm:grid-cols-2 lg:grid-cols-4">{profile.skills.map((group) => <div key={group.category}><h3 className="text-sm font-semibold text-[#172335]">{group.category}</h3><p className="mt-3 text-sm leading-7 text-[#687588]">{group.items.join(" · ")}</p></div>)}</div>{extra.interests?.length ? <div className="mt-12 grid gap-8 border-t border-[#d9e0e8] pt-7 sm:grid-cols-2"><div><h3 className="text-sm font-semibold text-[#172335]">Areas I’m exploring</h3><p className="mt-3 text-sm leading-7 text-[#687588]">{extra.interests.join(" · ")}</p></div>{extra.coursework?.length ? <div><h3 className="text-sm font-semibold text-[#172335]">Coursework</h3><p className="mt-3 text-sm leading-7 text-[#687588]">{extra.coursework.join(" · ")}</p></div> : null}</div> : null}</section>

        <section id="experience" className="border-b border-[#e1e6ec] py-20 sm:py-24"><SectionHeading eyebrow="03 / Experience & education">Learning by building</SectionHeading><div className="max-w-3xl">{profile.experience.map((item) => <div key={`${item.org}-${item.role}`} className="grid gap-2 border-t border-[#d9e0e8] py-6 sm:grid-cols-[1fr_auto]"><div><h3 className="font-serif text-2xl text-[#172335]">{item.org}</h3><p className="mt-1 text-sm font-medium text-[#416b98]">{item.role}</p><p className="mt-3 text-sm leading-6 text-[#687588]">{item.details}</p></div><span className="text-sm text-[#8a96a6]">{item.period}</span></div>)}<div className="grid gap-2 border-t border-[#d9e0e8] py-6 sm:grid-cols-[1fr_auto]"><div><h3 className="font-serif text-2xl text-[#172335]">{profile.education.school}</h3><p className="mt-1 text-sm font-medium text-[#416b98]">{profile.education.degree}</p><p className="mt-3 text-sm text-[#687588]">{profile.education.grade}</p></div><span className="text-sm text-[#8a96a6]">{profile.education.dates}</span></div></div>
          {(extra.achievements?.length || extra.languages?.length) ? <div className="mt-12 grid gap-8 border-t border-[#d9e0e8] pt-7 sm:grid-cols-2">{extra.achievements?.length ? <div><h3 className="text-sm font-semibold">Achievements</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#687588]">{extra.achievements.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{extra.languages?.length ? <div><h3 className="text-sm font-semibold">Languages</h3><p className="mt-3 text-sm text-[#687588]">{extra.languages.join(" · ")}</p></div> : null}</div> : null}
        </section>

        <section id="contact" className="py-20 sm:py-24"><SectionHeading eyebrow="04 / Contact">Let’s build something useful.</SectionHeading><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="max-w-sm text-base leading-7 text-[#687588]">{profile.availability}. If you have a thoughtful product or engineering problem, I’d like to hear about it.</p><div className="mt-7 flex items-center gap-2"><a href={`mailto:${profile.email}`} className="text-sm text-[#416b98] underline underline-offset-4">{profile.email}</a><button type="button" onClick={copyEmail} aria-label="Copy email address" className="p-1 text-[#416b98]">{copied ? <Check size={15} /> : <Copy size={15} />}</button></div><span role="status" className="mt-2 block min-h-4 text-xs text-[#416b98]">{copied ? "Copied" : status}</span></div><form onSubmit={contact} className="grid gap-5 sm:grid-cols-2"><label className="text-xs uppercase tracking-[.12em] text-[#748196]">Name<input id="name" name="name" required maxLength={100} className="mt-2 block w-full border-0 border-b border-[#cbd4df] bg-transparent px-0 py-2 text-sm normal-case tracking-normal outline-none focus:border-[#416b98]" /></label><label className="text-xs uppercase tracking-[.12em] text-[#748196]">Email<input id="email" name="email" type="email" required maxLength={160} className="mt-2 block w-full border-0 border-b border-[#cbd4df] bg-transparent px-0 py-2 text-sm normal-case tracking-normal outline-none focus:border-[#416b98]" /></label><label className="text-xs uppercase tracking-[.12em] text-[#748196] sm:col-span-2">Message<textarea id="message" name="message" required maxLength={2000} rows={4} className="mt-2 block w-full resize-y border border-[#cbd4df] bg-transparent p-3 text-sm normal-case tracking-normal outline-none focus:border-[#416b98]" /></label><button type="submit" className="bg-[#172335] px-5 py-3 text-xs font-semibold uppercase tracking-[.13em] text-white hover:bg-[#416b98] sm:col-span-2 sm:w-fit">Send message <ArrowUpRight className="ml-1 inline" size={14} /></button></form></div></section>
      </main>
      <footer className="border-t border-[#e1e6ec] px-6 py-7 text-sm text-[#8a96a6] lg:px-10"><div className="mx-auto flex max-w-6xl justify-between gap-4"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#about" className="hover:text-[#416b98]">Back to top ↑</a></div></footer>
    </div>
  );
}
