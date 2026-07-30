import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { ArrowLeft, Briefcase, GraduationCap, Hammer } from "lucide-react";
import { examplesData } from "src/lib/examples";
import { UseExampleButton } from "src/components/examples/UseExampleButton";

export async function generateStaticParams() {
  return Object.keys(examplesData).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ex = examplesData[slug];
  if (!ex) return { title: "Example Not Found | ResumeForge" };
  return {
    title: `${ex.role} Resume Example — Free Template | ResumeForge`,
    description: ex.description,
  };
}

export default async function ExampleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ex = examplesData[slug];

  if (!ex) notFound();

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200 pb-16">
          {/* Back */}
          <Link
            href="/examples"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Examples
          </Link>

          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[9px] bg-accent/10 text-accent font-black px-2 py-0.5 rounded uppercase tracking-wider">
                {ex.industry}
              </span>
              <span className="text-[9px] bg-surface border border-border text-text-secondary font-black px-2 py-0.5 rounded uppercase tracking-wider">
                {ex.level}
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-text-primary">
              {ex.role} Resume Example
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed max-w-2xl">
              {ex.description}
            </p>
          </div>

          {/* Use Template CTA */}
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-accent font-medium">
              Load this example into the Resume Builder and customize it as your own.
            </p>
            <UseExampleButton slug={slug} />
          </div>

          {/* Resume Preview Card */}
          <div className="bg-white border border-border rounded-xl shadow-md overflow-hidden">
            {/* Resume Content */}
            <div className="p-8 space-y-6 font-sans">
              {/* Header */}
              <div className="text-center border-b border-gray-200 pb-5 space-y-1">
                <h2 className="text-2xl font-black text-gray-900">{ex.resume.personalInfo.fullName}</h2>
                <p className="text-sm font-semibold text-blue-600">{ex.resume.personalInfo.headline}</p>
                <p className="text-xs text-gray-500">
                  {ex.resume.personalInfo.location} · {ex.resume.personalInfo.email} · {ex.resume.personalInfo.phone}
                </p>
              </div>

              {/* Summary */}
              {ex.resume.summary && (
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 border-b border-gray-200 pb-1 mb-2">
                    Professional Summary
                  </h3>
                  <p className="text-xs text-gray-700 leading-relaxed">{ex.resume.summary}</p>
                </div>
              )}

              {/* Experience */}
              {ex.resume.experience.length > 0 && (
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 border-b border-gray-200 pb-1 mb-3 flex items-center gap-1.5">
                    <Briefcase className="h-3 w-3" /> Work Experience
                  </h3>
                  <div className="space-y-4">
                    {ex.resume.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline">
                          <div>
                            <p className="text-sm font-bold text-gray-900">{exp.title}</p>
                            <p className="text-xs text-gray-600">{exp.company}</p>
                          </div>
                          <p className="text-[10px] text-gray-400 shrink-0 ml-2">
                            {exp.startDate} – {exp.isCurrent ? "Present" : exp.endDate || "Present"}
                          </p>
                        </div>
                        <ul className="mt-2 space-y-1 list-disc list-outside pl-4">
                          {exp.bullets.map((b, j) => (
                            <li key={j} className="text-xs text-gray-700 leading-relaxed">
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {ex.resume.education.length > 0 && (
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 border-b border-gray-200 pb-1 mb-3 flex items-center gap-1.5">
                    <GraduationCap className="h-3 w-3" /> Education
                  </h3>
                  {ex.resume.education.map((edu) => (
                    <div key={edu.id} className="flex justify-between items-baseline">
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}
                        </p>
                        <p className="text-xs text-gray-600">{edu.institution}</p>
                      </div>
                      <p className="text-[10px] text-gray-400">
                        {edu.startDate} – {edu.endDate || "Present"}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills */}
              {ex.resume.skills.length > 0 && (
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 border-b border-gray-200 pb-1 mb-3 flex items-center gap-1.5">
                    <Hammer className="h-3 w-3" /> Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {ex.resume.skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-medium"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <Link
            href="/examples"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            View All Examples
          </Link>
        </div>
      </PageContainer>
    </AppShell>
  );
}
