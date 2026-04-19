import type { InputHTMLAttributes } from "react";
import { cn } from "@shared/lib/utils";

type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string;
};

export function Switch({ className, label, checked, ...props }: SwitchProps) {
  return (
    <label
      className={cn("inline-flex cursor-pointer items-center gap-2", className)}
    >
      <span className="relative inline-flex h-5 w-9 items-center">
        <input
          type="checkbox"
          checked={checked}
          className="peer sr-only"
          {...props}
        />
        <span className="absolute inset-0 rounded-full border border-input bg-input transition-colors peer-checked:bg-primary peer-focus-visible:ring-1 peer-focus-visible:ring-ring" />
        <span className="absolute left-0.5 h-4 w-4 rounded-full bg-background shadow-sm transition-transform peer-checked:translate-x-4 peer-checked:bg-primary-foreground" />
      </span>
      {label ? (
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
      ) : null}
    </label>
  );
}
