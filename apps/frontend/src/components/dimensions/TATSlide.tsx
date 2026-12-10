import { SlideCanvas } from "@/components/profile/SlideCanvas";
import { SectionLabel } from "@/components/profile/SectionLabel";
import { SlideHeader } from "@/components/profile/SlideHeader";
import { SummaryBar } from "@/components/profile/SummaryBar";
import { themeMap } from "@/lib/theme";
import type { TATDimension } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TATSlide({
  hospitalName,
  data,
}: {
  hospitalName: string;
  data: TATDimension;
}) {
  return (
    <SlideCanvas>
      <div className="relative flex h-full min-h-0 flex-col">
        <SlideHeader
          hospitalName={hospitalName}
          title={data.title}
          badge={data.badge}
        />
        <div className="shrink-0 px-4 pt-2">
        <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
          <SectionLabel index="01" title="当前问题" />
          <p className="text-sm font-bold text-[#c8102e]">{data.problem.headline}</p>
          <p className="mt-1 text-[11px] text-slate-600">{data.problem.detail}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.problem.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] text-[#c8102e]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        </div>
        <div className="min-h-0 flex-1 grid grid-cols-3 gap-3 px-4 pb-14 pt-2">
        <ul className="space-y-2 rounded-lg border border-slate-200 p-3 shadow-sm">
          <SectionLabel index="02" title="原因研判" />
          {data.causes.map((cause) => {
            const theme = themeMap[cause.theme];
            return (
              <li key={cause.index} className="flex gap-2">
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white",
                    theme.bar,
                  )}
                >
                  {cause.index}
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    {cause.title}
                  </p>
                  <p className="text-[10px] leading-relaxed text-slate-600">
                    {cause.text}
                  </p>
                </div>
              </li>
            );
          })}
          <p className="rounded bg-red-50 px-2 py-1 text-[10px] font-semibold text-[#c8102e]">
            {data.coreConflict}
          </p>
        </ul>

        <ul className="space-y-2 rounded-lg border border-slate-200 p-3 shadow-sm">
          <SectionLabel index="03" title="优化措施" />
          {data.measures.map((measure) => {
            const theme = themeMap[measure.theme];
            return (
              <li key={measure.id} className="rounded border border-slate-100 p-2">
                <span className={cn("text-[10px] font-bold", theme.text)}>
                  {measure.id}
                </span>
                <p className="text-xs font-semibold text-slate-800">
                  {measure.title}
                </p>
                <p className="text-[10px] leading-relaxed text-slate-600">
                  {measure.text}
                </p>
              </li>
            );
          })}
        </ul>

        <ul className="space-y-2 rounded-lg border border-slate-200 p-3 shadow-sm">
          <SectionLabel index="04" title="当前进度" />
          {data.progress.map((item) => {
            const theme = themeMap[item.theme];
            return (
              <li
                key={item.status}
                className={cn("rounded border px-2 py-2", theme.bg, theme.border)}
              >
                <span className={cn("text-[10px] font-bold", theme.text)}>
                  {item.status}
                </span>
                <p className="text-[10px] leading-relaxed text-slate-700">
                  {item.text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
        <SummaryBar>
          <p>{data.path}</p>
          <p className="mt-1 text-[10px] text-slate-400">{data.footnote}</p>
        </SummaryBar>
      </div>
    </SlideCanvas>
  );
}