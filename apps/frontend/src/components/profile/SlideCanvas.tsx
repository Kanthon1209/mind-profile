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
  return (
    <div className="flex w-full justify-center px-2 py-4 md:px-4">
      <div
        className={cn(
          "relative isolate aspect-[16/9] w-full max-w-[1280px] overflow-hidden rounded-xl border border-slate-200 shadow-[0_12px_40px_rgba(15,23,42,0.12)]",
          variant === "white" && "bg-white",
          className,
        )}
      >
        {variant === "white" ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1.5 bg-[#c8102e]" />
        ) : null}
        {/* Explicit positioned stage so Next/Image fill cannot escape the 16:9 box */}
        <div className="absolute inset-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}