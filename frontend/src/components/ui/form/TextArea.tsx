import React from "react";

interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  helperText?: string;
  maxLength?: number;
  showCharCount?: boolean;
  required?: boolean;
  className?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
  id,
  label,
  value,
  onChange,
  error,
  helperText,
  maxLength,
  showCharCount = false,
  required = false,
  className = "",
  rows = 4,
  placeholder,
  ...props
}) => {
  const describedBy = error ? `${id}-error` : helperText ? `${id}-helper` : undefined;

  return (
    <div className={`flex flex-col space-y-1.5 w-full ${className}`}>
      <div className="flex justify-between items-center">
        <label htmlFor={id} className="text-sm font-semibold text-text-primary flex items-center">
          {label}
          {required && <span className="text-danger ml-1" aria-hidden="true">*</span>}
        </label>
        {showCharCount && maxLength && (
          <span className="text-xs text-text-secondary" aria-live="polite">
            {value.length} / {maxLength}
          </span>
        )}
      </div>

      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={rows}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={`px-3 py-2 text-sm rounded-md border bg-background text-text-primary shadow-sm outline-none transition-all duration-150 focus:border-accent focus:ring-1 focus:ring-accent resize-y ${
          error ? "border-danger focus:border-danger focus:ring-danger" : "border-border"
        }`}
        {...props}
      />

      {error ? (
        <span id={`${id}-error`} className="text-xs font-medium text-danger animate-in fade-in slide-in-from-top-1 duration-150" role="alert">
          {error}
        </span>
      ) : helperText ? (
        <span id={`${id}-helper`} className="text-xs text-text-secondary">
          {helperText}
        </span>
      ) : null}
    </div>
  );
};
