import { Link } from "react-router-dom";
import { HeroLinks } from "../components/HeroLinks";
import { Reveal } from "../components/Reveal";
import { StoryCard } from "../components/StoryCard";
import { TextReveal } from "../components/TextReveal";
import {
  RESUME_VIEW,
  aboutIntro,
  certificates,
  experience,
  projects,
  skills,
} from "../data/content";

export function HomePage() {
  return (
    <main>
      <section className="hero" id="top">
        <Reveal>
          <div className="hero-top-row">
            <p className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              Open to opportunities
            </p>
            <HeroLinks />
          </div>
          <div className="hero-copy">
            <p className="hero-hello">Hello</p>
            <TextReveal text="I am Sanket" as="h1" />
            <p className="hero-role">Full-Stack + Applied AI Engineer</p>
            <p className="hero-lede">
              Applied AI engineer who ships agentic systems into real products —
              LangGraph pipelines, retrieval, and human-in-the-loop review,
              backed by full-stack work across CRM platforms and 3D solar tools.
            </p>
            <div className="hero-actions">
              <a
                className="btn-resume"
                href={RESUME_VIEW}
                target="_blank"
                rel="noopener noreferrer"
              >
                View resume
              </a>
              <Link className="btn-connect" to="/contact">
                <span className="connect-dot" aria-hidden="true" />
                Contact me
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section" id="about">
        <Reveal>
          <p className="section-label">// About me</p>
          <TextReveal text="The person behind the code" as="h2" />
          <p className="hero-lede about-lede">{aboutIntro}</p>
        </Reveal>
      </section>

      <section className="section" id="experience">
        <Reveal>
          <p className="section-label">// Experience</p>
          <TextReveal text="Where I build and ship" as="h2" />
          <article className="exp-card">
            <div className="exp-index">{experience.index}</div>
            <div className="exp-body">
              <div className="exp-head">
                <div>
                  <p className="exp-company">{experience.company}</p>
                  <h3>{experience.role}</h3>
                </div>
                <p className="exp-date">{experience.date}</p>
              </div>
              <div className="tag-row">
                {experience.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p className="exp-highlight">{experience.highlight}</p>
              <ul>
                {experience.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </section>

      <section className="section" id="projects">
        <Reveal>
          <p className="section-label">// Featured works</p>
          <TextReveal text="Projects that taught me the most" as="h2" />
        </Reveal>
        <div className="story-list">
          {projects.map((project, index) => (
            <StoryCard key={project.title} index={index} {...project} />
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <Reveal>
          <p className="section-label">// Stack</p>
          <TextReveal text="Where I’m good" as="h2" />
          <div className="stack-grid">
            {skills.map((skill) => (
              <div className="stack-card" key={skill.title}>
                <h3>{skill.title}</h3>
                <p>{skill.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section" id="education">
        <Reveal>
          <p className="section-label">// Education</p>
          <TextReveal text="Academic foundation" as="h2" />
          <article className="edu-card">
            <div>
              <h3>B.Tech · Electronics &amp; Computer Engineering</h3>
              <p>
                SSVPS B.S. Deore College of Engineering · Dhule, Maharashtra
              </p>
            </div>
            <p className="edu-date">2024 – Present · Expected May 2028</p>
          </article>
        </Reveal>
      </section>

      <section className="section" id="certificates">
        <Reveal>
          <p className="section-label">// Certificates</p>
          <TextReveal text="Verified credentials" as="h2" />
          <div className="cert-grid">
            {certificates.map((cert) => (
              <a
                className="cert-card"
                key={cert.href}
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <p className="cert-org">{cert.org}</p>
                <h3>{cert.title}</h3>
                <p className="cert-meta">{cert.meta}</p>
                <span className="cert-cta">View certificate →</span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
