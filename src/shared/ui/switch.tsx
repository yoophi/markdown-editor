import type { InputHTMLAttributes } from "react";
import { cn } from "../lib/utils";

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
        <span className="absolute inset-0 rounded-full border border-slate-700 bg-slate-900 transition-colors peer-checked:border-cyan-500 peer-checked:bg-cyan-500/25 peer-focus-visible:ring-2 peer-focus-visible:ring-cyan-400" />
        <span className="absolute left-0.5 h-4 w-4 rounded-full bg-slate-400 transition-transform peer-checked:translate-x-4 peer-checked:bg-cyan-300" />
      </span>
      {label ? (
        <span className="text-xs font-medium text-slate-300">{label}</span>
      ) : null}
    </label>
  );
}
