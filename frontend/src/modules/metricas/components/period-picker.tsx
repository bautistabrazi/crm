import { cn } from "@/lib/cn";
import { periods } from "../period";
import type { PeriodId } from "../types";

interface PeriodPickerProps {
  value: PeriodId;
  onChange: (period: PeriodId) => void;
}

export function PeriodPicker({ value, onChange }: PeriodPickerProps) {
  return (
    <div
      role="group"
      aria-label="Período"
      className="flex max-w-full gap-1 overflow-x-auto rounded-xl border border-border bg-surface p-1"
    >
      {periods.map((period) => (
        <button
          key={period.id}
          type="button"
          aria-pressed={value === period.id}
          onClick={() => onChange(period.id)}
          className={cn(
            "h-8 shrink-0 rounded-lg px-3 text-sm font-medium transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            value === period.id
              ? "bg-foreground text-background"
              : "text-muted hover:bg-background hover:text-foreground",
          )}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
}
