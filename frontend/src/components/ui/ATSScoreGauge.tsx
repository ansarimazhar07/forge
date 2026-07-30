import React from "react";

interface ATSScoreGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export const ATSScoreGauge: React.FC<ATSScoreGaugeProps> = ({
  score,
  size = 120,
  strokeWidth = 10,
  className = "",
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Determine color theme based on score bands
  const getColor = () => {
    if (score >= 85) return "text-success stroke-success";
    if (score >= 60) return "text-warning stroke-warning";
    return "text-danger stroke-danger";
  };

  const getBands = () => {
    if (score >= 85) return "Excellent";
    if (score >= 60) return "Good";
    return "Needs Work";
  };

  return (
    <div className={`flex flex-col items-center justify-center text-center ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-slate-100 dark:stroke-slate-800 fill-none"
            strokeWidth={strokeWidth}
          />
          {/* Foreground circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className={`fill-none transition-all duration-500 ease-out ${getColor()}`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        {/* Central Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold tracking-tight text-text-primary">
            {score}
          </span>
          <span className="text-[10px] uppercase font-bold text-text-secondary">
            Score
          </span>
        </div>
      </div>
      <div className="mt-3">
        <span className="text-xs font-bold text-text-primary">{getBands()}</span>
      </div>
    </div>
  );
};
export default ATSScoreGauge;
