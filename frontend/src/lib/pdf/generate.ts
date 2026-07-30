import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Resume, SectionKey } from "src/types/resume";

// Word wrapping utility using pdf-lib font measurements
function wrapText(text: string, maxWidth: number, font: any, fontSize: number): string[] {
  if (!text) return [];
  const paragraphs = text.split("\n");
  const resultLines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/);
    let currentLine = "";

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const width = font.widthOfTextAtSize(testLine, fontSize);
      if (width > maxWidth) {
        if (currentLine) {
          resultLines.push(currentLine);
        }
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      resultLines.push(currentLine);
    }
  }
  return resultLines;
}

export async function generateResumePdf(resume: Resume): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();

  // Standard Letter dimensions: 8.5 x 11 inches = 612 x 792 points
  const PAGE_WIDTH = 612;
  const PAGE_HEIGHT = 792;
  const MARGIN_LEFT = 50;
  const MARGIN_RIGHT = 50;
  const MARGIN_TOP = 45;
  const MARGIN_BOTTOM = 45;
  const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN_TOP;

  // Fonts setup
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Styling palette
  const colorPrimary = rgb(0.1, 0.14, 0.2); // Dark Slate (#1A2433)
  const colorSecondary = rgb(0.38, 0.45, 0.52); // Muted Slate (#617385)
  const colorAccent = rgb(0.12, 0.38, 0.88); // Professional Blue (#1F61E0)
  const colorLine = rgb(0.85, 0.88, 0.92); // Divider Gray

  // Safe page increment check
  const checkPageBoundary = (neededHeight: number) => {
    if (y - neededHeight < MARGIN_BOTTOM) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = PAGE_HEIGHT - MARGIN_TOP;
      return true;
    }
    return false;
  };

  const drawText = (text: string, xOffset: number, size: number, font: any, color = colorPrimary) => {
    page.drawText(text, {
      x: MARGIN_LEFT + xOffset,
      y,
      size,
      font,
      color,
    });
  };

  const drawLine = () => {
    page.drawLine({
      start: { x: MARGIN_LEFT, y: y + 2 },
      end: { x: PAGE_WIDTH - MARGIN_RIGHT, y: y + 2 },
      thickness: 0.75,
      color: colorLine,
    });
  };

  // 1. Header Rendering
  const name = resume.personalInfo.fullName || "Your Full Name";
  drawText(name, 0, 22, fontBold, colorPrimary);
  y -= 24;

  if (resume.personalInfo.headline) {
    drawText(resume.personalInfo.headline, 0, 11, fontOblique, colorAccent);
    y -= 16;
  }

  // Contact Info Line (Wrapped cleanly if long)
  const contacts: string[] = [];
  if (resume.personalInfo.email) contacts.push(resume.personalInfo.email);
  if (resume.personalInfo.phone) contacts.push(resume.personalInfo.phone);
  if (resume.personalInfo.location) contacts.push(resume.personalInfo.location);
  if (resume.personalInfo.linkedInUrl) contacts.push("LinkedIn");
  if (resume.personalInfo.portfolioUrl) contacts.push("Portfolio");

  if (contacts.length > 0) {
    const contactString = contacts.join("   |   ");
    const contactLines = wrapText(contactString, CONTENT_WIDTH, fontRegular, 9);
    for (const line of contactLines) {
      drawText(line, 0, 9, fontRegular, colorSecondary);
      y -= 13;
    }
  }

  y -= 4;
  drawLine();
  y -= 14;

  // Helper to render entry title & right-aligned dates without overlap
  const drawTitleAndDates = (titleText: string, dateText: string, titleFontSize = 10) => {
    const dateWidth = dateText ? fontRegular.widthOfTextAtSize(dateText, 8.5) : 0;
    const maxTitleWidth = dateWidth > 0 ? CONTENT_WIDTH - dateWidth - 15 : CONTENT_WIDTH;

    const wrappedTitleLines = wrapText(titleText, maxTitleWidth, fontBold, titleFontSize);

    // Draw first title line
    const firstLine = wrappedTitleLines[0] || titleText;
    checkPageBoundary(14);
    drawText(firstLine, 0, titleFontSize, fontBold, colorPrimary);

    // Draw date on right margin aligned with first line
    if (dateText) {
      page.drawText(dateText, {
        x: PAGE_WIDTH - MARGIN_RIGHT - dateWidth,
        y,
        size: 8.5,
        font: fontRegular,
        color: colorSecondary,
      });
    }
    y -= 14;

    // Draw remaining title lines if any
    for (let i = 1; i < wrappedTitleLines.length; i++) {
      checkPageBoundary(13);
      drawText(wrappedTitleLines[i], 0, titleFontSize, fontBold, colorPrimary);
      y -= 13;
    }
  };

  // 2. Render Sections In Configured Order
  const renderSection = (key: SectionKey) => {
    switch (key) {
      case "summary": {
        if (!resume.summary) return;
        checkPageBoundary(45);

        drawText("PROFESSIONAL SUMMARY", 0, 11, fontBold, colorAccent);
        y -= 12;
        drawLine();
        y -= 14;

        const lines = wrapText(resume.summary, CONTENT_WIDTH, fontRegular, 9.5);
        for (const line of lines) {
          checkPageBoundary(13);
          drawText(line, 0, 9.5, fontRegular, colorPrimary);
          y -= 13;
        }
        y -= 10;
        break;
      }

      case "experience": {
        if (resume.experience.length === 0) return;
        checkPageBoundary(50);

        drawText("WORK EXPERIENCE", 0, 11, fontBold, colorAccent);
        y -= 12;
        drawLine();
        y -= 14;

        for (const exp of resume.experience) {
          checkPageBoundary(40);

          const companyStr = exp.company ? ` at ${exp.company}` : "";
          const fullTitle = `${exp.title}${companyStr}`;
          const dateStr = `${exp.startDate || ""} - ${exp.isCurrent ? "Present" : exp.endDate || "Present"}${
            exp.location ? ` | ${exp.location}` : ""
          }`;

          drawTitleAndDates(fullTitle, dateStr, 10);

          // Bullets
          for (const bullet of exp.bullets) {
            if (!bullet.trim()) continue;
            const bulletLines = wrapText(bullet, CONTENT_WIDTH - 14, fontRegular, 9);

            checkPageBoundary(13);
            page.drawText("•", { x: MARGIN_LEFT + 4, y, size: 9, font: fontRegular, color: colorPrimary });

            for (let i = 0; i < bulletLines.length; i++) {
              if (i > 0) checkPageBoundary(12);
              drawText(bulletLines[i], 14, 9, fontRegular, colorPrimary);
              y -= 12;
            }
          }
          y -= 6;
        }
        y -= 8;
        break;
      }

      case "education": {
        if (resume.education.length === 0) return;
        checkPageBoundary(50);

        drawText("EDUCATION", 0, 11, fontBold, colorAccent);
        y -= 12;
        drawLine();
        y -= 14;

        for (const edu of resume.education) {
          checkPageBoundary(35);

          const studyStr = edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : "";
          const fullDegree = `${edu.degree}${studyStr}`;
          const dateStr = `${edu.startDate || ""} - ${edu.endDate || "Present"}`;

          drawTitleAndDates(fullDegree, dateStr, 10);

          checkPageBoundary(13);
          const gpaText = edu.gpa ? `  (GPA: ${edu.gpa})` : "";
          drawText(`${edu.institution}${gpaText}`, 0, 9, fontRegular, colorSecondary);
          y -= 14;
        }
        y -= 6;
        break;
      }

      case "skills": {
        if (resume.skills.length === 0) return;
        checkPageBoundary(45);

        drawText("TECHNICAL SKILLS", 0, 11, fontBold, colorAccent);
        y -= 12;
        drawLine();
        y -= 14;

        const categories: { [key: string]: string[] } = {};
        const uncategorized: string[] = [];

        resume.skills.forEach((sk) => {
          if (sk.category) {
            if (!categories[sk.category]) categories[sk.category] = [];
            categories[sk.category].push(sk.name);
          } else {
            uncategorized.push(sk.name);
          }
        });

        const rows: string[] = [];
        Object.entries(categories).forEach(([cat, list]) => {
          rows.push(`${cat}: ${list.join(", ")}`);
        });
        if (uncategorized.length > 0) {
          rows.push(`${Object.keys(categories).length > 0 ? "Other Skills: " : ""}${uncategorized.join(", ")}`);
        }

        for (const row of rows) {
          const rowLines = wrapText(row, CONTENT_WIDTH, fontRegular, 9.5);
          for (const line of rowLines) {
            checkPageBoundary(13);
            drawText(line, 0, 9.5, fontRegular, colorPrimary);
            y -= 13;
          }
        }
        y -= 10;
        break;
      }

      case "projects": {
        if (resume.projects.length === 0) return;
        checkPageBoundary(50);

        drawText("KEY PROJECTS", 0, 11, fontBold, colorAccent);
        y -= 12;
        drawLine();
        y -= 14;

        for (const proj of resume.projects) {
          checkPageBoundary(35);

          drawTitleAndDates(proj.name, proj.url || "", 10);

          if (proj.description) {
            const descLines = wrapText(proj.description, CONTENT_WIDTH, fontRegular, 9);
            for (const line of descLines) {
              checkPageBoundary(12);
              drawText(line, 0, 9, fontRegular, colorPrimary);
              y -= 12;
            }
          }

          for (const bullet of proj.bullets) {
            if (!bullet.trim()) continue;
            const bulletLines = wrapText(bullet, CONTENT_WIDTH - 14, fontRegular, 9);

            checkPageBoundary(13);
            page.drawText("•", { x: MARGIN_LEFT + 4, y, size: 9, font: fontRegular, color: colorPrimary });

            for (let i = 0; i < bulletLines.length; i++) {
              if (i > 0) checkPageBoundary(12);
              drawText(bulletLines[i], 14, 9, fontRegular, colorPrimary);
              y -= 12;
            }
          }
          y -= 6;
        }
        y -= 8;
        break;
      }

      case "certifications": {
        if (resume.certifications.length === 0) return;
        checkPageBoundary(45);

        drawText("CERTIFICATIONS", 0, 11, fontBold, colorAccent);
        y -= 12;
        drawLine();
        y -= 14;

        for (const cert of resume.certifications) {
          checkPageBoundary(13);
          const dateStr = cert.dateEarned ? ` (${cert.dateEarned})` : "";
          drawText(`•  ${cert.name} - ${cert.issuer}${dateStr}`, 0, 9.5, fontRegular, colorPrimary);
          y -= 13;
        }
        y -= 10;
        break;
      }

      case "languages": {
        if (resume.languages.length === 0) return;
        checkPageBoundary(45);

        drawText("LANGUAGES", 0, 11, fontBold, colorAccent);
        y -= 12;
        drawLine();
        y -= 14;

        const langItems = resume.languages.map((l) => `${l.name} (${l.proficiency})`).join("   |   ");
        const langLines = wrapText(langItems, CONTENT_WIDTH, fontRegular, 9.5);
        for (const line of langLines) {
          checkPageBoundary(13);
          drawText(line, 0, 9.5, fontRegular, colorPrimary);
          y -= 13;
        }
        y -= 10;
        break;
      }

      default: {
        const custom = resume.customSections.find((sec) => sec.id === key);
        if (!custom || !custom.content) return;
        checkPageBoundary(45);

        drawText(custom.title.toUpperCase(), 0, 11, fontBold, colorAccent);
        y -= 12;
        drawLine();
        y -= 14;

        const lines = wrapText(custom.content, CONTENT_WIDTH, fontRegular, 9.5);
        for (const line of lines) {
          checkPageBoundary(13);
          drawText(line, 0, 9.5, fontRegular, colorPrimary);
          y -= 13;
        }
        y -= 10;
        break;
      }
    }
  };

  for (const key of resume.sectionOrder) {
    renderSection(key);
  }

  return await pdfDoc.save();
}
