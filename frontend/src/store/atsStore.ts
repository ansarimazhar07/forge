import { create } from "zustand";
import { Resume } from "src/types/resume";

export interface KeywordMatch {
  keyword: string;
  matched: boolean;
  count: number;
}

interface AtsState {
  jobDescription: string;
  keywords: KeywordMatch[];
  atsScore: number;
  suggestions: string[];
  setJobDescription: (jd: string, resume: Resume | null) => void;
  recomputeAts: (resume: Resume | null) => void;
}

// Basic English stop words to filter out when parsing keywords
const STOP_WORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "arent", "as", "at",
  "be", "because", "been", "before", "being", "below", "between", "both", "but", "by", "cant", "cannot", "could",
  "couldnt", "did", "didnt", "do", "does", "doesnt", "doing", "dont", "down", "during", "each", "few", "for",
  "from", "further", "had", "hadnt", "has", "hasnt", "have", "havent", "having", "he", "hed", "hell", "hes",
  "her", "here", "heres", "hers", "herself", "him", "himself", "his", "how", "hows", "i", "id", "ill", "im",
  "ive", "if", "in", "into", "is", "isnt", "it", "its", "itself", "lets", "me", "more", "most", "mustnt", "my",
  "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought", "our", "ours",
  "ourselves", "out", "over", "own", "same", "shant", "she", "shed", "shell", "shes", "should", "shouldnt",
  "so", "some", "such", "than", "that", "thats", "the", "their", "theirs", "them", "themselves", "then",
  "there", "theres", "these", "they", "theyd", "theyll", "theyre", "theyve", "this", "those", "through",
  "to", "too", "under", "until", "up", "very", "was", "wasnt", "we", "wed", "well", "were", "weve", "werent",
  "what", "whats", "when", "whens", "where", "wheres", "which", "while", "who", "whos", "whom", "why", "whys",
  "with", "wont", "would", "wouldnt", "you", "youd", "youll", "youre", "youve", "your", "yours", "yourself",
  "yourselves", "the", "will", "shall", "using", "with", "experience", "work", "job", "role"
]);

// Helper to extract likely keywords (nouns / skills) from job description
function extractKeywords(jd: string): string[] {
  if (!jd.trim()) return [];
  // Split by non-alphanumeric, filter out numbers and small words
  const words = jd
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s]/g, " ")
    .split(/\s+/);
  
  const wordCounts: { [key: string]: number } = {};
  for (const w of words) {
    if (w.length > 2 && !STOP_WORDS.has(w) && !/^\d+$/.test(w)) {
      wordCounts[w] = (wordCounts[w] || 0) + 1;
    }
  }

  // Sort by frequency and take top 15
  return Object.keys(wordCounts)
    .sort((a, b) => wordCounts[b] - wordCounts[a])
    .slice(0, 15);
}

// Helper to search resume text for keywords
function countKeywordMatches(resume: Resume, keyword: string): number {
  const kw = keyword.toLowerCase();
  
  // Aggregate all resume text
  let text = "";
  const info = resume.personalInfo;
  text += ` ${info.fullName} ${info.headline || ""} ${info.location}`;
  text += ` ${resume.summary}`;
  
  for (const exp of resume.experience) {
    text += ` ${exp.company} ${exp.title} ${exp.location || ""} ${exp.bullets.join(" ")}`;
  }
  
  for (const edu of resume.education) {
    text += ` ${edu.institution} ${edu.degree} ${edu.fieldOfStudy || ""}`;
  }
  
  for (const sk of resume.skills) {
    text += ` ${sk.name} ${sk.category || ""}`;
  }
  
  for (const proj of resume.projects) {
    text += ` ${proj.name} ${proj.description} ${proj.bullets.join(" ")}`;
  }
  
  for (const cert of resume.certifications) {
    text += ` ${cert.name} ${cert.issuer}`;
  }
  
  for (const lang of resume.languages) {
    text += ` ${lang.name}`;
  }

  for (const sec of resume.customSections) {
    text += ` ${sec.title} ${sec.content}`;
  }

  // Count occurrences
  const regex = new RegExp(`\\b${kw.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}\\b`, "gi");
  const matches = text.toLowerCase().match(regex);
  return matches ? matches.length : 0;
}

export const useAtsStore = create<AtsState>((set, get) => {
  const calculateAts = (jd: string, resume: Resume | null) => {
    if (!resume) {
      return { keywords: [], atsScore: 0, suggestions: ["Create a resume first."] };
    }

    const kwList = extractKeywords(jd);
    if (kwList.length === 0) {
      return {
        keywords: [],
        atsScore: 0,
        suggestions: ["Add a job description to analyze keyword matches."]
      };
    }

    let matchedCount = 0;
    const keywords: KeywordMatch[] = kwList.map((keyword) => {
      const count = countKeywordMatches(resume, keyword);
      if (count > 0) matchedCount++;
      return { keyword, matched: count > 0, count };
    });

    const matchRate = matchedCount / kwList.length;
    const score = Math.round(matchRate * 100);

    const suggestions: string[] = [];
    if (score < 40) {
      suggestions.push("Critical: Try adding more industry keywords from the job description directly into your skills or experience bullets.");
    } else if (score < 70) {
      suggestions.push("Good start, but missing some key terms. Incorporate unmatched keywords like: " + 
        keywords.filter(k => !k.matched).map(k => `"${k.keyword}"`).slice(0, 3).join(", ")
      );
    } else {
      suggestions.push("Excellent keyword density! Your resume is highly optimized for this job description.");
    }

    // Add structural suggestions
    if (!resume.personalInfo.phone) suggestions.push("Add a contact phone number so recruiters can reach you.");
    if (!resume.personalInfo.email) suggestions.push("Add a contact email address.");
    if (resume.experience.length === 0) suggestions.push("Add at least one professional experience entry.");
    if (resume.skills.length === 0) suggestions.push("Add key skills to help parse quickly.");

    return { keywords, atsScore: score, suggestions };
  };

  return {
    jobDescription: "",
    keywords: [],
    atsScore: 0,
    suggestions: [],

    setJobDescription: (jd, resume) => {
      const results = calculateAts(jd, resume);
      set({
        jobDescription: jd,
        keywords: results.keywords,
        atsScore: results.atsScore,
        suggestions: results.suggestions,
      });
    },

    recomputeAts: (resume) => {
      const { jobDescription } = get();
      const results = calculateAts(jobDescription, resume);
      set({
        keywords: results.keywords,
        atsScore: results.atsScore,
        suggestions: results.suggestions,
      });
    },
  };
});
