import { Resume } from "src/types/resume";

export interface AtsCheckResult {
  id: string;
  name: string;
  status: "pass" | "fail" | "warning";
  message: string;
  actionLabel?: string;
  actionSection?: string;
}

export interface AtsReport {
  score: number;
  checks: AtsCheckResult[];
}

export function runAtsChecks(resume: Resume): AtsReport {
  const checks: AtsCheckResult[] = [];

  // Check 1: Contact Info Name
  if (resume.personalInfo.fullName?.trim()) {
    checks.push({
      id: "contact-name",
      name: "Full Name Present",
      status: "pass",
      message: "Your name is clearly listed at the top of your resume.",
    });
  } else {
    checks.push({
      id: "contact-name",
      name: "Full Name Missing",
      status: "fail",
      message: "Recruiters and ATS need to know who you are. Add your full name.",
      actionLabel: "Add Name",
      actionSection: "personal",
    });
  }

  // Check 2: Contact Info Email
  if (resume.personalInfo.email?.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(resume.personalInfo.email)) {
      checks.push({
        id: "contact-email",
        name: "Valid Email Address",
        status: "pass",
        message: "Your email address is present and correctly formatted.",
      });
    } else {
      checks.push({
        id: "contact-email",
        name: "Invalid Email Format",
        status: "warning",
        message: "Your email address seems to have an unusual format. Check for typos.",
        actionLabel: "Fix Email",
        actionSection: "personal",
      });
    }
  } else {
    checks.push({
      id: "contact-email",
      name: "Email Address Missing",
      status: "fail",
      message: "Recruiters cannot contact you without an email address.",
      actionLabel: "Add Email",
      actionSection: "personal",
    });
  }

  // Check 3: Phone Number
  if (resume.personalInfo.phone?.trim()) {
    checks.push({
      id: "contact-phone",
      name: "Phone Number Present",
      status: "pass",
      message: "Your phone number is listed correctly.",
    });
  } else {
    checks.push({
      id: "contact-phone",
      name: "Phone Number Missing",
      status: "warning",
      message: "Adding a phone number makes it easier for hiring managers to schedule calls.",
      actionLabel: "Add Phone",
      actionSection: "personal",
    });
  }

  // Check 4: Section Headers Checks (Experience, Education, Skills)
  const orderLower = resume.sectionOrder.map((s) => s.toLowerCase());
  const hasExperience = orderLower.includes("experience") && resume.experience.length > 0;
  if (hasExperience) {
    checks.push({
      id: "section-experience",
      name: "Work Experience Section",
      status: "pass",
      message: "Your resume contains a structured list of professional roles.",
    });
  } else {
    checks.push({
      id: "section-experience",
      name: "Work Experience Section Missing",
      status: "fail",
      message: "Hiring managers look for your work history first. Add at least one role.",
      actionLabel: "Add Experience",
      actionSection: "experience",
    });
  }

  const hasEducation = orderLower.includes("education") && resume.education.length > 0;
  if (hasEducation) {
    checks.push({
      id: "section-education",
      name: "Education Section",
      status: "pass",
      message: "Academic qualifications are listed correctly.",
    });
  } else {
    checks.push({
      id: "section-education",
      name: "Education Section Missing",
      status: "warning",
      message: "Add your school or degree details to verify your qualifications.",
      actionLabel: "Add Education",
      actionSection: "education",
    });
  }

  const hasSkills = orderLower.includes("skills") && resume.skills.length > 0;
  if (hasSkills) {
    checks.push({
      id: "section-skills",
      name: "Core Skills Section",
      status: "pass",
      message: "Your skills list is present and easily parsed.",
    });
  } else {
    checks.push({
      id: "section-skills",
      name: "Skills Section Missing",
      status: "fail",
      message: "Hiring scanners index skills to match against job criteria. Add skills.",
      actionLabel: "Add Skills",
      actionSection: "skills",
    });
  }

  // Check 5: Bullet Point Counts & Lengths
  let tooShortBullets = 0;
  let tooLongBullets = 0;
  let totalBullets = 0;

  resume.experience.forEach((exp) => {
    exp.bullets.forEach((bullet) => {
      if (!bullet.trim()) return;
      totalBullets++;
      if (bullet.length < 30) tooShortBullets++;
      if (bullet.length > 250) tooLongBullets++;
    });
  });

  if (totalBullets > 0) {
    if (tooShortBullets > 0) {
      checks.push({
        id: "bullets-short",
        name: "Vague Accomplishments",
        status: "warning",
        message: `${tooShortBullets} of your bullet points are very short. Add metrics or details.`,
        actionLabel: "Optimize Bullets",
        actionSection: "experience",
      });
    }
    if (tooLongBullets > 0) {
      checks.push({
        id: "bullets-long",
        name: "Paragraph Bullets",
        status: "warning",
        message: `${tooLongBullets} of your bullet points are very long. Split them to make them readable.`,
        actionLabel: "Optimize Bullets",
        actionSection: "experience",
      });
    }
    if (tooShortBullets === 0 && tooLongBullets === 0) {
      checks.push({
        id: "bullets-quality",
        name: "Bullet Point Sizing",
        status: "pass",
        message: "Your experience bullets are concise and formatted professionally.",
      });
    }
  }

  // Check 6: Layout / Template check
  if (resume.templateId === "modern") {
    checks.push({
      id: "layout-columns",
      name: "Sidebar Layout Parsing Warn",
      status: "warning",
      message: "Two-column sidebar layouts can sometimes confuse older ATS software. Consider 'Standard' for maximum safety.",
      actionLabel: "Switch Template",
      actionSection: "templates",
    });
  } else {
    checks.push({
      id: "layout-columns",
      name: "Single-Column Layout",
      status: "pass",
      message: "Your template uses a clean, single-column format that parses perfectly.",
    });
  }

  // Compute final score
  const total = checks.length;
  let scoreSum = 0;
  checks.forEach((c) => {
    if (c.status === "pass") scoreSum += 10;
    else if (c.status === "warning") scoreSum += 6;
    else scoreSum += 2;
  });

  const score = total > 0 ? Math.round((scoreSum / (total * 10)) * 100) : 0;

  return { score, checks };
}
