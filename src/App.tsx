import { useState } from "react";
import { ArrowUpRight, ArrowDown, ArrowUp, Menu, X, Plus } from "lucide-react";
import { projects } from "./data/projects";
import { profile } from "./data/profile";
import { skillCategories } from "./data/skills";
import { certifications } from "./data/certifications";
import { navItems, socialLinks } from "./data/navigation";
import { aboutParagraphs } from "./data/about";
import { ContactForm } from "./components/contact/ContactForm";

function Sculpture() {
  return (
    <svg className="sculpture" aria-hidden="true" viewBox="0 0 520 480">
      <circle cx="284" cy="217" r="188" fill="var(--accent)" />
      <g stroke="currentColor" fill="none" strokeWidth="1.65">
        {Array.from({ length: 98 }, (_, i) => {
          const a = (i * Math.PI) / 98;
          return (
            <ellipse
              key={i}
              cx={250 + 55 * Math.sin(2 * a)}
              cy={247 + 32 * Math.cos(2 * a)}
              rx={222 - 28 * Math.sin(4 * a)}
              ry={76 + 24 * Math.cos(4 * a)}
              transform={"rotate(" + ((i * 180) / 98 - 30) + " 250 247)"}
            />
          );
        })}
      </g>
    </svg>
  );
}

function Work() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  return (
    <section id="projects">
      <h2>
        Selected work<sup>({projects.length})</sup>
      </h2>
      <div className="work">
        <div className="list">
          {projects.map((p, i) => (
            <button
              key={p.id}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {p.title}
              <ArrowUpRight size={20} />
            </button>
          ))}
        </div>
        <article key={project.id} aria-live="polite">
          <small>{project.statusLabel}</small>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {project.caveat && (
            <p>
              <strong>{project.caveat}</strong>
            </p>
          )}
          <div className="tags">
            {project.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {!!project.features.length && (
            <details>
              <summary>
                Features <Plus size={18} />
              </summary>
              <ul>
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </details>
          )}
          <div className="actions">
            {project.liveUrl && (
              <a className="cta" href={project.liveUrl}>
                Live demo <ArrowUpRight />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl}>
                GitHub <ArrowUpRight />
              </a>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          AY<span>.</span>
        </a>
        <nav id="links" className={open ? "opened" : ""}>
          {["Projects", "About", "Skills", "Education", "Certifications"].map(
            (label) => (
              <a
                key={label}
                href={navItems.find((n) => n.label === label)?.href}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ),
          )}
        </nav>
        <a className="talk" href="#contact" onClick={() => setOpen(false)}>
          Get in touch <ArrowUpRight size={18} />
        </a>
        <button
          className="toggle"
          aria-label="Toggle navigation"
          aria-controls="links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main id="main-content">
        <section id="home">
          <div>
            <small>AI / ML &nbsp; + &nbsp; Web development</small>
            <h1>
              Anil
              <br />
              Yalamati<span>.</span>
            </h1>
            <p>
              I'm a computer science student building web apps and exploring
              machine learning through hands-on projects.
            </p>
            <div className="actions">
              <a className="cta" href="#projects">
                View work <ArrowDown />
              </a>
              <a href={profile.github}>
                GitHub <ArrowUpRight />
              </a>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} download>
                  Résumé
                </a>
              )}
            </div>
          </div>
          <Sculpture />
        </section>
        <Work />
        <section id="about" className="split">
          <h2>About me</h2>
          <div>
            {aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
        <section id="skills" className="split">
          <h2>Skills</h2>
          <div>
            {skillCategories.map((c) => (
              <div key={c.title} className="row">
                <strong>{c.title}</strong>
                <p>{c.skills.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="education" className="split">
          <h2>Education</h2>
          <div>
            <small>{profile.education.status}</small>
            <h3>{profile.education.institution}</h3>
            <p>
              {profile.education.degree} · {profile.education.field}
            </p>
          </div>
        </section>
        <section id="certifications">
          <h2>Certifications</h2>
          <div className="gallery">
            {certifications.map((c) => (
              <div key={c.id}>
                <a href={c.image} target="_blank" rel="noreferrer">
                  <img src={c.image} alt={c.imageAlt} loading="lazy" />
                  <strong>
                    {c.id === "sih-2026-winner"
                      ? "Smart India Hackathon 2026 – Internal Winner"
                      : c.title}{" "}
                    <ArrowUpRight size={18} />
                  </strong>
                </a>
                <p>{c.issuer}</p>
                <details>
                  <summary>
                    Details <Plus size={18} />
                  </summary>
                  {c.details.map((d) => (
                    <p key={d.label}>
                      {d.label} · {d.value}
                    </p>
                  ))}
                </details>
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className="split">
          <div>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            <div className="actions">
              {socialLinks.slice(0, 2).map((s) => (
                <a key={s.href} href={s.href}>
                  {s.label}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer>
        © {new Date().getFullYear()} {profile.name}
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
