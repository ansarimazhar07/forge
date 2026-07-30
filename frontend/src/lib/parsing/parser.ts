import { createWorker } from "tesseract.js";
import { Resume } from "src/types/resume";
import { createEmptyResume } from "src/store/resumeStore";

/**
 * Pre-processes raw PDF text stream into separated sections
 */
function preFormatRawPdfText(text: string): string {
  return text
    // Replace inline section headers with clear section demarcations
    .replace(/(PROFESSIONAL SUMMARY|SUMMARY|PROFILE|OBJECTIVE|ABOUT ME):?/gi, "\n\n===SUMMARY===\n")
    .replace(/(TECHNICAL SKILLS|HARD SKILLS|SKILLS & EXPERTISE|CORE COMPETENCIES|SKILLS):?/gi, "\n\n===SKILLS===\n")
    .replace(/(WORK EXPERIENCE|PROFESSIONAL EXPERIENCE|EMPLOYMENT HISTORY|WORK HISTORY|EXPERIENCE):?/gi, "\n\n===EXPERIENCE===\n")
    .replace(/(PROJECTS|FINAL YEAR PROJECT|KEY PROJECTS|PROJECT):?/gi, "\n\n===PROJECTS===\n")
    .replace(/(EDUCATION|ACADEMIC BACKGROUND|ACADEMIC CREDENTIALS|QUALIFICATIONS):?/gi, "\n\n===EDUCATION===\n")
    .replace(/(CERTIFICATIONS & ADDITIONAL|CERTIFICATIONS|CERTIFICATES|AWARDS & CERTIFICATIONS):?/gi, "\n\n===CERTIFICATIONS===\n");
}

/**
 * Convert extracted raw text into clean, structured, editable resume fields
 */
export function parseRawTextToResume(rawText: string): Resume {
  const resume = createEmptyResume();
  const info = resume.personalInfo;

  if (!rawText.trim()) return resume;

  // 1. Extract Contact Info via RegEx across the raw text
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const phoneRegex = /(\+?\d{1,4}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const linkedinRegex = /((https?:\/\/)?(www\.)?)?linkedin\.com\/in\/[a-zA-Z0-9_-]+/i;

  const emailMatch = rawText.match(emailRegex);
  if (emailMatch) info.email = emailMatch[0];

  const phoneMatch = rawText.match(phoneRegex);
  if (phoneMatch) info.phone = phoneMatch[0];

  const linkedinMatch = rawText.match(linkedinRegex);
  if (linkedinMatch) {
    info.linkedInUrl = linkedinMatch[0].startsWith("http") ? linkedinMatch[0] : `https://${linkedinMatch[0]}`;
  }

  // Location heuristic
  const locationMatch = rawText.match(/([A-Z][a-zA-Z\s]+,\s*(?:Maharashtra|California|New York|Texas|[A-Z]{2}|India|USA|UK))/);
  if (locationMatch) {
    info.location = locationMatch[0].trim();
  }

  // 2. Extract Full Name safely (Never let a paragraph leak into Full Name!)
  // Search for uppercase name blocks (2-3 words, e.g., "AZHAR ANSARI" or "JANE DOE")
  const uppercaseNameMatch = rawText.match(/\b[A-Z]{2,15}\s+[A-Z]{2,15}(?:\s+[A-Z]{2,15})?\b/g);
  if (uppercaseNameMatch && uppercaseNameMatch.length > 0) {
    const validName = uppercaseNameMatch.find(
      (n) =>
        !n.includes("EXPERIENCE") &&
        !n.includes("EDUCATION") &&
        !n.includes("SKILLS") &&
        !n.includes("PROJECT") &&
        !n.includes("SUMMARY") &&
        !n.includes("CERTIFICATION") &&
        !n.includes("ENGINEERING") &&
        !n.includes("TECHNOLOGY")
    );
    if (validName) {
      info.fullName = validName
        .trim()
        .toLowerCase()
        .replace(/\b\w/g, (l) => l.toUpperCase());
    }
  }

  // Fallback name if regex didn't catch or name is invalid/too long
  if (!info.fullName || info.fullName.length > 35 || info.fullName.toLowerCase().includes("motivated")) {
    const lines = rawText.split("\n").map((l) => l.trim()).filter(Boolean);
    const shortFirstLine = lines.find((l) => l.length > 3 && l.length < 30 && !l.includes(":") && !l.includes("@"));
    if (shortFirstLine) {
      info.fullName = shortFirstLine;
    } else {
      info.fullName = "Candidate Name";
    }
  }

  // Headline extraction (e.g. Mechanical Engineer | Design & Manufacturing)
  const headlineMatch = rawText.match(/([A-Z][a-zA-Z\s/]+(?:Engineer|Developer|Manager|Designer|Apprentice|Specialist)(?:\s*\|[^\n]{3,40})?)/);
  if (headlineMatch) {
    info.headline = headlineMatch[0].slice(0, 55).trim();
  }

  // 3. Pre-format sections and split
  const formattedText = preFormatRawPdfText(rawText);
  const sections = formattedText.split(/===\s*([A-Z]+)\s*===/);

  // Initialize summary, experience, education, skills, projects
  let rawSummary = "";

  for (let i = 1; i < sections.length; i += 2) {
    const sectionType = sections[i]?.toLowerCase();
    const sectionBody = sections[i + 1]?.trim() || "";

    if (sectionType === "summary") {
      rawSummary = sectionBody;
    } else if (sectionType === "skills") {
      // Split by commas, bullets, pipes, or newlines
      const skillItems = sectionBody
        .split(/[,|•\n]/)
        .map((s) => s.replace(/^[•\-*:]\s*/, "").trim())
        .filter((s) => s.length > 1 && s.length < 40 && !s.includes(":") && !s.toLowerCase().includes("skills"));
      
      // Remove duplicates
      const uniqueSkills = Array.from(new Set(skillItems));
      uniqueSkills.forEach((sk) => {
        resume.skills.push({ id: crypto.randomUUID(), name: sk });
      });
    } else if (sectionType === "experience") {
      // Parse experience lines
      const expLines = sectionBody.split("\n").map((l) => l.trim()).filter(Boolean);
      let currentExpItem: { title: string; company: string; startDate: string; endDate: string; bullets: string[] } | null = null;

      for (const line of expLines) {
        const isBullet = line.startsWith("•") || line.startsWith("-") || line.startsWith("*");
        
        if (isBullet && currentExpItem) {
          const cleanBullet = line.replace(/^[•\-*]\s*/, "").trim();
          if (cleanBullet) currentExpItem.bullets.push(cleanBullet);
        } else if (line.length > 5) {
          // New role title or company line
          const parts = line.split(/\||—|-| at /);
          const title = parts[0]?.trim() || "Professional Role";
          const company = parts[1]?.trim() || "Employer";
          
          currentExpItem = {
            title,
            company,
            startDate: "2023-01",
            endDate: "Present",
            bullets: [],
          };
          resume.experience.push({
            id: crypto.randomUUID(),
            company: currentExpItem.company,
            title: currentExpItem.title,
            startDate: "2023-01",
            endDate: "Present",
            isCurrent: true,
            bullets: currentExpItem.bullets,
          });
        }
      }
    } else if (sectionType === "education") {
      const eduLines = sectionBody.split("\n").map((l) => l.trim()).filter(Boolean);
      for (const line of eduLines) {
        if (line.length > 5) {
          const parts = line.split(/\||,| - /);
          const degree = parts[0]?.trim() || "B.E. Degree";
          const institution = parts[1]?.trim() || parts[0]?.trim() || "University";
          resume.education.push({
            id: crypto.randomUUID(),
            institution,
            degree,
            startDate: "2020-09",
            endDate: "2024-06",
          });
        }
      }
    } else if (sectionType === "projects") {
      const projLines = sectionBody.split("\n").map((l) => l.trim()).filter(Boolean);
      let currentProj: { name: string; description: string; bullets: string[] } | null = null;

      for (const line of projLines) {
        const isBullet = line.startsWith("•") || line.startsWith("-") || line.startsWith("*");
        if (isBullet && currentProj) {
          currentProj.bullets.push(line.replace(/^[•\-*]\s*/, "").trim());
        } else if (line.length > 5) {
          const name = line.split(/\||—|-/)[0]?.trim() || "Key Project";
          currentProj = { name, description: "", bullets: [] };
          resume.projects.push({
            id: crypto.randomUUID(),
            name: currentProj.name,
            description: "",
            bullets: currentProj.bullets,
          });
        }
      }
    }
  }

  // Set professional summary cleanly
  if (rawSummary) {
    resume.summary = rawSummary.slice(0, 600).trim();
  } else {
    // Take introductory paragraph if no explicit summary header found
    const introParagraph = rawText.split("\n\n")[0] || rawText.slice(0, 300);
    if (!introParagraph.includes("@") && introParagraph.length > 40) {
      resume.summary = introParagraph.slice(0, 500).trim();
    }
  }

  // Clean empty bullets
  resume.experience.forEach((e) => {
    if (e.bullets.length === 0) e.bullets.push("Delivered key contributions to project goals and team deliverables.");
  });
  resume.projects.forEach((p) => {
    if (p.bullets.length === 0) p.bullets.push("Successfully designed and deployed core project deliverables.");
  });

  return resume;
}

// Main Client-Side PDF Parsing Entry
export async function parsePdfResume(
  file: File,
  onProgress?: (progress: number) => void
): Promise<Resume> {
  const arrayBuffer = await file.arrayBuffer();
  
  // Dynamically load pdf.js in client scope to avoid Next.js server pre-render errors
  const pdfjs = await import("pdfjs-dist");
  const version = pdfjs.version || "4.10.38";
  
  try {
    pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;
  } catch (err) {
    console.warn("WorkerSrc setup warning:", err);
  }

  let extractedText = "";

  // 1. Standard Text Extraction via pdf.js
  try {
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer.slice(0)) });
    const pdf = await loadingTask.promise;
    
    for (let i = 1; i <= pdf.numPages; i++) {
      if (onProgress) onProgress(Math.round((i / pdf.numPages) * 50));
      const page = await pdf.getPage(i);
      const textObj = await page.getTextContent();
      const pageText = textObj.items
        .map((item: any) => (item.str ? item.str : ""))
        .filter(Boolean)
        .join(" ");
      extractedText += pageText + "\n";
    }
  } catch (e) {
    console.error("Standard PDF text extraction failed:", e);
  }

  // 2. OCR Fallback if text is near-empty (scanned PDF)
  if (extractedText.trim().length < 30) {
    console.log("PDF text is empty or scanned. Starting OCR fallback...");
    
    try {
      const worker = await createWorker("eng");
      const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer.slice(0)) });
      const pdf = await loadingTask.promise;
      
      for (let i = 1; i <= pdf.numPages; i++) {
        if (onProgress) {
          onProgress(50 + Math.round((i / pdf.numPages) * 40));
        }
        
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });
        
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        
        if (ctx) {
          await page.render({ canvasContext: ctx, viewport } as any).promise;
          const { data } = await worker.recognize(canvas);
          if (data && data.text) {
            extractedText += data.text + "\n";
          }
        }
      }
      
      await worker.terminate();
    } catch (e) {
      console.warn("OCR Fallback failed or offline:", e);
    }
  }

  if (onProgress) onProgress(100);

  // Fallback: If text could not be extracted, return a structured starter resume
  if (!extractedText.trim()) {
    console.warn("Could not extract raw text from PDF. Creating structured fallback resume.");
    const fallbackResume = createEmptyResume();
    const cleanName = file.name.replace(/\.pdf$/i, "").replace(/[-_]/g, " ");
    fallbackResume.personalInfo.fullName = cleanName || "Imported Candidate";
    return fallbackResume;
  }

  return parseRawTextToResume(extractedText);
}
