import { useEffect, useState } from "react";
import {
  ArrowUp, Check, ChevronDown, Copy, ExternalLink, FileText, Github,
  Linkedin, Mail, Menu, X, User,
} from "lucide-react";
import { about, education, experience, profile, projects, skills } from "./data";
import Notices from "./Notices";

const NAV = ["Experience", "Projects", "Education", "About", "Contact"];

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function Navbar({ showLinks }: { showLinks: boolean }) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4">
      <nav className="flex h-12 w-full max-w-2xl items-center justify-between rounded-full border border-white/10 bg-white/[0.06] px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
        <a href="#top" className="text-sm font-semibold lowercase tracking-tight">{profile.name.split(" ")[0]} <span className="text-zinc-500">✻</span></a>
        {showLinks && (
          <>
            <div className="hidden items-center gap-6 md:flex">
              {NAV.map((n) => {
                const on = active === n.toLowerCase();
                return (
                  <a key={n} href={`#${n.toLowerCase()}`}
                    className={`text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${on ? "text-white" : "text-zinc-500 hover:text-white"}`}>
                    {on && <span className="mr-1 text-[9px]">✦</span>}{n}
                  </a>
                );
              })}
            </div>
            <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="rounded-full p-1.5 text-zinc-300 md:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </>
        )}
      </nav>
      {showLinks && open && (
        <div className="mt-2 w-full max-w-2xl rounded-3xl border border-white/10 bg-black/70 px-6 py-3 backdrop-blur-2xl md:hidden">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}
              className={`block py-2.5 text-xs uppercase tracking-[0.18em] ${active === n.toLowerCase() ? "text-white" : "text-zinc-500"}`}>{n}</a>
          ))}
        </div>
      )}
    </header>
  );
}

function Marquee() {
  const row = Array.from({ length: 12 }, (_, i) => <span key={i}>PORTFOLIO ✦</span>);
  return (
    <div aria-hidden className="mt-24 overflow-hidden border-y border-white/10 py-3 text-[11px] tracking-[0.35em] text-zinc-600">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        <div className="flex gap-12 pr-12">{row}</div>
        <div className="flex gap-12 pr-12">{row}</div>
      </div>
    </div>
  );
}

function ResumeButton({ className }: { className: string }) {
  return profile.resumeUrl ? (
    <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className={className}><FileText size={16} /> Resume</a>
  ) : (
    <span className={`${className} cursor-not-allowed opacity-40`} title="Resume coming soon"><FileText size={16} /> Resume</span>
  );
}

function Hero() {
  const social = "rounded-full border border-white/15 p-2.5 text-zinc-300 transition-all duration-300 hover:bg-white/10 hover:text-white";
  return (
    <section id="top" className="relative mx-auto grid max-w-page items-center gap-16 px-6 pb-24 pt-16 sm:px-8 sm:pb-36 sm:pt-24 lg:grid-cols-[1.5fr_1fr]">
      <div className="pointer-events-none absolute inset-x-0 -top-14 h-96 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_65%)]" />
      <div className="relative">
        <h1 className="text-6xl font-bold lowercase leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl" aria-label={profile.name}>
          <span className="block animate-rise">{profile.name.split(" ")[0]}</span>
          <span className="block animate-rise [animation-delay:120ms]"><span className="text-zinc-600">✻</span> {profile.name.split(" ").slice(1).join(" ")}</span>
        </h1>
        <p className="mt-6 animate-rise [animation-delay:250ms] text-2xl font-medium tracking-tight text-zinc-300 sm:text-3xl">{profile.role}</p>
        <p className="mt-5 max-w-xl animate-rise [animation-delay:350ms] text-lg leading-relaxed text-zinc-400">{profile.bio}</p>
        <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:450ms]">
          <a href="#projects" className="btn-primary">View projects</a>
          <a href={`mailto:${profile.email}`} className="btn-outline">Email me</a>
          <ResumeButton className="btn-outline" />
        </div>
        <div className="mt-8 flex animate-rise gap-3 [animation-delay:520ms]">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={social}><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={social}><Linkedin size={18} /></a>
        </div>
      </div>
      <div className="relative mx-auto flex w-full max-w-[260px] animate-rise flex-col gap-4 [animation-delay:600ms]">
        <div className="card flex aspect-square items-center justify-center overflow-hidden">
          {profile.photoUrl ? (
            <img src={profile.photoUrl} alt={profile.name} className="h-full w-full object-cover" />
          ) : (
            <User size={72} strokeWidth={1.25} className="text-zinc-600" aria-label="Profile photo placeholder" />
          )}
        </div>
        <dl className="card space-y-3 p-5 text-xs">
          {[["Currently", profile.currently], ["Studying", profile.studying], ["Graduating", profile.graduating]].map(([k, v]) => (
            <div key={k}><dt className="text-zinc-500">{k}</dt><dd className="mt-0.5 text-sm text-zinc-200">{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="h2">Experience</h2>
      <div className="space-y-8">
        {experience.map((e) => (
          <article key={e.company} className="card p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{e.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{e.company}</p>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-end">
                <span className="rounded-full border border-white/5 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-400">{e.date}</span>
                <span className="rounded-full border border-white/5 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-400">{e.location}</span>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-zinc-400">{e.summary}</p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-400">
              {e.bullets.map((b) => <li key={b} className="flex items-start"><span className="mr-3 mt-0.5 text-white">•</span>{b}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">{e.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Notes({ notes }: { notes: string[][] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-8 border-t border-white/10 pt-5">
      <button onClick={() => setOpen(!open)} aria-expanded={open}
        className="flex w-full items-center justify-between text-sm font-medium text-zinc-200 transition-colors hover:text-white">
        Engineering notes <ChevronDown size={18} className={`text-zinc-500 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-all duration-500 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="mt-4 divide-y divide-white/10">
            {notes.map(([h, t]) => (
              <div key={h} className="py-4 first:pt-0 last:pb-0">
                <h4 className="text-sm font-medium text-zinc-200">{h}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="h2">Projects</h2>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="card flex flex-col p-8 sm:p-10">
            <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-1 text-sm text-zinc-500">{p.subtitle}</p>
            <p className="mt-6 text-sm leading-relaxed text-zinc-400">{p.description}</p>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-400">
              {p.features.map((f) => <li key={f} className="flex items-start"><span className="mr-3 mt-0.5 text-white">•</span>{f}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary"><ExternalLink size={15} /> Live demo</a>
              <a href={p.source} target="_blank" rel="noreferrer" className="btn-outline"><Github size={15} /> Source</a>
            </div>
            <Notes notes={p.notes} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  const list = (rows: string[][]) => (
    <ul className="divide-y divide-white/10">
      {rows.map(([code, name]) => (
        <li key={code} className="flex gap-4 py-3.5 text-sm"><span className="w-24 shrink-0 font-medium text-white">{code}</span><span className="text-zinc-400">{name}</span></li>
      ))}
    </ul>
  );
  return (
    <section id="education" className="section">
      <h2 className="h2">Education</h2>
      <div className="card p-8 sm:p-10">
        <h3 className="text-xl font-semibold tracking-tight">{education.degree}</h3>
        <p className="mt-1 text-sm text-zinc-400">{education.school}</p>
        <p className="mt-4 text-xs text-zinc-500">Expected graduation: {education.graduation}</p>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="card p-8 sm:p-10"><h3 className="mb-3 text-lg font-semibold tracking-tight">Relevant coursework</h3>{list(education.coursework)}</div>
        <div className="card self-start p-8 sm:p-10"><h3 className="mb-3 text-lg font-semibold tracking-tight">In progress</h3>{list(education.inProgress)}</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2 className="h2">About</h2>
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="max-w-prose space-y-6 text-lg leading-relaxed text-zinc-400">{about.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="card self-start p-8 sm:p-10">
          <h3 className="text-lg font-semibold tracking-tight">Skills</h3>
          <div className="mt-6 divide-y divide-white/10">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="py-5 first:pt-0 last:pb-0">
                <h4 className="mb-3 text-xs font-medium text-zinc-500">{group}</h4>
                <div className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };
  const Ext = <ExternalLink size={15} className="text-zinc-500" />;
  return (
    <section id="contact" className="section">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="h2">Contact</h2>
          <p className="max-w-md text-2xl font-medium leading-snug tracking-tight text-zinc-300">The best way to reach me is email.</p>
        </div>
        <div className="space-y-3">
          <div className="pill-row">
            <span className="flex min-w-0 items-center gap-3"><Mail size={18} className="shrink-0 text-zinc-400" /><span className="truncate">{profile.email}</span></span>
            <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-black transition-colors hover:bg-zinc-200">
              {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
            </button>
          </div>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="pill-row"><span className="flex items-center gap-3"><Linkedin size={18} className="text-zinc-400" /> LinkedIn</span>{Ext}</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="pill-row"><span className="flex items-center gap-3"><Github size={18} className="text-zinc-400" /> GitHub</span>{Ext}</a>
          {profile.resumeUrl ? (
            <a href={profile.resumeUrl} download className="pill-row"><span className="flex items-center gap-3"><FileText size={18} className="text-zinc-400" /> Resume (PDF)</span>{Ext}</a>
          ) : (
            <div className="pill-row opacity-50"><span className="flex items-center gap-3"><FileText size={18} className="text-zinc-400" /> Resume (PDF)</span><span className="text-xs text-zinc-500">Coming soon</span></div>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-6 py-10 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>{profile.name}, 2026. Built with React, TypeScript, and Vite.</p>
        <div className="flex gap-6">
          <a href="#/notices" className="transition-colors hover:text-white">Third-party notices</a>
          <a href="#top" className="inline-flex items-center gap-1 transition-colors hover:text-white">Back to top <ArrowUp size={13} /></a>
        </div>
      </div>
    </footer>
  );
}

const isNotices = () => window.location.hash === "#/notices";

export default function App() {
  const [notices, setNotices] = useState(isNotices());
  useEffect(() => {
    const onHash = () => setNotices(isNotices());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    // Spotlight on cards follows the cursor
    const move = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  useEffect(() => {
    // Sections fade and de-blur into view once
    if (notices || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll<HTMLElement>("section.section > *");
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add("in");
      obs.unobserve(el);
      setTimeout(() => el.classList.remove("reveal", "in"), 1100);
    }), { threshold: 0.1 });
    els.forEach((el) => { el.classList.add("reveal"); obs.observe(el); });
    return () => obs.disconnect();
  }, [notices]);
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const el = !notices && id ? document.getElementById(id) : null;
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }, [notices]);

  return (
    <>
      <Navbar showLinks={!notices} />
      {notices ? <Notices /> : (
        <main>
          <Marquee />
          <Hero />
          <Experience />
          <Projects />
          <Education />
          <About />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  );
}
