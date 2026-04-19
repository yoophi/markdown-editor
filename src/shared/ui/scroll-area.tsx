import type { HTMLAttributes } from "react";
import { cn } from "@shared/lib/utils";

export function ScrollArea({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "min-h-0 overflow-auto overscroll-contain [scrollbar-color:hsl(var(--muted-foreground))_transparent]",
        className,
      )}
      {...props}
    />
  );
}
