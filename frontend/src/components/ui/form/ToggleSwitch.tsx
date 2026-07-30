import React from "react";

interface ToggleSwitchProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
  description?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  id,
  label,
  checked,
  onChange,
  className = "",
  description,
}) => {
  return (
    <div className={`flex items-start justify-between gap-4 py-1.5 ${className}`}>
      <div className="flex flex-col">
        <label htmlFor={id} className="text-sm font-semibold text-text-primary cursor-pointer select-none">
          {label}
        </label>
        {description && (
          <span className="text-xs text-text-secondary">
            {description}
          </span>
        )}
      </div>

      <div className="flex items-center h-5">
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          className={`relative inline-flex h-5.5 w-10.5 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 bg-surface border-border ${
            checked ? "bg-accent!" : "bg-border!"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              checked ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    </div>
  );
};
