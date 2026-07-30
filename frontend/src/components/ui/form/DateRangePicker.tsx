import React from "react";
import { TextField } from "./TextField";
import { ToggleSwitch } from "./ToggleSwitch";

interface DateRangePickerProps {
  id: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  onStartDateChange: (val: string) => void;
  onEndDateChange: (val: string) => void;
  onIsCurrentChange?: (val: boolean) => void;
  showCurrentToggle?: boolean;
  className?: string;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  id,
  startDate,
  endDate = "",
  isCurrent = false,
  onStartDateChange,
  onEndDateChange,
  onIsCurrentChange,
  showCurrentToggle = false,
  className = "",
}) => {
  return (
    <div className={`flex flex-col space-y-3 w-full ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Start Date */}
        <TextField
          id={`${id}-start`}
          label="Start Date"
          type="month"
          value={startDate}
          onChange={onStartDateChange}
          placeholder="YYYY-MM"
        />

        {/* End Date */}
        {!isCurrent && (
          <TextField
            id={`${id}-end`}
            label="End Date"
            type="month"
            value={endDate}
            onChange={onEndDateChange}
            placeholder="YYYY-MM"
            disabled={isCurrent}
          />
        )}
      </div>

      {showCurrentToggle && onIsCurrentChange && (
        <ToggleSwitch
          id={`${id}-current`}
          label="Currently work/study here"
          checked={isCurrent}
          onChange={(checked) => {
            onIsCurrentChange(checked);
            if (checked) {
              onEndDateChange(""); // clear end date if current
            }
          }}
        />
      )}
    </div>
  );
};
