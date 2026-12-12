"use client";

import { useEffect, useState } from "react";
import { otherProjects, profile, projects, skills, t, type Lang } from "@/lib/content";

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("fr");

  // Langue : choix mémorisé, sinon celle du navigateur.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {}
    if (saved === "fr" || saved === "en") setLang(saved);
    else if (!navigator.language.toLowerCase().startsWith("fr")) setLang("en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  const tx = t[lang];
  const initials = profile.name.split(" ").map((p) => p[0]).join("");

  return (
    <>
      <header className="nav">
        <a href="#top" className="logo" aria-label={profile.name}>
          {initials}
        </a>
        <nav>
          <a href="#about">{tx.nav.about}</a>
          <a href="#projects">{tx.nav.projects}</a>
          <a href="#skills">{tx.nav.skills}</a>
          <a href="#contact">{tx.nav.contact}</a>
        </nav>
        <div className="lang" role="group" aria-label="Langue / Language">
          {(["fr", "en"] as const).map((l) => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="blob b1" aria-hidden />
          <div className="blob b2" aria-hidden />
          <div className="blob b3" aria-hidden />
          <span className="pill">
            <span className="dot" /> {tx.available}
          </span>
          <p className="hello">{tx.hello}</p>
          <h1>{profile.name}</h1>
          <p className="role">{tx.role}</p>
          <p className="intro">{tx.intro}</p>
          <div className="ctas">
            <a className="btn primary" href="#projects">{tx.ctaProjects}</a>
            <a className="btn" href="#contact">{tx.ctaContact}</a>
          </div>
        </section>

        <section id="about" className="section about">
          <h2><span className="hl sun">{tx.aboutTitle}</span></h2>
          <div className="about-grid">
            {tx.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2><span className="hl coral">{tx.projectsTitle}</span></h2>
          <p className="sub">{tx.projectsSub}</p>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.id} className={`project ${p.color}`}>
                <div className="project-head">
                  <h3>{p.title}</h3>
                  <p className="tagline">{p.tagline[lang]}</p>
                </div>
                <div className="stats">
                  {p.stats.map((s) => (
                    <div key={s.value} className="stat">
                      <strong>{s.value}</strong>
                      <span>{s.label[lang]}</span>
                    </div>
                  ))}
                </div>
                <p>{p.description[lang]}</p>
                <ul className="highlights">
                  {p.highlights[lang].map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {p.images && (
                  <div className="shots">
                    {p.images.map((img) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={img.src} src={img.src} alt={img.alt[lang]} loading="lazy" />
                    ))}
                  </div>
                )}
                <div className="stack" aria-label={tx.stackLabel}>
                  {p.stack.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
                <div className="links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                      {l.label[lang]} ↗
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <h3 className="other-title">{tx.otherTitle}</h3>
          <div className="others">
            {otherProjects.map((p) => (
              <article key={p.id} className="other">
                {p.image && (
                  <div className="other-visual">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image.src} alt={p.image.alt[lang]} loading="lazy" />
                  </div>
                )}
                <div className="other-body">
                  <div className="meta">
                    <span>{p.year[lang]}</span>
                    <span>{p.team[lang]}</span>
                  </div>
                  <h4>{p.title}</h4>
                  <p>{p.description[lang]}</p>
                  <p className="my-part">{p.myPart[lang]}</p>
                  <div className="stack">
                    {p.stack.map((s) => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <h2><span className="hl mint">{tx.skillsTitle}</span></h2>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.title.fr} className={`skill ${g.color}`}>
                <h3>{g.title[lang]}</h3>
                <div className="stack">
                  {g.items.map((i) => (
                    <span key={i} className="chip">{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>{tx.contactTitle}</h2>
          <p>{tx.contactText}</p>
          <div className="ctas">
            <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub · {profile.githubHandle}
            </a>
            {profile.linkedin && (
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} {profile.name} · {tx.footer}
      </footer>
    </>
  );
}
