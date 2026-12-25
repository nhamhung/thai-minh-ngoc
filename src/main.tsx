import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FiArrowDown, FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import portrait from "./assets/portrait.webp";
import { workExperience, navigation, projects, publications } from "./portfolio";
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
            <p className="kicker">VinUniversity · College of Arts and Sciences</p>
            <h1 id="hero-title">Thai Minh <em>Ngoc</em></h1>
            <p className="hero-interest">Student leadership and community fundraising</p>
            <p className="hero-intro">I’m a VinUniversity undergraduate. I’ve pitched clean water projects to sponsors in Vietnam, sold souvenirs for charity in France and researched how private businesses contribute to Vietnam’s economy.</p>
            <div className="hero-actions">
              <a className="button" href="#projects">Explore my work <FiArrowDown aria-hidden="true" /></a>
              <a className="text-link" href={import.meta.env.BASE_URL + "Thai_Minh_Ngoc_CV.pdf"} download>Download CV (PDF) <FiArrowDown aria-hidden="true" /></a>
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
              <p>I started my undergraduate studies at VinUniversity’s College of Arts and Sciences in 2026. At Singapore International School, I ranked at the top of my cohort in Business and earned an A in Sociology and a B in Economics.</p>
              <p>At VinUniversity, I want to help students organise events that bring classmates together and raise money for local causes.</p>
            </div>
            <dl className="metrics">
              <div><dt>Raised for clean water with FreshFlow</dt><dd>VND 45M</dd></div>
              <div><dt>Net profit for charity at the Christmas Fair</dt><dd>VND 7M</dd></div>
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
            <div className="skills">
              <h3>Skills and languages</h3>
              <p>Sponsorship proposals, partnership development, negotiation, team leadership and event planning.</p>
              <p><strong>Tools</strong> · Microsoft Excel, Google Sheets and Canva</p>
              <p><strong>IELTS</strong> · 7.5 overall, 8.5 in Listening</p>
            </div>
          </div>
          <div className="experience-list">
            {workExperience.map((job) => (
              <article className="experience-entry" key={job.company}>
                <p className="entry-meta">{job.period}</p>
                <h3>{job.company}</h3>
                <p className="entry-role">{job.title}</p>
                {job.description.map((item) => <p key={item}>{item}</p>)}
              </article>
            ))}
            <article className="experience-entry">
              <time className="entry-meta" dateTime="2025-09">September 2025</time>
              <h3>Academy of Finance</h3>
              <p className="entry-role">Tax and Customs Club · 13th cohort</p>
            </article>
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
