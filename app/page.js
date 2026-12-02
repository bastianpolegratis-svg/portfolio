import Nav from "./components/Nav";

// Replace the placeholder content below with your own
const projects = [
  {
    name: "Portfolio",
    desc: "My personal site, built with Next.js and deployed online.",
    tags: ["Next.js", "TypeScript", "CSS"],
    href: "https://github.com/your-username/portfolio",
  },
  {
    name: "Project two",
    desc: "A short description of what this project does and who it helps.",
    tags: ["React", "Node.js"],
    href: "https://github.com/your-username/project-two",
  },
  {
    name: "Project three",
    desc: "Another app you built for school or for fun.",
    tags: ["JavaScript", "MySQL"],
    href: "https://github.com/your-username/project-three",
  },
  {
    name: "Project four",
    desc: "Add as many projects as you like.",
    tags: ["Python"],
    href: "https://github.com/your-username/project-four",
  },
];

const skillGroups = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Python", "SQL"] },
  { title: "Frameworks", items: ["React", "Next.js", "Node.js"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Figma"] },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>Sebastian Polegratis</h1>
              <p className="role">BSIT student and aspiring developer</p>
              <p className="lead">
                I build apps and learn something new with every one. Currently
                studying at Holy Cross of Davao College.
              </p>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  View projects
                </a>
                <a className="btn" href="#contact">
                  Get in touch
                </a>
              </div>
            </div>
            <div className="avatar" aria-hidden="true">
              SP
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap split">
            <h2>About</h2>
            <div>
              <p>
                Welcome to my portfolio! I&rsquo;m a 19 year old BSIT student at
                Holy Cross of Davao College. I love building apps and learning
                new things, and I&rsquo;m looking for chances to grow as a
                developer through projects and internships.
              </p>
              <dl className="facts">
                <div>
                  <dt>School</dt>
                  <dd>Holy Cross of Davao College</dd>
                </div>
                <div>
                  <dt>Course</dt>
                  <dd>BS Information Technology</dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>Davao, Philippines</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="wrap">
            <h2>Projects</h2>
            <ul className="projects">
              {projects.map((p) => (
                <li key={p.name}>
                  <a href={p.href} className="project">
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <ul className="tags">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="wrap split">
            <h2>Skills</h2>
            <div className="skill-groups">
              {skillGroups.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <ul className="tags">
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap split">
            <h2>Contact</h2>
            <div>
              <p>
                Have a project, an internship, or just want to say hi? My inbox
                is open.
              </p>
              <p className="contact-links">
                <a href="mailto:you@example.com">you@example.com</a>
                <a href="https://github.com/your-username">GitHub</a>
                <a href="https://linkedin.com/in/your-username">LinkedIn</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
         <p>&copy; 2026 Sebastian Polegratis</p>
        </div>
      </footer>
    </>
  );
}