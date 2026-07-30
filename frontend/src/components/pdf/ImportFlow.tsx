"use client";

import React, { useState } from "react";
import { parsePdfResume } from "src/lib/parsing/parser";
import { Resume } from "src/types/resume";
import { useResumeStore } from "src/store/resumeStore";
import { PrimaryButton, SecondaryButton } from "../ui/Button";
import { UploadCloud, CheckCircle2, AlertCircle, FileText, Loader2 } from "lucide-react";

interface ImportFlowProps {
  onComplete: () => void;
  onCancel: () => void;
}

export const ImportFlow: React.FC<ImportFlowProps> = ({ onComplete, onCancel }) => {
  const importResume = useResumeStore((state) => state.importResume);
  
  const [step, setStep] = useState<"upload" | "parsing" | "review" | "error">("upload");
  const [progress, setProgress] = useState(0);
  const [parsedData, setParsedData] = useState<Resume | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  // File drop/selection handler
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    await processFile(files[0]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await processFile(files[0]);
    }
  };

  const processFile = async (file: File) => {
    if (file.type !== "application/pdf") {
      setStep("error");
      setErrorMsg("Invalid file type. Only PDF files are supported.");
      return;
    }

    setStep("parsing");
    setProgress(10);
    
    try {
      const resume = await parsePdfResume(file, (p) => {
        setProgress(p);
      });
      setParsedData(resume);
      setStep("review");
    } catch (e: any) {
      console.error(e);
      setStep("error");
      setErrorMsg(e.message || "An error occurred while parsing the resume PDF.");
    }
  };

  // Review confirmation
  const handleConfirm = () => {
    if (!parsedData) return;
    importResume(parsedData);
    onComplete();
  };

  return (
    <div className="w-full border border-border bg-surface rounded-lg p-6 max-w-2xl mx-auto shadow-sm">
      {/* 1. UPLOAD STEP */}
      {step === "upload" && (
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-bold text-text-primary">Start from an existing resume</h3>
            <p className="text-sm text-text-secondary mt-1">
              Upload your PDF resume. We will extract the text, guess your sections, and import it.
            </p>
          </div>

          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-border hover:border-accent/40 rounded-lg p-10 flex flex-col items-center justify-center bg-background cursor-pointer group transition-all duration-150 relative h-56"
          >
            <input
              id="pdf-upload"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <UploadCloud className="h-10 w-10 text-text-secondary group-hover:text-accent transition-colors mb-4" />
            <span className="text-sm font-semibold text-text-primary">
              Drag and drop your PDF here
            </span>
            <span className="text-xs text-text-secondary mt-1">
              or click to browse from device
            </span>
          </div>

          <div className="flex justify-end gap-3">
            <SecondaryButton onClick={onCancel}>Cancel</SecondaryButton>
          </div>
        </div>
      )}

      {/* 2. PARSING / PROGRESS STEP */}
      {step === "parsing" && (
        <div className="flex flex-col items-center justify-center py-10 space-y-6 text-center">
          <Loader2 className="h-10 w-10 text-accent animate-spin" />
          <div>
            <h3 className="text-base font-bold text-text-primary">Analyzing Resume Content</h3>
            <p className="text-xs text-text-secondary mt-1">
              Extracting text and identifying experiences... (This might run OCR for scanned pages)
            </p>
          </div>

          <div className="w-full max-w-xs bg-border rounded-full h-2">
            <div
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs font-bold text-accent">{progress}% Complete</span>
        </div>
      )}

      {/* 3. REVIEW STEP */}
      {step === "review" && parsedData && (
        <div className="space-y-5">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <CheckCircle2 className="h-5.5 w-5.5 text-success" />
            <div>
              <h3 className="text-base font-bold text-text-primary">Parsing Complete</h3>
              <p className="text-xs text-text-secondary">Please review the extracted details before importing.</p>
            </div>
          </div>

          {/* Quick Summary of Extracted Data */}
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
            <div className="p-3 border border-border bg-background rounded-md space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">Personal Info</span>
              <div className="text-xs space-y-1 text-text-primary">
                <div><strong>Name:</strong> {parsedData.personalInfo.fullName || "(Not found)"}</div>
                <div><strong>Email:</strong> {parsedData.personalInfo.email || "(Not found)"}</div>
                <div><strong>Phone:</strong> {parsedData.personalInfo.phone || "(Not found)"}</div>
                <div><strong>Location:</strong> {parsedData.personalInfo.location || "(Not found)"}</div>
              </div>
            </div>

            <div className="p-3 border border-border bg-background rounded-md space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">Experience Found</span>
              <div className="space-y-2">
                {parsedData.experience.map((exp, idx) => (
                  <div key={idx} className="text-xs border-b border-border/50 pb-1.5 last:border-0 last:pb-0">
                    <strong className="text-text-primary">{exp.title}</strong> at {exp.company}
                    <div className="text-text-secondary text-[10px] mt-0.5">{exp.bullets.length} achievements extracted</div>
                  </div>
                ))}
                {parsedData.experience.length === 0 && <div className="text-xs text-text-secondary italic">None found.</div>}
              </div>
            </div>

            <div className="p-3 border border-border bg-background rounded-md space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">Education Found</span>
              <div className="space-y-1.5">
                {parsedData.education.map((edu, idx) => (
                  <div key={idx} className="text-xs">
                    <strong className="text-text-primary">{edu.degree}</strong> &mdash; {edu.institution}
                  </div>
                ))}
                {parsedData.education.length === 0 && <div className="text-xs text-text-secondary italic">None found.</div>}
              </div>
            </div>

            <div className="p-3 border border-border bg-background rounded-md space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">Skills Extracted</span>
              <div className="flex flex-wrap gap-1.5">
                {parsedData.skills.map((sk) => (
                  <span key={sk.id} className="text-[10px] bg-surface border border-border px-2 py-0.5 rounded-full text-text-primary">
                    {sk.name}
                  </span>
                ))}
                {parsedData.skills.length === 0 && <div className="text-xs text-text-secondary italic">None found.</div>}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center border-t border-border pt-4">
            <span className="text-xs text-danger font-medium flex items-center gap-1">
              <AlertCircle className="h-4 w-4 shrink-0" /> Overwrites current resume draft
            </span>
            <div className="flex gap-3">
              <SecondaryButton onClick={() => setStep("upload")}>Re-upload</SecondaryButton>
              <PrimaryButton onClick={handleConfirm}>Confirm & Import</PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {/* 4. ERROR STEP */}
      {step === "error" && (
        <div className="text-center py-6 space-y-6">
          <div className="flex flex-col items-center">
            <AlertCircle className="h-10 w-10 text-danger mb-3" />
            <h3 className="text-base font-bold text-text-primary">Import Failed</h3>
            <p className="text-sm text-text-secondary mt-1 max-w-sm">{errorMsg}</p>
          </div>

          <div className="flex justify-center gap-3">
            <SecondaryButton onClick={onCancel}>Close</SecondaryButton>
            <PrimaryButton onClick={() => setStep("upload")}>Try Again</PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
};
