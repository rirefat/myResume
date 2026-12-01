import { Fragment } from "react";
import type { ResumeData } from "@/data/resume";
import { ResumeBulletList } from "./ResumeBulletList";
import { ResumeSection } from "./ResumeSection";

interface ResumeDocumentProps {
  data: ResumeData;
}

export function ResumeDocument({ data }: ResumeDocumentProps) {
  return (
    <article className="resume-stack">
      {/* ==================== PAGE 1 ==================== */}
      <div className="resume-page resume-page-first">
        <header className="resume-header">
          <h1 id="resume-content" tabIndex={-1} className="resume-name">
            {data.name}
          </h1>
          <p className="resume-headline">
            {data.headline.split(" | ").map((part, index) => (
              <Fragment key={part}>
                {index > 0 && (
                  <span className="resume-headline-sep" aria-hidden="true">
                    {" "}
                    |{" "}
                  </span>
                )}
                <span>{part}</span>
              </Fragment>
            ))}
          </p>
          <p className="resume-contact">
            <span>{data.location}</span>
            <span className="resume-sep" aria-hidden="true">
              {" "}
              |{" "}
            </span>
            <a href={data.phoneHref} className="resume-contact-link">
              {data.phone}
            </a>
            <span className="resume-sep" aria-hidden="true">
              {" "}
              |{" "}
            </span>
            <a href={`mailto:${data.email}`} className="resume-contact-link">
              {data.email}
            </a>
          </p>
          <p className="resume-links">
            {data.links.map((link, index) => (
              <Fragment key={link.href}>
                {index > 0 && (
                  <span className="resume-sep" aria-hidden="true">
                    {" "}
                    |{" "}
                  </span>
                )}
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-primary-link"
                >
                  {link.label}
                </a>
              </Fragment>
            ))}
          </p>
        </header>

        <ResumeSection title="PROFESSIONAL SUMMARY">
          <p className="resume-paragraph">{data.summary}</p>
        </ResumeSection>

        <ResumeSection title="PROFESSIONAL EXPERIENCE">
          {data.experience.map((job) => (
            <div key={`${job.role}-${job.period}`} className="resume-entry">
              <h3 className="resume-entry-heading">
                <strong className="resume-bold">
                  {job.role} | {job.company}
                </strong>
                <span className="resume-regular"> | {job.period}</span>
              </h3>
              <ResumeBulletList items={job.highlights} />
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="TECHNICAL SKILLS">
          <ResumeBulletList
            items={data.technicalSkills.map((skill) => (
              <Fragment key={skill.category}>
                <strong className="resume-bold">{skill.category}:</strong>{" "}
                {skill.details}
              </Fragment>
            ))}
          />
        </ResumeSection>

        <ResumeSection title="MANAGEMENT SKILLS">
          <ResumeBulletList
            items={data.managementSkills.map((skill) => (
              <Fragment key={skill.category}>
                <strong className="resume-bold">{skill.category}:</strong>{" "}
                {skill.details}
              </Fragment>
            ))}
          />
        </ResumeSection>
      </div>

      {/* ==================== PAGE 2 ==================== */}
      <div className="resume-page resume-page-second">
        <ResumeSection title="SELECTED PROJECTS" className="resume-section-first">
          {data.projects.map((project) => (
            <div key={project.name} className="resume-entry">
              <h3 className="resume-entry-heading">
                <strong className="resume-bold">{project.name}</strong>{" "}
                <span className="resume-regular">{project.meta}</span>
              </h3>
              <ResumeBulletList items={project.highlights} />
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="EDUCATION">
          {data.education.map((edu) => (
            <p key={edu.degree} className="resume-paragraph">
              <strong className="resume-bold">{edu.degree}</strong> |{" "}
              {edu.institution} | {edu.period}
            </p>
          ))}
        </ResumeSection>

        <ResumeSection title="RESEARCH PUBLICATION">
          <div className="resume-publication">
            <h3 className="resume-publication-title">{data.publication.title}</h3>
            <p className="resume-publication-meta">
              {data.publication.venue} | DOI: {data.publication.doi}
            </p>
            <p className="resume-publication-meta">
              ResearchGate:{" "}
              <a
                href={data.publication.researchGateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-publication-link"
              >
                {data.publication.researchGateLabel}
              </a>
            </p>
            <ResumeBulletList items={data.publication.highlights} />
          </div>
        </ResumeSection>

        <ResumeSection title="LANGUAGES">
          <p className="resume-paragraph">{data.languages.join(" | ")}</p>
        </ResumeSection>
      </div>
    </article>
  );
}
