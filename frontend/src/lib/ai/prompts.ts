/**
 * Prompt templates for Forge AI features
 */

export interface BulletOptimizationPromptInput {
  bullet: string;
  jobTitle?: string;
  targetRole?: string;
}

export interface CoverLetterPromptInput {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedInUrl?: string;
  targetCompany: string;
  targetRole: string;
  hiringManager: string;
  topSkills: string[];
  latestRole?: { title: string; company: string; bullet?: string };
  jobDescription?: string;
}

export interface SummaryPromptInput {
  targetRole: string;
  yearsOfExperience: string;
  topSkills: string;
  jobDescription?: string;
}

export interface SkillsPromptInput {
  fieldOrRole: string;
  jobDescription?: string;
}

export interface GrammarPromptInput {
  text: string;
}

export interface KeywordMatcherPromptInput {
  resumeText: string;
  jobDescription: string;
}

export interface LinkedinPromptInput {
  fullName: string;
  headline: string;
  topSkills: string[];
  recentRole?: string;
  targetRole?: string;
}

export const SYSTEM_PROMPT = `You are Forge AI, an elite professional career coach and resume writer. 
Your goal is to optimize resumes, bullet points, cover letters, and career profiles to pass ATS (Applicant Tracking Systems) and impress hiring managers.
Always deliver high-impact, professional, achievement-oriented results without filler language. Focus on metrics, active verbs, and clear value statements.`;

export function buildBulletOptimizerPrompt(input: BulletOptimizationPromptInput): string {
  return `Rewrite and optimize the following resume bullet point: "${input.bullet}" ${
    input.targetRole ? `for a target role of "${input.targetRole}"` : ""
  }.

Provide EXACTLY a JSON response formatted as:
{
  "variants": [
    {
      "label": "Action-Oriented",
      "desc": "Uses a strong, authoritative action verb to initiate focus.",
      "text": "<rewritten bullet focusing on leadership and action verb>"
    },
    {
      "label": "Metrics-Oriented",
      "desc": "Incorporates realistic quantitative metric placeholders (e.g. %, $, #) to highlight impact.",
      "text": "<rewritten bullet with clear metric impact>"
    },
    {
      "label": "Keyword-Dense",
      "desc": "Emphasizes core industry standard concepts and skills.",
      "text": "<rewritten bullet optimized for ATS keywords>"
    }
  ]
}
Return ONLY valid JSON. No markdown code blocks, no intro or outro text.`;
}

export function buildCoverLetterPrompt(input: CoverLetterPromptInput): string {
  return `Write a highly compelling, professional cover letter tailored for:
Candidate Name: ${input.fullName}
Email: ${input.email}
Phone: ${input.phone}
Location: ${input.location}
${input.linkedInUrl ? `LinkedIn: ${input.linkedInUrl}` : ""}

Target Company: ${input.targetCompany}
Target Role: ${input.targetRole}
Hiring Manager: ${input.hiringManager || "Hiring Manager"}
Top Skills: ${input.topSkills.join(", ")}
${input.latestRole ? `Recent Experience: ${input.latestRole.title} at ${input.latestRole.company} (${input.latestRole.bullet || ""})` : ""}
${input.jobDescription ? `Job Description Context: ${input.jobDescription.slice(0, 1000)}` : ""}

Generate a complete, ready-to-send cover letter. Format it professionally with header, greeting, 3-4 engaging paragraphs emphasizing value, skills, and interest in the role, followed by a warm call to action and closing sign-off.
Return ONLY the raw text of the cover letter. No explanations.`;
}

export function buildSummaryPrompt(input: SummaryPromptInput): string {
  return `Create 3 tailored executive summary options for a resume based on:
Target Role: ${input.targetRole}
Years of Experience: ${input.yearsOfExperience || "proven experience"}
Key Skills: ${input.topSkills}
${input.jobDescription ? `Target Job Description Context: ${input.jobDescription.slice(0, 600)}` : ""}

Provide EXACTLY a JSON response formatted as:
{
  "drafts": [
    {
      "style": "Classic / Professional",
      "text": "<2-3 sentence impactful summary focusing on core competencies and background>"
    },
    {
      "style": "Creative / Action-Driven",
      "text": "<2-3 sentence engaging summary emphasizing innovation, problem solving, and metrics>"
    },
    {
      "style": "Executive / Senior",
      "text": "<2-3 sentence high-level summary emphasizing leadership, strategic value, and business outcomes>"
    }
  ]
}
Return ONLY valid JSON. No markdown code blocks, no extra text.`;
}

export function buildSkillsPrompt(input: SkillsPromptInput): string {
  return `Generate categorized skills recommendations for:
Role / Field: ${input.fieldOrRole}
${input.jobDescription ? `Target Job Description: ${input.jobDescription.slice(0, 800)}` : ""}

Provide EXACTLY a JSON response formatted as:
{
  "categories": [
    {
      "category": "Core & Hard Skills",
      "items": ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5", "Skill 6"]
    },
    {
      "category": "Tools, Frameworks & Technologies",
      "items": ["Tool 1", "Tool 2", "Tool 3", "Tool 4", "Tool 5", "Tool 6"]
    },
    {
      "category": "Domain & Soft Skills",
      "items": ["Competency 1", "Competency 2", "Competency 3", "Competency 4", "Competency 5"]
    }
  ]
}
Return ONLY valid JSON. No markdown code blocks, no extra text.`;
}

export function buildGrammarPrompt(input: GrammarPromptInput): string {
  return `Analyze the following resume text for grammar mistakes, passive voice, weak phrasing, and wordiness:
"${input.text}"

Provide EXACTLY a JSON response formatted as:
{
  "suggestions": [
    {
      "message": "<Clear explanation of issue>",
      "originalSnippet": "<Exact snippet from text>",
      "suggestedFix": "<Improved version of snippet>",
      "category": "Grammar" | "Style" | "Passive Voice" | "Conciseness"
    }
  ]
}
Return ONLY valid JSON. No markdown code blocks, no extra text.`;
}

export function buildKeywordMatcherPrompt(input: KeywordMatcherPromptInput): string {
  return `Compare this candidate's resume content against the job description below.

Resume Content:
${input.resumeText.slice(0, 2000)}

Job Description:
${input.jobDescription.slice(0, 2500)}

Provide EXACTLY a JSON response formatted as:
{
  "atsScore": <number between 40 and 98 based on match>,
  "missingKeywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
  "matchedKeywords": ["matched1", "matched2", "matched3", "matched4"],
  "suggestions": [
    {
      "type": "add_keyword" | "reframe_bullet" | "summary_tip",
      "title": "<Short suggestion header>",
      "detail": "<Specific actionable advice on how to adapt the resume for this job description>"
    }
  ]
}
Return ONLY valid JSON. No markdown code blocks, no extra text.`;
}

export function buildLinkedinPrompt(input: LinkedinPromptInput): string {
  return `Generate optimized LinkedIn profile content for:
Name: ${input.fullName}
Current Headline: ${input.headline}
Top Skills: ${input.topSkills.join(", ")}
${input.recentRole ? `Recent Role: ${input.recentRole}` : ""}
${input.targetRole ? `Target Role: ${input.targetRole}` : ""}

Provide EXACTLY a JSON response formatted as:
{
  "headlines": [
    "<Option 1: Value-Driven Headline with Role | Skills | Outcome>",
    "<Option 2: Metric & Keyword Dense Headline>",
    "<Option 3: Modern Executive Headline>"
  ],
  "aboutSection": "<A 3-paragraph engaging first-person LinkedIn About summary with skills & call to action>",
  "connectionNote": "<A warm, professional 250-character LinkedIn connection note to recruiters or peers>"
}
Return ONLY valid JSON. No markdown code blocks, no extra text.`;
}
