import React from "react";
import { Resume } from "src/types/resume";

interface TemplateProps {
  resume: Resume;
}

export const MinimalistTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, customSections, sectionOrder } = resume;

  const renderSection = (key: string) => {
    switch (key) {
      case "summary":
        if (!summary) return null;
        return (
          <div key={key} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest md:col-span-1">About</h3>
            <div className="md:col-span-3 text-xs leading-relaxed text-slate-700 whitespace-pre-line">{summary}</div>
          </div>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <div key={key} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest md:col-span-1">Experience</h3>
            <div className="md:col-span-3 space-y-5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xs font-bold text-slate-900">{exp.title}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {exp.startDate} &mdash; {exp.isCurrent ? "Present" : exp.endDate || "Present"}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium mt-0.5">{exp.company}{exp.location ? ` — ${exp.location}` : ""}</div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-3.5 mt-2 space-y-1">
                      {exp.bullets.filter(b => b.trim() !== "").map((bullet, idx) => (
                        <li key={idx} className="text-xs text-slate-655 leading-relaxed">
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
          <div key={key} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest md:col-span-1">Education</h3>
            <div className="md:col-span-3 space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-baseline">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ""}</h4>
                    <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">{edu.institution}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-medium">
                      {edu.startDate && `${edu.startDate} - `}{edu.endDate || "Present"}
                    </span>
                    {edu.gpa && <span className="text-xs text-slate-500 block">GPA: {edu.gpa}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "skills":
        if (skills.length === 0) return null;
        return (
          <div key={key} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest md:col-span-1">Skills</h3>
            <div className="md:col-span-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-700">
              {skills.map((sk) => (
                <div key={sk.id} className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-800">{sk.name}</span>
                  {sk.category && <span className="text-[9px] text-slate-400 font-normal">({sk.category})</span>}
                </div>
              ))}
            </div>
          </div>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <div key={key} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest md:col-span-1">Projects</h3>
            <div className="md:col-span-3 space-y-4">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xs font-bold text-slate-900">{proj.name}</h4>
                    {proj.url && (
                      <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-accent hover:underline">
                        Link
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-655 mt-1 leading-relaxed">{proj.description}</p>
                  {proj.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-3.5 mt-2 space-y-1">
                      {proj.bullets.filter(b => b.trim() !== "").map((bullet, idx) => (
                        <li key={idx} className="text-xs text-slate-600 leading-relaxed">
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
          <div key={key} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest md:col-span-1">Certs</h3>
            <div className="md:col-span-3 space-y-2 text-xs text-slate-700">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between items-baseline">
                  <span>
                    <strong className="text-slate-800">{cert.name}</strong> &mdash; {cert.issuer}
                  </span>
                  {cert.dateEarned && <span className="text-[10px] text-slate-400 font-medium">{cert.dateEarned}</span>}
                </div>
              ))}
            </div>
          </div>
        );

      case "languages":
        if (languages.length === 0) return null;
        return (
          <div key={key} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest md:col-span-1">Languages</h3>
            <div className="md:col-span-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-700">
              {languages.map((lang) => (
                <div key={lang.id} className="flex items-baseline gap-1.5">
                  <span className="font-semibold text-slate-800">{lang.name}</span>
                  <span className="text-slate-400 text-[10px]">({lang.proficiency})</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        const customSec = customSections.find((sec) => sec.id === key);
        if (!customSec || !customSec.content) return null;
        return (
          <div key={key} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest md:col-span-1">{customSec.title}</h3>
            <div className="md:col-span-3 text-xs leading-relaxed text-slate-700 whitespace-pre-line">{customSec.content}</div>
          </div>
        );
    }
  };

  return (
    <div className="w-full bg-white text-slate-900 p-6 sm:p-10 font-sans shadow-sm rounded border border-border">
      {/* Minimal Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-light tracking-wide text-slate-900 break-words max-w-full">{personalInfo.fullName || "Your Full Name"}</h1>
        {personalInfo.headline && (
          <h2 className="text-xs font-bold text-accent uppercase tracking-widest mt-1 break-words max-w-full">{personalInfo.headline}</h2>
        )}
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-slate-400 text-[10px] uppercase font-bold tracking-wider mt-4">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.email && <span className="break-all">{personalInfo.email}</span>}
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

      {/* Render Sections */}
      <div className="space-y-2">
        {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
      </div>
    </div>
  );
};
