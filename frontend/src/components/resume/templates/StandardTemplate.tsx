import React from "react";
import { Resume } from "src/types/resume";

interface TemplateProps {
  resume: Resume;
}

export const StandardTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, customSections, sectionOrder } = resume;

  const renderSection = (key: string) => {
    switch (key) {
      case "summary":
        if (!summary) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-1 mb-2">Professional Summary</h3>
            <p className="text-sm leading-relaxed text-text-primary whitespace-pre-line">{summary}</p>
          </div>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-1 mb-3">Work Experience</h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <h4 className="text-sm font-bold text-text-primary">
                      {exp.title} <span className="font-normal text-text-secondary">at {exp.company}</span>
                    </h4>
                    <span className="text-xs text-text-secondary font-medium">
                      {exp.startDate} &mdash; {exp.isCurrent ? "Present" : exp.endDate || "Present"}
                      {exp.location && ` | ${exp.location}`}
                    </span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1">
                      {exp.bullets.filter(b => b.trim() !== "").map((bullet, idx) => (
                        <li key={idx} className="text-sm text-text-primary leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case "education":
        if (education.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-1 mb-3">Education</h3>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                  <div>
                    <h4 className="text-sm font-bold text-text-primary">{edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ""}</h4>
                    <span className="text-sm text-text-secondary">{edu.institution}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-text-secondary block font-medium">
                      {edu.startDate && `${edu.startDate} - `}{edu.endDate || "Present"}
                    </span>
                    {edu.gpa && <span className="text-xs text-text-secondary block">GPA: {edu.gpa}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "skills":
        if (skills.length === 0) return null;
        // Group by category if present
        const categories: { [key: string]: string[] } = {};
        const uncategorized: string[] = [];

        skills.forEach((sk) => {
          if (sk.category) {
            if (!categories[sk.category]) categories[sk.category] = [];
            categories[sk.category].push(sk.name);
          } else {
            uncategorized.push(sk.name);
          }
        });

        return (
          <div key={key} className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-1 mb-2">Skills</h3>
            <div className="space-y-2">
              {Object.entries(categories).map(([cat, list]) => (
                <div key={cat} className="text-sm">
                  <span className="font-bold text-text-primary">{cat}: </span>
                  <span className="text-text-secondary">{list.join(", ")}</span>
                </div>
              ))}
              {uncategorized.length > 0 && (
                <div className="text-sm">
                  {Object.keys(categories).length > 0 && <span className="font-bold text-text-primary">Other Skills: </span>}
                  <span className="text-text-secondary">{uncategorized.join(", ")}</span>
                </div>
              )}
            </div>
          </div>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-1 mb-3">Key Projects</h3>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <h4 className="text-sm font-bold text-text-primary flex items-center gap-1.5">
                      {proj.name}
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-xs font-normal text-accent hover:underline">
                          Link
                        </a>
                      )}
                    </h4>
                  </div>
                  <p className="text-sm text-text-primary mt-0.5 leading-relaxed">{proj.description}</p>
                  {proj.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1">
                      {proj.bullets.filter(b => b.trim() !== "").map((bullet, idx) => (
                        <li key={idx} className="text-sm text-text-primary leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case "certifications":
        if (certifications.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-1 mb-2">Certifications</h3>
            <ul className="list-disc list-inside ml-1 space-y-1 text-sm text-text-primary">
              {certifications.map((cert) => (
                <li key={cert.id} className="leading-relaxed">
                  <span className="font-semibold">{cert.name}</span> &mdash; {cert.issuer} {cert.dateEarned && `(${cert.dateEarned})`}
                </li>
              ))}
            </ul>
          </div>
        );

      case "languages":
        if (languages.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-1 mb-2">Languages</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-text-primary">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <span className="font-semibold">{lang.name}</span> <span className="text-text-secondary text-xs">({lang.proficiency})</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        // Render custom sections
        const customSec = customSections.find((sec) => sec.id === key);
        if (!customSec || !customSec.content) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-1 mb-2">{customSec.title}</h3>
            <p className="text-sm leading-relaxed text-text-primary whitespace-pre-line">{customSec.content}</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full bg-white text-slate-900 p-6 sm:p-10 font-sans shadow-sm rounded border border-border">
      {/* Header */}
      <div className="text-center border-b border-border pb-5 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 break-words max-w-full">{personalInfo.fullName || "Your Full Name"}</h1>
        {personalInfo.headline && (
          <h2 className="text-sm sm:text-base font-semibold text-accent uppercase tracking-wider mt-1 break-words max-w-full">{personalInfo.headline}</h2>
        )}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 mt-3 font-medium">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedInUrl && (
            <a href={personalInfo.linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              LinkedIn
            </a>
          )}
          {personalInfo.portfolioUrl && (
            <a href={personalInfo.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Portfolio
            </a>
          )}
        </div>
      </div>

      {/* Ordered Sections */}
      {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
    </div>
  );
};
