import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { profile } from "@/content/profile";

/* CV-style one-page portfolio.
   Desktop: horizontal two-column sheet that fits the viewport (no scroll).
   Mobile: single stacked column in the same order as the reference CV. */

const SELECTED_PROJECT_IDS = [
  "local-knowledgeos",
  "budget-aware-peft",
  "text-transcription",
  "allo-inventory",
  "url-shortener",
  "healthsync-simulator",
] as const;

/* Repository activity years (GitHub updatedAt), shown in the date gutter. */
const PROJECT_YEARS: Record<string, string> = {
  "local-knowledgeos": "2026",
  "budget-aware-peft": "2026",
  "text-transcription": "2026",
  "allo-inventory": "2026",
  "url-shortener": "2026",
  "healthsync-simulator": "2025",
};

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="text-[clamp(11px,1.7vh,15px)] font-bold tracking-[0.08em] text-neutral-900 uppercase">
      {children}
    </h2>
  );
}

export default function Portfolio() {
  const projects = SELECTED_PROJECT_IDS.map((id) =>
    profile.projects.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const education = profile.educationHistory ?? [profile.education];

  return (
    <div className="min-h-dvh bg-[#e8e6e1] lg:h-dvh lg:overflow-hidden">
      <main className="mx-auto flex min-h-dvh w-full max-w-[1680px] flex-col bg-white px-5 py-6 shadow-[0_0_40px_rgba(0,0,0,0.08)] sm:px-10 lg:h-full lg:min-h-0 lg:px-[4vw] lg:py-[2.4vh]">
        <div className="grid flex-1 gap-10 lg:min-h-0 lg:grid-cols-[29%_1fr] lg:gap-[3.5vw]">
          {/* ------------ Left column: identity, contact, skills ------------ */}
          <aside className="flex min-w-0 flex-col lg:overflow-hidden">
            <p className="text-[clamp(10px,1.4vh,13px)] font-bold tracking-[0.14em] text-neutral-900 uppercase">
              Curriculum Vitae
            </p>
            <h1 className="mt-[0.6vh] pl-[10%] text-[clamp(20px,3.4vh,34px)] leading-tight font-medium text-[#8f8438]">
              {profile.name}
            </h1>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.jpg"
              alt={`Portrait of ${profile.name}`}
              className="mt-[1.6vh] aspect-[4/3] w-[min(58%,210px)] self-center object-cover object-[50%_18%] grayscale"
            />

            <div className="mt-[1.4vh] space-y-0.5 text-center text-[clamp(10.5px,1.45vh,13px)] leading-relaxed text-neutral-500">
              <p>{profile.location}</p>
              {profile.phone ? <p>{profile.phone}</p> : null}
              <p>
                <a href={`mailto:${profile.email}`} className="hover:text-neutral-800 hover:underline">
                  {profile.email}
                </a>
              </p>
            </div>

            <div className="mt-[3vh]">
              <SectionHeading>Connect</SectionHeading>
              <div className="mt-[1vh] space-y-[1.4vh] text-[clamp(10.5px,1.5vh,13px)]">
                <div>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-neutral-800 hover:underline"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden /> GitHub
                  </a>
                  <p className="text-neutral-500">github.com/venkatkollu</p>
                </div>
                <div>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-neutral-800 hover:underline"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden /> LinkedIn
                  </a>
                  <p className="text-neutral-500">linkedin.com/in/kolluvenkat</p>
                </div>
                <div>
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-neutral-800 hover:underline"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden /> Instagram
                  </a>
                  <p className="text-neutral-500">@ft.kollu</p>
                </div>
              </div>
            </div>

            <div className="mt-[3vh] lg:mt-auto lg:pt-[2vh]">
              <SectionHeading>Professional Skills</SectionHeading>
              <ul className="mt-[1vh] space-y-[0.7vh] text-[clamp(10.5px,1.5vh,13px)] leading-snug text-neutral-500">
                {profile.skills.map((s) => (
                  <li key={s.category}>
                    <span className="font-semibold text-neutral-700">{s.category}</span>{" "}
                    {s.items.join(", ")}
                  </li>
                ))}
                {profile.languages ? (
                  <li>
                    <span className="font-semibold text-neutral-700">Languages</span>{" "}
                    {profile.languages.join(", ")}
                  </li>
                ) : null}
              </ul>
            </div>
          </aside>

          {/* ------------ Right column: education, projects, honors ------------ */}
          <section className="flex min-w-0 flex-col lg:overflow-hidden">
            <SectionHeading>Education</SectionHeading>
            <div className="mt-[1vh] space-y-[1.1vh]">
              {education.map((e) => (
                <div key={e.degree} className="grid grid-cols-[80px_1fr] gap-3 sm:grid-cols-[110px_1fr]">
                  <p className="text-[clamp(9.5px,1.3vh,11.5px)] leading-snug text-neutral-500">{e.dates}</p>
                  <div className="min-w-0">
                    <h3 className="text-[clamp(11.5px,1.7vh,14.5px)] font-semibold text-neutral-900">
                      {e.degree} <span className="font-normal text-neutral-500">· {e.grade}</span>
                    </h3>
                    <p className="text-[clamp(10.5px,1.5vh,13px)] text-neutral-500">{e.school}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-[1.9vh]">
              <SectionHeading>Selected Project Experience</SectionHeading>
              <div className="mt-[1vh] space-y-[1.15vh]">
                {projects.map((p) => (
                  <div key={p.id} className="grid grid-cols-[80px_1fr] gap-3 sm:grid-cols-[110px_1fr]">
                    <p className="text-[clamp(9.5px,1.3vh,11.5px)] leading-snug text-neutral-500">
                      {PROJECT_YEARS[p.id] ?? ""}
                    </p>
                    <div className="min-w-0">
                      <h3 className="text-[clamp(11.5px,1.7vh,14.5px)] font-semibold text-neutral-900">
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-baseline gap-1 hover:underline"
                        >
                          {p.title}
                          <ArrowUpRight className="h-3 w-3 shrink-0 translate-y-px text-neutral-400" aria-hidden />
                        </a>{" "}
                        <span className="text-[clamp(9.5px,1.3vh,11px)] font-medium tracking-[0.06em] text-neutral-400 uppercase">
                          {p.category}
                        </span>
                      </h3>
                      <p className="text-[clamp(10.5px,1.5vh,13px)] leading-snug text-neutral-500">
                        {p.description}
                      </p>
                      <p className="mt-0.5 text-[clamp(9px,1.25vh,11px)] tracking-[0.04em] text-neutral-400 uppercase">
                        {p.tech.join(" · ")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {profile.achievements ? (
              <div className="mt-[1.9vh]">
                <SectionHeading>Honors &amp; Achievements</SectionHeading>
                <ul className="mt-[1vh] space-y-[0.9vh]">
                  {profile.achievements.map((a) => (
                    <li
                      key={a}
                      className="grid grid-cols-[80px_1fr] gap-3 text-[clamp(10.5px,1.5vh,13px)] leading-snug text-neutral-600 sm:grid-cols-[110px_1fr]"
                    >
                      <span aria-hidden className="text-neutral-300">—</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <footer className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-neutral-200 pt-[1.4vh] text-[clamp(10px,1.4vh,12px)] text-neutral-500 lg:mt-[2.2vh]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
                {profile.availability}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-neutral-700 hover:underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden /> {profile.email}
              </a>
              <span className="hidden sm:inline">Interests: {(profile.interests ?? []).join(" · ")}</span>
            </footer>
          </section>
        </div>
      </main>
    </div>
  );
}
