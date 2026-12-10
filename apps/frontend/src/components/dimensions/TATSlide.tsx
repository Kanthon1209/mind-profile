import { Edit } from "@/components/profile/EditableText";
import { SectionLabel } from "@/components/profile/SectionLabel";
import { SlideCanvas } from "@/components/profile/SlideCanvas";
import { SlideHeader } from "@/components/profile/SlideHeader";
import { SummaryBar } from "@/components/profile/SummaryBar";
import { themeMap } from "@/lib/theme";
import type { TATDimension } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TATSlide({ data }: { data: TATDimension }) {
  return (
    <SlideCanvas>
      <div className="relative flex h-full min-h-0 flex-col">
        <SlideHeader
          hospitalName={<Edit path="hospitalName" />}
          title={<Edit path="dimensions.tat.title" />}
          badge={<Edit path="dimensions.tat.badge" tone="inverse" />}
        />
        <div className="shrink-0 px-4 pt-2">
          <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
            <SectionLabel
              index={<Edit path="dimensions.tat.labels.problemIndex" />}
              title={<Edit path="dimensions.tat.labels.problemTitle" />}
            />
            <p className="text-sm font-bold text-[#c8102e]">
              <Edit path="dimensions.tat.problem.headline" />
            </p>
            <p className="mt-1 text-[11px] text-slate-600">
              <Edit path="dimensions.tat.problem.detail" />
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.problem.tags.map((_, index) => (
                <span
                  key={index}
                  className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] text-[#c8102e]"
                >
                  <Edit path={`dimensions.tat.problem.tags.${index}`} />
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="min-h-0 flex-1 grid grid-cols-3 gap-3 px-4 pb-14 pt-2">
          <ul className="space-y-2 rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel
              index={<Edit path="dimensions.tat.labels.causesIndex" />}
              title={<Edit path="dimensions.tat.labels.causesTitle" />}
            />
            {data.causes.map((cause, index) => {
              const theme = themeMap[cause.theme];
              return (
                <li key={index} className="flex gap-2">
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white",
                      theme.bar,
                    )}
                  >
                    <Edit path={`dimensions.tat.causes.${index}.index`} kind="int" tone="inverse" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800">
                      <Edit path={`dimensions.tat.causes.${index}.title`} />
                    </p>
                    <p className="text-[10px] leading-relaxed text-slate-600">
                      <Edit path={`dimensions.tat.causes.${index}.text`} />
                    </p>
                  </div>
                </li>
              );
            })}
            <p className="rounded bg-red-50 px-2 py-1 text-[10px] font-semibold text-[#c8102e]">
              <Edit path="dimensions.tat.coreConflict" />
            </p>
          </ul>

          <ul className="space-y-2 rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel
              index={<Edit path="dimensions.tat.labels.measuresIndex" />}
              title={<Edit path="dimensions.tat.labels.measuresTitle" />}
            />
            {data.measures.map((measure, index) => {
              const theme = themeMap[measure.theme];
              return (
                <li key={index} className="rounded border border-slate-100 p-2">
                  <span className={cn("text-[10px] font-bold", theme.text)}>
                    <Edit path={`dimensions.tat.measures.${index}.id`} />
                  </span>
                  <p className="text-xs font-semibold text-slate-800">
                    <Edit path={`dimensions.tat.measures.${index}.title`} />
                  </p>
                  <p className="text-[10px] leading-relaxed text-slate-600">
                    <Edit path={`dimensions.tat.measures.${index}.text`} />
                  </p>
                </li>
              );
            })}
          </ul>

          <ul className="space-y-2 rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel
              index={<Edit path="dimensions.tat.labels.progressIndex" />}
              title={<Edit path="dimensions.tat.labels.progressTitle" />}
            />
            {data.progress.map((item, index) => {
              const theme = themeMap[item.theme];
              return (
                <li
                  key={index}
                  className={cn("rounded border px-2 py-2", theme.bg, theme.border)}
                >
                  <span className={cn("text-[10px] font-bold", theme.text)}>
                    <Edit path={`dimensions.tat.progress.${index}.status`} />
                  </span>
                  <p className="text-[10px] leading-relaxed text-slate-700">
                    <Edit path={`dimensions.tat.progress.${index}.text`} />
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
        <SummaryBar>
          <p>
            <Edit path="dimensions.tat.path" />
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            <Edit path="dimensions.tat.footnote" />
          </p>
        </SummaryBar>
      </div>
    </SlideCanvas>
  );
}
