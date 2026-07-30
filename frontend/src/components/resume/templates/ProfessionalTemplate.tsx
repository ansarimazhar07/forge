import React from "react";
import { Resume } from "src/types/resume";

interface TemplateProps {
  resume: Resume;
}

export const ProfessionalTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, customSections, sectionOrder } = resume;

  const renderSection = (key: string) => {
    switch (key) {
      case "summary":
        if (!summary) return null;
        return (
          <div key={key} className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-0.5 mb-1.5">Executive Summary</h3>
            <p className="text-xs leading-relaxed text-slate-800 whitespace-pre-line">{summary}</p>
          </div>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <div key={key} className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-0.5 mb-2">Professional Experience</h3>
            <div className="space-y-3.5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-bold text-slate-900">{exp.company}</span>
                    <span className="text-[10px] text-slate-600 font-semibold">
                      {exp.startDate} &mdash; {exp.isCurrent ? "Present" : exp.endDate || "Present"}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline text-[11px] text-slate-700 italic">
                    <span>{exp.title}</span>
                    {exp.location && <span>{exp.location}</span>}
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-3.5 mt-1 space-y-0.5">
                      {exp.bullets.filter(b => b.trim() !== "").map((bullet, idx) => (
                        <li key={idx} className="text-xs text-slate-800 leading-relaxed">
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
          <div key={key} className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-0.5 mb-2">Education</h3>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-baseline">
                  <div>
                    <span className="text-xs font-bold text-slate-900">{edu.institution}</span>
                    <span className="text-xs text-slate-700 block">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-600 font-semibold">
                      {edu.startDate && `${edu.startDate} - `}{edu.endDate || "Present"}
                    </span>
                    {edu.gpa && <span className="text-xs text-slate-600 block">GPA: {edu.gpa}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "skills":
        if (skills.length === 0) return null;
        const skillsByCategory: { [key: string]: string[] } = {};
        const restSkills: string[] = [];

        skills.forEach((sk) => {
          if (sk.category) {
            if (!skillsByCategory[sk.category]) skillsByCategory[sk.category] = [];
            skillsByCategory[sk.category].push(sk.name);
          } else {
            restSkills.push(sk.name);
          }
        });

        return (
          <div key={key} className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-0.5 mb-1.5">Skills</h3>
            <div className="space-y-1.5 text-xs text-slate-800">
              {Object.entries(skillsByCategory).map(([cat, list]) => (
                <div key={cat}>
                  <strong className="text-slate-900">{cat}:</strong> {list.join(", ")}
                </div>
              ))}
              {restSkills.length > 0 && (
                <div>
                  <strong className="text-slate-900">General Skills:</strong> {restSkills.join(", ")}
                </div>
              )}
            </div>
          </div>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <div key={key} className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-0.5 mb-2">Projects</h3>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline">
                    <strong className="text-xs text-slate-900">{proj.name}</strong>
                    {proj.url && (
                      <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-accent hover:underline">
                        Link
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{proj.description}</p>
                  {proj.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-3.5 mt-1 space-y-0.5">
                      {proj.bullets.filter(b => b.trim() !== "").map((bullet, idx) => (
                        <li key={idx} className="text-xs text-slate-800 leading-relaxed">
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
          <div key={key} className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-0.5 mb-1.5">Certifications</h3>
            <ul className="list-disc list-inside ml-1 space-y-0.5 text-xs text-slate-800">
              {certifications.map((cert) => (
                <li key={cert.id}>
                  <span className="font-semibold">{cert.name}</span> &mdash; {cert.issuer} {cert.dateEarned && `(${cert.dateEarned})`}
                </li>
              ))}
            </ul>
          </div>
        );

      case "languages":
        if (languages.length === 0) return null;
        return (
          <div key={key} className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-0.5 mb-1.5">Languages</h3>
            <div className="flex flex-wrap gap-4 text-xs text-slate-800">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <span className="font-semibold">{lang.name}</span> &mdash; <span className="text-slate-655 font-medium">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        const customSec = customSections.find((sec) => sec.id === key);
        if (!customSec || !customSec.content) return null;
        return (
          <div key={key} className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-0.5 mb-1.5">{customSec.title}</h3>
            <p className="text-xs leading-relaxed text-slate-800 whitespace-pre-line">{customSec.content}</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full bg-white text-slate-900 p-6 sm:p-10 font-sans shadow-sm rounded border border-border">
      {/* Traditional top right alignment */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start border-b-2 border-slate-800 pb-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 break-words max-w-full">{personalInfo.fullName || "Your Full Name"}</h1>
          {personalInfo.headline && (
            <h2 className="text-xs font-semibold text-slate-600 uppercase tracking-widest mt-1 break-words max-w-full">{personalInfo.headline}</h2>
          )}
        </div>

        <div className="flex flex-col sm:items-end text-[11px] text-slate-700 mt-3 sm:mt-0 font-medium leading-relaxed">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.email && <span className="break-all">{personalInfo.email}</span>}
          <div className="flex gap-2.5 mt-0.5">
            {personalInfo.linkedInUrl && (
              <a href={personalInfo.linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-slate-800 font-bold hover:underline">
                LinkedIn
              </a>
            )}
            {personalInfo.portfolioUrl && (
              <a href={personalInfo.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-slate-800 font-bold hover:underline">
                Portfolio
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Render Sections */}
      {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
    </div>
  );
};
