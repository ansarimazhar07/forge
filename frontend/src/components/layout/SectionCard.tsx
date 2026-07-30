import React from "react";

interface SectionCardProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
  actions?: React.ReactNode;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  children,
  title,
  description,
  className = "",
  actions,
}) => {
  return (
    <section
      className={`bg-surface border border-border rounded-lg shadow-sm p-5 sm:p-6 ${className}`}
    >
      {(title || actions) && (
        <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
          <div>
            {title && (
              <h2 className="text-lg font-semibold text-text-primary">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm text-text-secondary mt-0.5">
                {description}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div>{children}</div>
    </section>
  );
};
