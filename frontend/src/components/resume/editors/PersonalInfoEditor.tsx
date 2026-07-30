"use client";

import React from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextField } from "../../ui/form/TextField";

export const PersonalInfoEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);

  if (!currentResume) return null;

  const info = currentResume.personalInfo;

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          id="fullName"
          label="Full Name"
          value={info.fullName}
          onChange={(val) => updatePersonalInfo({ fullName: val })}
          placeholder="John Doe"
          required
        />
        <TextField
          id="headline"
          label="Professional Headline"
          value={info.headline || ""}
          onChange={(val) => updatePersonalInfo({ headline: val })}
          placeholder="Senior Software Engineer"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          id="email"
          label="Email Address"
          type="email"
          value={info.email}
          onChange={(val) => updatePersonalInfo({ email: val })}
          placeholder="john.doe@example.com"
          required
        />
        <TextField
          id="phone"
          label="Phone Number"
          type="tel"
          value={info.phone}
          onChange={(val) => updatePersonalInfo({ phone: val })}
          placeholder="+1 (555) 123-4567"
        />
      </div>

      <TextField
        id="location"
        label="Location (City, State/Country)"
        value={info.location}
        onChange={(val) => updatePersonalInfo({ location: val })}
        placeholder="New York, NY"
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          id="linkedInUrl"
          label="LinkedIn Profile URL"
          type="url"
          value={info.linkedInUrl || ""}
          onChange={(val) => updatePersonalInfo({ linkedInUrl: val })}
          placeholder="https://linkedin.com/in/johndoe"
        />
        <TextField
          id="portfolioUrl"
          label="Portfolio / Website URL"
          type="url"
          value={info.portfolioUrl || ""}
          onChange={(val) => updatePersonalInfo({ portfolioUrl: val })}
          placeholder="https://johndoe.dev"
        />
      </div>
    </div>
  );
};
