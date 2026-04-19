import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

export function ScrollArea({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "min-h-0 overflow-auto overscroll-contain [scrollbar-color:#94a3b8_transparent]",
        className,
      )}
      {...props}
    />
  );
}
