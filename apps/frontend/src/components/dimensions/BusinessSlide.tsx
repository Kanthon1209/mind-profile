import { Edit } from "@/components/profile/EditableText";
import { SectionLabel } from "@/components/profile/SectionLabel";
import { SlideCanvas } from "@/components/profile/SlideCanvas";
import { SlideHeader } from "@/components/profile/SlideHeader";
import { themeMap } from "@/lib/theme";
import type { BusinessDimension } from "@/lib/types";
import { cn } from "@/lib/utils";

export function BusinessSlide({ data }: { data: BusinessDimension }) {
  const maxVolume = Math.max(1, ...data.volume.items.map((item) => item.value));

  return (
    <SlideCanvas>
      <div className="relative flex h-full min-h-0 flex-col">
        <SlideHeader
          hospitalName={<Edit path="hospitalName" />}
          title={<Edit path="dimensions.business.title" />}
          badge={<Edit path="dimensions.business.badge" tone="inverse" />}
        />
        <div className="min-h-0 flex-1 grid grid-cols-12 gap-3 px-4 pb-3 pt-2">
          <div className="col-span-4 rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel
              index={<Edit path="dimensions.business.labels.volumeIndex" />}
              title={<Edit path="dimensions.business.labels.volumeTitle" />}
            />
            <p className="mb-2 text-[10px] text-slate-500">
              <Edit path="dimensions.business.labels.volumePrefix" />
              （<Edit path="dimensions.business.volume.unit" />）
            </p>
            <div className="space-y-2">
              {data.volume.items.map((item, index) => {
                const theme = themeMap[item.color];
                return (
                  <div
                    key={index}
                    className="grid grid-cols-[3rem_1fr_2rem] items-center gap-2 text-xs"
                  >
                    <span className="text-slate-600">
                      <Edit path={`dimensions.business.volume.items.${index}.label`} />
                    </span>
                    <div className="h-4 rounded bg-slate-100">
                      <div
                        className={cn("h-4 rounded", theme.bar)}
                        style={{ width: `${(item.value / maxVolume) * 100}%` }}
                      />
                    </div>
                    <span className="text-right font-bold text-slate-800">
                      <Edit
                        path={`dimensions.business.volume.items.${index}.value`}
                        kind="int"
                      />
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-slate-600">
              <Edit path="dimensions.business.volume.observation" />
            </p>
            <p className="mt-2 rounded bg-red-50 p-2 text-[10px] leading-relaxed text-[#c8102e]">
              <Edit path="dimensions.business.volume.opportunity" />
            </p>
          </div>

          <div className="col-span-4 flex flex-col gap-3">
            <div className="rounded-lg border border-slate-200 p-3 shadow-sm">
              <SectionLabel
                index={<Edit path="dimensions.business.labels.projectsIndex" />}
                title={<Edit path="dimensions.business.labels.projectsTitle" />}
              />
              <div className="grid grid-cols-2 gap-2">
                {data.projects.map((project, index) => {
                  const theme = themeMap[project.theme];
                  return (
                    <div
                      key={index}
                      className="rounded border border-slate-100 p-2"
                    >
                      <div className={cn("mb-1 text-xs font-bold", theme.text)}>
                        <Edit path={`dimensions.business.projects.${index}.category`} />
                      </div>
                      {project.lines.map((_, lineIndex) => (
                        <p
                          key={lineIndex}
                          className="text-[10px] leading-relaxed text-slate-600"
                        >
                          <Edit
                            path={`dimensions.business.projects.${index}.lines.${lineIndex}`}
                          />
                        </p>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 shadow-sm">
              <SectionLabel
                index={<Edit path="dimensions.business.labels.matrixIndex" />}
                title={<Edit path="dimensions.business.labels.matrixTitle" />}
              />
              <div className="grid grid-cols-2 gap-2">
                {data.mindrayMatrix.items.map((_, index) => (
                  <div
                    key={index}
                    className="rounded border border-slate-100 bg-slate-50 p-2"
                  >
                    <div className="text-[10px] font-bold text-[#c8102e]">
                      <Edit path={`dimensions.business.mindrayMatrix.items.${index}.label`} />
                    </div>
                    <div className="text-[10px] text-slate-600">
                      <Edit path={`dimensions.business.mindrayMatrix.items.${index}.text`} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[10px] text-amber-700">
                <Edit path="dimensions.business.mindrayMatrix.note" />
              </p>
            </div>
          </div>

          <div className="col-span-4 rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel
              index={<Edit path="dimensions.business.labels.competitorsIndex" />}
              title={<Edit path="dimensions.business.labels.competitorsTitle" />}
            />
            <div className="space-y-2">
              {data.competitors.items.map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    "rounded border p-2",
                    item.highlight
                      ? "border-[#c8102e] bg-red-50/60"
                      : "border-slate-200 bg-white",
                  )}
                >
                  <div className="text-[10px] text-slate-500">
                    <Edit path={`dimensions.business.competitors.items.${index}.category`} />
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    <Edit path={`dimensions.business.competitors.items.${index}.brand`} />
                  </div>
                  <div className="text-xs text-slate-700">
                    <Edit path={`dimensions.business.competitors.items.${index}.model`} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10px] font-semibold text-slate-700">
              <Edit path="dimensions.business.labels.focusLabel" />
            </p>
            <p className="text-[10px] leading-relaxed text-slate-600">
              <Edit path="dimensions.business.competitors.focus" />
            </p>
          </div>
        </div>
      </div>
    </SlideCanvas>
  );
}
