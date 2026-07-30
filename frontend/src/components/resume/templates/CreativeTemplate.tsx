import React from "react";
import { Resume } from "src/types/resume";

interface TemplateProps {
  resume: Resume;
}

export const CreativeTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, customSections, sectionOrder } = resume;

  const renderSection = (key: string) => {
    switch (key) {
      case "summary":
        if (!summary) return null;
        return (
          <div key={key} className="mb-6 bg-slate-50/50 p-4 border-l-4 border-accent rounded-r">
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-2">My Story</h3>
            <p className="text-sm leading-relaxed text-slate-800 whitespace-pre-line">{summary}</p>
          </div>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-3 border-b-2 border-slate-100 pb-1">Experience</h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-slate-200">
                  <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-accent border-2 border-white" />
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <h4 className="text-sm font-bold text-slate-900">
                      {exp.title} <span className="font-semibold text-accent">@ {exp.company}</span>
                    </h4>
                    <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold shrink-0">
                      {exp.startDate} &mdash; {exp.isCurrent ? "Present" : exp.endDate || "Present"}
                    </span>
                  </div>
                  {exp.location && <div className="text-xs text-slate-500 font-medium mt-0.5">{exp.location}</div>}
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-3.5 mt-2 space-y-1">
                      {exp.bullets.filter(b => b.trim() !== "").map((bullet, idx) => (
                        <li key={idx} className="text-xs text-slate-700 leading-relaxed">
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
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-3 border-b-2 border-slate-100 pb-1">Education</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {education.map((edu) => (
                <div key={edu.id} className="p-3 bg-slate-50/50 rounded border border-slate-100 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{edu.degree}</h4>
                    {edu.fieldOfStudy && <div className="text-xs text-accent font-medium mt-0.5">{edu.fieldOfStudy}</div>}
                    <div className="text-xs text-slate-600 mt-1">{edu.institution}</div>
                  </div>
                  <div className="mt-3 flex justify-between items-center text-[10px] text-slate-500 font-semibold border-t border-slate-100/50 pt-2">
                    <span>{edu.startDate ? `${edu.startDate} - ` : ""}{edu.endDate || "Present"}</span>
                    {edu.gpa && <span>GPA: {edu.gpa}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "skills":
        if (skills.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-2.5 border-b-2 border-slate-100 pb-1">Skills & Powers</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skills.map((sk) => (
                <div key={sk.id} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span className="font-semibold text-slate-800">{sk.name}</span>
                  {sk.category && (
                    <span className="text-[9px] bg-slate-100 text-slate-500 px-1 py-0.25 rounded">
                      {sk.category}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-3 border-b-2 border-slate-100 pb-1">Key Projects</h3>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-slate-50/20 p-4 border border-slate-150 rounded">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-extrabold text-slate-900">{proj.name}</h4>
                    {proj.url && (
                      <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">
                        View Project
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed font-medium">{proj.description}</p>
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
          <div key={key} className="mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-2.5 border-b-2 border-slate-100 pb-1">Badges & Certs</h3>
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <div key={cert.id} className="text-xs border border-slate-200 bg-white p-2 rounded flex items-center gap-1.5 shadow-sm">
                  <div>
                    <div className="font-semibold text-slate-800">{cert.name}</div>
                    <div className="text-[10px] text-slate-500">{cert.issuer} {cert.dateEarned && `(${cert.dateEarned})`}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "languages":
        if (languages.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-2.5 border-b-2 border-slate-100 pb-1">Languages</h3>
            <div className="flex flex-wrap gap-4 text-xs">
              {languages.map((lang) => (
                <div key={lang.id} className="bg-slate-50 border border-slate-150 px-2.5 py-1.5 rounded flex items-baseline gap-1.5">
                  <span className="font-bold text-slate-800">{lang.name}</span>
                  <span className="text-accent text-[10px] font-semibold">({lang.proficiency})</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        const customSec = customSections.find((sec) => sec.id === key);
        if (!customSec || !customSec.content) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-accent mb-2 border-b-2 border-slate-100 pb-1">{customSec.title}</h3>
            <p className="text-xs leading-relaxed text-slate-800 whitespace-pre-line">{customSec.content}</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full bg-white text-slate-900 p-6 sm:p-10 font-sans shadow-sm rounded border border-border">
      {/* Creative Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b-4 border-slate-900 pb-6 mb-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 break-words max-w-full">{personalInfo.fullName || "Your Full Name"}</h1>
          {personalInfo.headline && (
            <h2 className="text-xs font-bold bg-accent text-white px-2 py-0.5 rounded inline-block mt-2 tracking-widest uppercase break-words max-w-full">
              {personalInfo.headline}
            </h2>
          )}
        </div>

        {/* Contact Strip */}
        <div className="flex flex-col sm:items-end text-xs text-slate-600 gap-1 mt-4 sm:mt-0 font-medium">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          <div className="flex gap-2.5 mt-1">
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
      </div>

      {/* Render Sections */}
      {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
    </div>
  );
};
