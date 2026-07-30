import React from "react";
import { Resume } from "src/types/resume";

interface TemplateProps {
  resume: Resume;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, customSections, sectionOrder } = resume;

  const renderLeftSection = (key: string) => {
    switch (key) {
      case "skills":
        if (skills.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/25 pb-1 mb-2.5">Skills</h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((sk) => (
                <span key={sk.id} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-2 py-0.5 rounded font-medium">
                  {sk.name}
                </span>
              ))}
            </div>
          </div>
        );

      case "languages":
        if (languages.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/25 pb-1 mb-2.5">Languages</h3>
            <div className="space-y-1.5">
              {languages.map((lang) => (
                <div key={lang.id} className="text-xs">
                  <span className="font-semibold text-slate-800">{lang.name}</span>
                  <span className="text-slate-500 block text-[10px]">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case "certifications":
        if (certifications.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/25 pb-1 mb-2.5">Certifications</h3>
            <div className="space-y-2 text-xs">
              {certifications.map((cert) => (
                <div key={cert.id}>
                  <div className="font-semibold text-slate-800">{cert.name}</div>
                  <div className="text-slate-500 text-[10px]">{cert.issuer} {cert.dateEarned && `(${cert.dateEarned})`}</div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderRightSection = (key: string) => {
    switch (key) {
      case "summary":
        if (!summary) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/15 pb-1 mb-2.5">Profile</h3>
            <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">{summary}</p>
          </div>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/15 pb-1 mb-3">Experience</h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <h4 className="text-xs font-bold text-slate-850">
                      {exp.title} <span className="font-normal text-slate-500">&mdash; {exp.company}</span>
                    </h4>
                    <span className="text-[10px] text-slate-500 font-semibold shrink-0">
                      {exp.startDate} &mdash; {exp.isCurrent ? "Present" : exp.endDate || "Present"}
                    </span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-3.5 mt-1 space-y-1">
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
          <div key={key} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/15 pb-1 mb-3">Education</h3>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">{edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ""}</h4>
                    <span className="text-xs text-slate-500">{edu.institution}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-semibold shrink-0">
                    {edu.startDate && `${edu.startDate} - `}{edu.endDate || "Present"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/15 pb-1 mb-3">Projects</h3>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <h4 className="text-xs font-bold text-slate-850 flex items-center gap-1">
                      {proj.name}
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-[10px] font-normal text-accent hover:underline">
                          (Link)
                        </a>
                      )}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">{proj.description}</p>
                  {proj.bullets.length > 0 && (
                    <ul className="list-disc list-outside ml-3.5 mt-1 space-y-1">
                      {proj.bullets.filter(b => b.trim() !== "").map((bullet, idx) => (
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

      default:
        // Custom sections
        const customSec = customSections.find((sec) => sec.id === key);
        if (!customSec || !customSec.content) return null;
        return (
          <div key={key} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/15 pb-1 mb-2.5">{customSec.title}</h3>
            <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">{customSec.content}</p>
          </div>
        );
    }
  };

  const leftKeys = ["skills", "languages", "certifications"];
  const rightKeys = sectionOrder.filter((key) => !leftKeys.includes(key));

  return (
    <div className="w-full bg-white text-slate-900 font-sans shadow-sm rounded border border-border flex flex-col">
      {/* Colored Header Banner */}
      <div className="bg-slate-900 text-white px-6 sm:px-10 py-6 sm:py-8 rounded-t">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white break-words max-w-full">{personalInfo.fullName || "Your Full Name"}</h1>
        {personalInfo.headline && (
          <h2 className="text-sm font-semibold text-accent uppercase tracking-widest mt-1.5 break-words max-w-full">{personalInfo.headline}</h2>
        )}
      </div>

      {/* Two Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[400px]">
        {/* Left Column (Sidebar) */}
        <div className="md:col-span-4 bg-slate-50 p-6 sm:p-8 border-r border-slate-100 flex flex-col">
          {/* Contact Details */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-accent border-b-2 border-accent/25 pb-1 mb-3">Contact</h3>
            <div className="space-y-2 text-xs text-slate-700">
              {personalInfo.email && <div className="break-all"><strong className="text-slate-800">Email:</strong> {personalInfo.email}</div>}
              {personalInfo.phone && <div><strong className="text-slate-800">Phone:</strong> {personalInfo.phone}</div>}
              {personalInfo.location && <div><strong className="text-slate-800">Location:</strong> {personalInfo.location}</div>}
              {personalInfo.linkedInUrl && (
                <div>
                  <strong className="text-slate-800">LinkedIn:</strong>{" "}
                  <a href={personalInfo.linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline break-all">
                    Profile
                  </a>
                </div>
              )}
              {personalInfo.portfolioUrl && (
                <div>
                  <strong className="text-slate-800">Portfolio:</strong>{" "}
                  <a href={personalInfo.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline break-all">
                    Link
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Render sidebar items */}
          {leftKeys.map((key) => renderLeftSection(key))}
        </div>

        {/* Right Column (Content) */}
        <div className="md:col-span-8 p-6 sm:p-8 flex flex-col">
          {rightKeys.map((key) => renderRightSection(key))}
        </div>
      </div>
    </div>
  );
};
