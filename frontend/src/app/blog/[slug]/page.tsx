import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { Calendar, Clock, ArrowLeft, BookOpen } from "lucide-react";

const posts: Record<
  string,
  {
    title: string;
    date: string;
    readTime: string;
    category: string;
    content: string[];
  }
> = {
  "demystifying-ats-scan": {
    title: "Demystifying the ATS Scan: How Resume Filters Work",
    date: "July 7, 2026",
    readTime: "5 min read",
    category: "ATS Compliance",
    content: [
      "Every year, millions of qualified candidates are filtered out of job applications before a human ever sees their resume. The culprit? Applicant Tracking Systems (ATS) — automated software that parses, ranks, and filters resumes based on keyword matching and structural rules.",
      "## What Is an ATS?",
      "An ATS is essentially a database and filtering engine. When you submit your resume online, it's rarely sent directly to a hiring manager. Instead, it's parsed by the ATS: extracted into fields (name, email, experience, skills), stored, and then ranked against the job description.",
      "The key insight: the ATS doesn't \"read\" your resume the way a human does. It extracts text, matches keywords, and scores based on rules — which means formatting matters enormously.",
      "## Common ATS Traps to Avoid",
      "**Tables and multi-column layouts** — Most ATS parsers read left-to-right, top-to-bottom as a single text stream. A two-column layout may result in skills from column B being read immediately after the header of column A, producing garbled output.",
      "**Text inside images or graphics** — If your name, contact info, or job titles are part of an image or SVG, the ATS sees nothing. It literally cannot extract that content.",
      "**Non-standard section headers** — ATS systems look for headers like 'Work Experience', 'Skills', 'Education'. If you use 'Where I've Made an Impact', the ATS may not classify it correctly.",
      "**Headers and footers in Word documents** — Page headers/footers are often missed entirely by resume parsers. Never put contact information there.",
      "**Special characters and emojis** — Bullets are fine (•), but decorative Unicode characters or emojis can break text extraction.",
      "## What Actually Gets Parsed Well",
      "A clean, single-column resume with standard section headers, standard fonts (Arial, Times New Roman, Calibri), and plaintext contact information will parse correctly in virtually every ATS on the market.",
      "Date formats should be consistent — either 'Jan 2022 – Present' or '01/2022 – Present', not a mix. The ATS uses date formats to compute tenure and order your experience chronologically.",
      "## Keyword Matching: The Scoring Game",
      "After parsing, the ATS scores your resume against the job description. The score is primarily based on keyword overlap. If the job requires 'Python' and you've written 'python' or 'Python 3.9', you'll likely match — case-insensitive matching is common.",
      "However, some ATS systems do exact-phrase matching. If the job says 'project management' and you write 'managing projects', you may not score a match. This is why tailoring your resume per application — mirroring the exact phrasing in the job description — significantly improves your pass rate.",
      "## The 'Minimum Viable Resume' for ATS",
      "1. Single column, clean formatting\n2. Standard fonts (10–12pt for body, 14–16pt for name)\n3. Contact info in plain text, not header/footer\n4. Section headers: Summary, Work Experience, Education, Skills\n5. No tables, no text boxes, no images\n6. Dates in a consistent format\n7. Keywords from the job description, used naturally",
      "## Using ResumeForge's ATS Checker",
      "ResumeForge's built-in ATS Checker runs a deterministic checklist entirely in your browser — no data leaves your device. It checks for all the formatting risks above and gives you an actionable score with specific fix links into the builder.",
      "The goal is a score of 80% or higher before you submit to any application. A perfect 100% isn't necessary — it just means every automated check passed. Your content and fit with the role are what the human recruiter evaluates after you pass the ATS.",
    ],
  },
  "write-high-impact-bullets": {
    title: "Write High-Impact Resume Bullets Using Action Verbs",
    date: "June 28, 2026",
    readTime: "4 min read",
    category: "Writing Advice",
    content: [
      "The difference between a resume that gets callbacks and one that gets ignored often comes down to how bullet points are written. Weak bullets describe what you did; strong bullets demonstrate what you achieved and at what scale.",
      "## The Anatomy of a Strong Resume Bullet",
      "The gold standard formula is: **[Action Verb] + [What You Did] + [Quantified Impact]**",
      "Weak: 'Responsible for managing social media accounts'\nStrong: 'Grew Instagram engagement by 47% over 6 months by implementing a data-driven content calendar and A/B-tested posting strategy'",
      "Every bullet should answer: 'So what?' If you managed social media — so what was the result? If you built a feature — so what did it achieve for the business?",
      "## Choosing the Right Action Verb",
      "Action verbs set the tone of each bullet. Here are verbs by function:",
      "**Leadership**: Spearheaded, Orchestrated, Directed, Championed, Mobilized, Oversaw",
      "**Analysis**: Analyzed, Diagnosed, Evaluated, Modeled, Assessed, Benchmarked",
      "**Building / Engineering**: Architected, Engineered, Developed, Deployed, Migrated, Integrated",
      "**Improvement / Optimization**: Streamlined, Accelerated, Reduced, Consolidated, Enhanced, Automated",
      "**Communication / Collaboration**: Negotiated, Coordinated, Facilitated, Presented, Advised, Liaised",
      "Avoid starting bullets with: 'Responsible for', 'Helped with', 'Worked on', 'Assisted in'. These are passive and descriptor-heavy, not achievement-focused.",
      "## Adding Metrics: The Multiplier",
      "Quantified bullets perform significantly better because they give recruiters a concrete scale for your impact. Even rough estimates are better than nothing.",
      "No metric: 'Reduced customer support wait time'\nWith metric: 'Reduced customer support average wait time from 14 min to 4 min by restructuring ticket routing logic'",
      "Metrics to mine from your experience: percentage changes (growth, reduction), dollar amounts, time saved, team size managed, volume handled, projects delivered.",
      "If you truly don't have a metric, use scope qualifiers: 'across a team of 12', 'for 3 product lines', 'serving 50,000+ monthly users'.",
      "## The 'CAR' Framework",
      "Another approach is CAR: Challenge → Action → Result.",
      "'Inherited a monorepo with 40% test coverage (Challenge). Introduced a mandatory PR review policy and Jest testing standards (Action). Raised coverage to 87% within one quarter, reducing production incident rate by 31% (Result).'",
      "This is powerful for complex achievements that don't fit neatly into a single line — save it for your top 2–3 most impressive bullets.",
      "## Using ResumeForge's Bullet Optimizer",
      "The Bullet Optimizer takes any bullet you've written and generates three variants: an action-oriented rewrite, a metrics-focused version, and a keyword-dense technical variant. Copy whichever fits best and paste it directly into your resume in the builder.",
    ],
  },
  "privacy-checklist-resume": {
    title: "Privacy Checklist: Keep Your Resume Content Private",
    date: "June 15, 2026",
    readTime: "3 min read",
    category: "Data Privacy",
    content: [
      "Your resume contains highly sensitive personal information: your full name, email, phone number, employment history, and educational background. Yet many popular resume-building platforms treat this data as a product to monetize, resell, or retain indefinitely.",
      "## How Most Resume Platforms Handle Your Data",
      "When you create a resume on a cloud-based platform that requires an account, your resume data typically is:",
      "1. Stored on the company's servers\n2. Retained indefinitely, even after you delete your account\n3. Potentially shared with third-party 'partners' (recruiters, job boards, data brokers)\n4. Used to train AI models or power analytics products\n5. Accessible to the company's employees for 'support' or 'safety' purposes",
      "This is not a hypothetical concern. Multiple resume platforms have been caught selling candidate data to employers, or retaining data for years after account deletion.",
      "## The Browser-First Alternative",
      "ResumeForge stores your entire resume in your browser's localStorage — a private storage area on your own device that no one else can access. Your data never leaves your computer unless you explicitly download it as a PDF or JSON file.",
      "**What this means practically:**\n- We have zero knowledge of your name, email, or resume content\n- There is no account to breach, because there is no account\n- If you close your browser tab, your data stays on your device\n- Only clearing your browser data removes it",
      "## The Privacy Checklist for Job Seekers",
      "Before using any resume tool, ask:",
      "**1. Do they require an account or email address?**\nIf yes, you're handing over personal data before you've received any value. Free tools should not require accounts.",
      "**2. Where is resume content stored?**\nRead the privacy policy. Look for phrases like 'we may share with partners' or 'to improve our services'. These are red flags.",
      "**3. Can you export your data?**\nGDPR and CCPA require data portability for users in EU and California respectively. A trustworthy platform lets you export everything, including in raw JSON format.",
      "**4. Is there a deletion mechanism?**\nAccount deletion should result in actual data deletion, not just account deactivation. Test this — some platforms 'deactivate' accounts but retain all underlying data.",
      "**5. Are there third-party analytics/tracking scripts?**\nOpen the browser's developer tools (Network tab) and look for requests to Google, Meta, or third-party ad networks while you edit your resume. If resume content is being sent anywhere, close that tab.",
      "## Protecting Your PII in Resume Content",
      "Even on a privacy-first platform, be thoughtful about what you put in your resume:",
      "- Use city/region, not your full street address\n- Use a professional email (not your primary personal email if you're concerned about recruiter cold-contact)\n- List your LinkedIn URL only if your LinkedIn profile is set to the visibility level you're comfortable with\n- Never include social security numbers, passport numbers, or date of birth",
      "ResumeForge's data model is intentionally designed to capture only what's necessary for a professional resume — no full addresses, no SSNs, no unnecessary PII fields.",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) {
    return { title: "Post Not Found | ResumeForge" };
  }
  return {
    title: `${post.title} | ResumeForge Blog`,
    description: post.content[0]?.substring(0, 160),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
    notFound();
  }

  return (
    <AppShell>
      <PageContainer>
        <article className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-200 pb-16">
          {/* Back Link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Blog
          </Link>

          {/* Header */}
          <header className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[9px] bg-accent/10 text-accent font-black px-2 py-0.5 rounded uppercase tracking-wider">
                {post.category}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-[10px] text-text-secondary">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>
          </header>

          <hr className="border-border" />

          {/* Content */}
          <div className="prose prose-sm max-w-none space-y-5">
            {post.content.map((paragraph, idx) => {
              if (paragraph.startsWith("## ")) {
                return (
                  <h2
                    key={idx}
                    className="text-lg font-bold text-text-primary mt-8 mb-3"
                  >
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }
              if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                return (
                  <p
                    key={idx}
                    className="text-sm font-bold text-text-primary"
                  >
                    {paragraph.replace(/\*\*/g, "")}
                  </p>
                );
              }
              // Handle inline bold
              const withBold = paragraph.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
                if (part.startsWith("**") && part.endsWith("**")) {
                  return (
                    <strong key={i} className="font-bold text-text-primary">
                      {part.replace(/\*\*/g, "")}
                    </strong>
                  );
                }
                return part;
              });
              return (
                <p
                  key={idx}
                  className="text-sm text-text-secondary leading-relaxed whitespace-pre-line"
                >
                  {withBold}
                </p>
              );
            })}
          </div>

          <hr className="border-border" />

          {/* CTA */}
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <BookOpen className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-text-primary">
                  Ready to build an ATS-friendly resume?
                </h3>
                <p className="text-xs text-text-secondary mt-1">
                  Create a professional, optimized resume in under 5 minutes — free, no account
                  required.
                </p>
              </div>
            </div>
            <Link
              href="/builder"
              className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-accent-hover transition-colors"
            >
              Build My Resume — Free
            </Link>
          </div>

          {/* Back Link Bottom */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            More Articles
          </Link>
        </article>
      </PageContainer>
    </AppShell>
  );
}
