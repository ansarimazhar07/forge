import React from "react";
import { useUiStore } from "src/store/uiStore";

interface TwoPaneLayoutProps {
  leftPane: React.ReactNode;
  rightPane: React.ReactNode;
  className?: string;
}

export const TwoPaneLayout: React.FC<TwoPaneLayoutProps> = ({
  leftPane,
  rightPane,
  className = "",
}) => {
  const activePreviewPane = useUiStore((state) => state.activePreviewPane);

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 w-full ${className}`}>
      {/* Left Pane (Editor) */}
      <div
        className={`lg:col-span-6 xl:col-span-5 flex flex-col space-y-6 ${
          activePreviewPane === "preview" ? "hidden lg:flex" : "flex"
        }`}
      >
        {leftPane}
      </div>

      {/* Right Pane (Preview) */}
      <div
        className={`lg:col-span-6 xl:col-span-7 flex flex-col ${
          activePreviewPane === "edit" ? "hidden lg:flex" : "flex"
        }`}
      >
        <div className="lg:sticky lg:top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-lg border border-border bg-surface p-4 shadow-sm">
          {rightPane}
        </div>
      </div>
    </div>
  );
};
