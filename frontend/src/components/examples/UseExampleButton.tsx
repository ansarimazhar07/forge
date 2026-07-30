"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useResumeStore } from "src/store/resumeStore";
import { examplesData } from "src/lib/examples";
import { Resume } from "src/types/resume";
import { ArrowRight } from "lucide-react";

interface UseExampleButtonProps {
  slug: string;
}

export const UseExampleButton: React.FC<UseExampleButtonProps> = ({ slug }) => {
  const router = useRouter();
  const importResume = useResumeStore((state) => state.importResume);

  const handleUse = () => {
    const config = examplesData[slug];
    if (!config) return;

    // Clone the resume with a new ID
    const clone: Resume = JSON.parse(JSON.stringify(config.resume));
    clone.id = crypto.randomUUID();
    clone.createdAt = new Date().toISOString();
    clone.updatedAt = new Date().toISOString();

    importResume(clone);
    router.push("/builder");
  };

  return (
    <button
      onClick={handleUse}
      className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-accent rounded-md px-4 py-2 hover:bg-accent-hover transition-colors shrink-0 cursor-pointer border-0 outline-none"
    >
      Use This Example <ArrowRight className="h-3.5 w-3.5" />
    </button>
  );
};
