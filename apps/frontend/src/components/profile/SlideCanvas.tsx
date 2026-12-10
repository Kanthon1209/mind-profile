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
    <div className="flex w-full items-center justify-center px-2 py-4 md:px-4">
      <div
        className={cn(
          "relative aspect-[16/9] w-full max-w-[1280px] overflow-hidden rounded-xl border border-slate-200 shadow-[0_12px_40px_rgba(15,23,42,0.12)]",
          variant === "white" && "bg-white",
          className,
        )}
      >
        {variant === "white" && (
          <div className="absolute inset-x-0 top-0 h-1.5 bg-[#c8102e]" />
        )}
        <div className="relative h-full w-full">{children}</div>
      </div>
    </div>
  );
}