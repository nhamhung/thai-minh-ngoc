import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FiArrowDown, FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import portrait from "./assets/portrait.webp";
import { internships, navigation, projects, publications } from "./portfolio";
import { getEnabledSectionIds, useActiveSection } from "./utils/scroll";
import "./style.css";

const name = "Thai Minh Ngoc";
const sectionIds = getEnabledSectionIds(navigation);

function App() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#home" aria-label={name + " home"}>Thai Minh <span>Ngoc</span></a>
          <nav aria-label="Main navigation">
            {navigation.filter(({ enabled }) => enabled).map(({ id, label }) => (
              <a key={id} href={"#" + id} aria-current={id === activeSection ? "location" : undefined}>{label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="wrap hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="kicker">Student portfolio</p>
            <h1 id="hero-title">Thai Minh <em>Ngoc</em></h1>
            <p className="hero-interest">Economics, finance, and community work</p>
            <p className="hero-intro">My work spans research on Vietnam’s private sector, fundraising for clean-water projects, and sharing Vietnamese culture with audiences abroad.</p>
            <div className="hero-actions">
              <a className="button" href="#projects">Explore my work <FiArrowDown aria-hidden="true" /></a>
              <a className="text-link" href="#journal">Read my research <FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
          <div className="portrait-frame">
            <div className="portrait-inset">
              <img src={portrait} alt="Portrait of Thai Minh Ngoc" width="308" height="461" fetchPriority="high" />
            </div>
          </div>
        </section>

        <section id="about" className="about-panel" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <div>
              <h2 id="about-title">About me</h2>
              <p>At Singapore International School I studied AS Level and IGCSE subjects including business, sociology, and science. I placed in the top 5% of my cohort in AS Level Business and Sociology, IGCSE Business, and IGCSE Coordinated Science. In September 2025, I joined the Academy of Finance’s Tax and Customs Club as part of its 13th cohort.</p>
            </div>
            <dl className="metrics">
              <div><dt>Households supported by ECOVISION</dt><dd>70</dd></div>
              <div><dt>Raised by the Toucher Arts team</dt><dd>VND 110M</dd></div>
            </dl>
          </div>
        </section>

        <section className="wrap section" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Selected work</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={project.alt} width="720" height="480" loading="lazy" />
                <div className="project-copy">
                  <p className="entry-meta">{project.date}</p>
                  <h3>{project.title}</h3>
                  <p className="entry-role">{project.role}</p>
                  <p>{project.description}</p>
                  {project.link && <a className="text-link" href={project.link.href}>{project.link.label} <FiArrowUpRight aria-hidden="true" /></a>}
                </div>
              </article>
            ))}
          </div>
          <aside className="award">
            <p className="entry-meta">December 2025</p>
            <div>
              <h3>Honorable Mention, 11th National External Information Awards</h3>
              <p>Art Space (France) received the project award for Toucher Arts 2025.</p>
            </div>
          </aside>
        </section>

        <section className="research-panel" id="journal" aria-labelledby="research-title">
          <div className="wrap section research-grid">
            <div>
              <h2 id="research-title">Research &amp; publications</h2>
            </div>
            <div className="research-list">
              {publications.map((paper) => (
                <article key={paper.title} className="research-entry">
                  <time className="entry-meta" dateTime={paper.dateTime}>{paper.month}</time>
                  <h3>{paper.title}</h3>
                  <p className="entry-role">{paper.venue}</p>
                  <p>{paper.description}</p>
                  <dl className="publication-details">
                    <div><dt>Authors</dt><dd>{paper.authors}</dd></div>
                    <div><dt>Published in</dt><dd>{paper.publication}</dd></div>
                    <div><dt>Contribution</dt><dd>{paper.role}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section experience-grid" id="experience" aria-labelledby="experience-title">
          <div>
            <h2 id="experience-title">Experience</h2>
          </div>
          <div className="experience-list">
            {internships.map((job) => (
              <article className="experience-entry" key={job.company}>
                <h3>{job.company}</h3>
                <p className="entry-role">{job.title}</p>
                {job.description.map((item) => <p key={item}>{item}</p>)}
              </article>
            ))}
            <article className="experience-entry">
              <time className="entry-meta" dateTime="2024">2024</time>
              <h3>Outward Bound Vietnam</h3>
              <p className="entry-role">Group leader</p>
              <p>Coordinated a 20-member team that completed every route and checkpoint and earned the Best Team award.</p>
            </article>
            <article className="experience-entry">
              <time className="entry-meta" dateTime="2025-04">April 2025</time>
              <h3>Cultural Exchange Workshop on Brazil</h3>
              <p className="entry-role">Speaker</p>
              <p>Presented Brazilian culture to up to 300 participants online.</p>
            </article>
            <article className="experience-entry">
              <p className="entry-meta">2023–2025</p>
              <h3>Singapore International School Christmas Fair</h3>
              <p className="entry-role">Event planner and booth lead</p>
              <p>Led a booth that generated about VND 7 million in sales for charity.</p>
            </article>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>{name}</p>
          <a className="text-link" href="#home">Back to top <FiArrowUp aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Portfolio root element is missing.");

createRoot(root).render(<StrictMode><App /></StrictMode>);
