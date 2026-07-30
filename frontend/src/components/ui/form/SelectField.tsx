import React from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  error?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  id,
  label,
  value,
  options,
  onChange,
  error,
  helperText,
  required = false,
  className = "",
  ...props
}) => {
  const describedBy = error ? `${id}-error` : helperText ? `${id}-helper` : undefined;

  return (
    <div className={`flex flex-col space-y-1.5 w-full ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold text-text-primary flex items-center">
        {label}
        {required && <span className="text-danger ml-1" aria-hidden="true">*</span>}
      </label>

      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={`px-3 py-2 text-sm rounded-md border bg-background text-text-primary shadow-sm outline-none transition-all duration-150 focus:border-accent focus:ring-1 focus:ring-accent appearance-none ${
          error ? "border-danger focus:border-danger focus:ring-danger" : "border-border"
        }`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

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
