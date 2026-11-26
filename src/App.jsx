import { useEffect, useRef, useState } from "react";
import { profile, skills, projects, education, certificates, journey, languages } from "./data.js";

/* ---------- Animated starfield ---------- */
function Starfield() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let raf;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: 220 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.3,
        s: Math.random() * 0.4 + 0.1,
        o: Math.random() * 0.7 + 0.3,
      }));
    };
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const st of stars) {
        st.o += (Math.random() - 0.5) * 0.04;
        st.o = Math.max(0.15, Math.min(1, st.o));
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(190, 220, 255, ${st.o})`;
        ctx.fill();
        st.y += st.s;
        if (st.y > canvas.height) st.y = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    resize();
    tick();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}

function SectionHeading({ kicker, title, sub }) {
  return (
    <div className="section-head">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [typed, setTyped] = useState("");
  const roles = ["Front-End Developer", "React Learner", "Future Full-Stack Developer", "SMIT Student"];
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const word = roles[roleIdx];
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(word.slice(0, i));
      if (i >= word.length) {
        clearInterval(t);
        setTimeout(() => setRoleIdx((r) => (r + 1) % roles.length), 1800);
      }
    }, 70);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleIdx]);

  const groups = ["All", ...new Set(skills.map((s) => s.group))];
  const shownSkills = filter === "All" ? skills : skills.filter((s) => s.group === filter);

  return (
    <div className="universe">
      <Starfield />
      <div className="nebula nebula-1" />
      <div className="nebula nebula-2" />
      <div className="nebula nebula-3" />

      <header className="nav">
        <a href="#top" className="logo">✦ <span>HM</span>.dev</a>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">☰</button>
        <nav className={menuOpen ? "open" : ""}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="nav-cta" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="orbit orbit-1"><span>⚛️</span></div>
        <div className="orbit orbit-2"><span>💻</span></div>
        <div className="orbit orbit-3"><span>🚀</span></div>
        <p className="hero-eyebrow">✦ &nbsp;Hello, Universe — I am</p>
        <h1>Hassaan<br /><span className="gradient-text">Mahmood</span></h1>
        <p className="hero-role">{typed}<span className="caret">|</span></p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">Explore My Universe ↓</a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Hire Me ✉</a>
        </div>
        <div className="hero-meta">
          <span>📍 {profile.city}</span>
          <span>🎓 SMIT — Web &amp; App Development</span>
          <span>🎯 Open to Internships</span>
        </div>
        <div className="stats">
          {profile.stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section">
        <SectionHeading kicker="01 — About" title="A developer in orbit" sub="Learning by building, every single day." />
        <div className="about-grid">
          <div className="glass about-card">
            <div className="avatar">HM</div>
            <h3>{profile.name}</h3>
            <p className="muted">{profile.title}</p>
            <p>{profile.summary}</p>
            <div className="chips">
              {languages.map((l) => <span key={l} className="chip">{l}</span>)}
            </div>
          </div>
          <div className="glass about-card">
            <h3>🌍 At a glance</h3>
            <ul className="facts">
              <li><b>Based in</b> {profile.location}</li>
              <li><b>Email</b> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><b>Phone</b> <a href="tel:+923190459182">{profile.phone}</a></li>
              <li><b>GitHub</b> <a href={profile.github} target="_blank" rel="noreferrer">{profile.githubHandle}</a></li>
              <li><b>LinkedIn</b> <a href={profile.linkedin} target="_blank" rel="noreferrer">hassaan-mahmood007</a></li>
              <li><b>Goal</b> Junior / Internship React Developer role</li>
            </ul>
            <h3 className="mt">🚀 My journey</h3>
            <div className="timeline">
              {journey.map((j) => (
                <div className="timeline-item" key={j.title}>
                  <span className="timeline-dot" />
                  <div><b>{j.day} — {j.title}</b><p>{j.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <SectionHeading kicker="02 — Skills" title="My constellation of skills" sub="From the CV and GitHub — the stack I actually build with." />
        <div className="filters">
          {groups.map((g) => (
            <button key={g} className={filter === g ? "filter active" : "filter"} onClick={() => setFilter(g)}>{g}</button>
          ))}
        </div>
        <div className="skills-grid">
          {shownSkills.map((s) => (
            <div className="glass skill-card" key={s.name}>
              <div className="skill-top"><span className="skill-icon">{s.icon}</span><b>{s.name}</b><span className="skill-pct">{s.level}%</span></div>
              <div className="bar"><div className="bar-fill" style={{ width: `${s.level}%` }} /></div>
              <span className="skill-group">{s.group}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <SectionHeading kicker="03 — Projects" title="Worlds I have built" sub="Real projects from GitHub and the CV — every one live or open-source." />
        <div className="projects-grid">
          {projects.map((p) => (
            <article className={`glass project-card ${p.featured ? "featured" : ""}`} key={p.name}>
              <div className="project-emoji">{p.emoji}</div>
              {p.featured && <span className="badge">★ Featured</span>}
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="chips">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              <div className="project-links">
                <a href={p.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
                {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live Demo ↗</a>}
              </div>
            </article>
          ))}
        </div>
        <p className="center muted">+ 40 more repositories on <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></p>
      </section>

      <section id="education" className="section">
        <SectionHeading kicker="04 — Education" title="Where I learned" />
        <div className="edu-grid">
          {education.map((e) => (
            <div className="glass edu-card" key={e.title}>
              <span className="edu-period">{e.period}</span>
              <h3>{e.title}</h3>
              <p className="muted">{e.org} • {e.place}</p>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>
        <h3 className="center mt">🏆 Certificates</h3>
        <div className="certs">
          {certificates.map((c) => (
            <div className="glass cert" key={c.title}>
              <b>{c.title}</b><span>{c.org} — {c.year}</span><span className="badge">{c.status}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <SectionHeading kicker="05 — Contact" title="Let's build something amazing" sub="Open to junior / internship roles — my inbox is always open." />
        <div className="contact-grid">
          <div className="glass contact-card">
            <p>📧 <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p>📱 <a href="tel:+923190459182">{profile.phone}</a></p>
            <p>📍 {profile.location}</p>
            <p>💼 <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> &nbsp;•&nbsp; <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
          </div>
          <form className="glass contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input required placeholder="Your name" aria-label="Your name" />
            <input required type="email" placeholder="Your email" aria-label="Your email" />
            <textarea required rows="4" placeholder="Your message…" aria-label="Your message" />
            <button className="btn btn-primary" type="submit">Send Message 🚀</button>
            {sent && <p className="sent">Thanks! Your message is ready — please also email me directly at {profile.email}.</p>}
          </form>
        </div>
      </section>

      <footer>
        <p>© 2026 Hassaan Mahmood — Built with React + Vite, somewhere in the universe. ✨</p>
        <p className="muted">GitHub: {profile.githubHandle} • Karachi, Pakistan</p>
      </footer>
    </div>
  );
}
