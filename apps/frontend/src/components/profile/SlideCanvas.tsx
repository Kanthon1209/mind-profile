"use client";

import { usePortraitStack } from "@/components/profile/PortraitStackContext";
import { cn } from "@/lib/utils";

export function SlideCanvas({
  children,
  className,
  variant = "white",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "white" | "cover";
}) {
  const stacked = usePortraitStack();

  if (stacked) {
    return (
      <div
        className={cn(
          "relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-white",
          className,
        )}
      >
        {variant === "white" ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1.5 bg-[#c8102e]" />
        ) : null}
        <div className="relative h-full w-full overflow-hidden">{children}</div>
      </div>
    );
  }

  return (
    <div className="flex w-full shrink-0 justify-center px-2 py-4 md:px-4">
      <div
        className={cn(
          "relative aspect-[16/9] w-full max-w-[1280px] shrink-0 overflow-hidden rounded-xl border border-slate-200 shadow-[0_12px_40px_rgba(15,23,42,0.12)]",
          variant === "white" && "bg-white",
          className,
        )}
      >
        {variant === "white" ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1.5 bg-[#c8102e]" />
        ) : null}
        <div className="relative h-full w-full overflow-hidden">{children}</div>
      </div>
    </div>
  );
}