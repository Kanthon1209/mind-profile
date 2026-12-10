import type { ReactNode } from "react";

import { Edit } from "@/components/profile/EditableText";
import { SlideCanvas } from "@/components/profile/SlideCanvas";
import { SlideHeader } from "@/components/profile/SlideHeader";
import { SummaryBar } from "@/components/profile/SummaryBar";
import { themeMap } from "@/lib/theme";
import type { PersonnelDimension } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PersonnelSlide({
  data,
  overlay,
}: {
  data: PersonnelDimension;
  overlay?: ReactNode;
}) {
  return (
    <SlideCanvas>
      <div className="relative flex h-full min-h-0 flex-col">
        <SlideHeader
          hospitalName={<Edit path="hospitalName" />}
          title={<Edit path="dimensions.personnel.title" />}
          badge={<Edit path="dimensions.personnel.badge" tone="inverse" />}
        />
        <div className="min-h-0 flex-1 px-6 pb-14 pt-2">
          <div className="relative mx-auto w-full max-w-4xl">
            <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex gap-3">
                <div className="h-full w-1 rounded-full bg-[#c8102e]" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900">
                      <Edit path="dimensions.personnel.director.name" />
                    </h3>
                    <span className="text-sm font-semibold text-[#c8102e]">
                      <Edit path="dimensions.personnel.director.role" />
                    </span>
                    {data.director.tags.map((_, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-red-50 px-2 py-0.5 text-xs text-[#c8102e]"
                      >
                        <Edit path={`dimensions.personnel.director.tags.${index}`} />
                      </span>
                    ))}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    <Edit path="dimensions.personnel.director.headline" />
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    <Edit path="dimensions.personnel.director.description" />
                  </p>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-2 h-8 w-px bg-slate-300" />
            <div className="relative">
              {overlay ? (
                <div className="pointer-events-none absolute inset-0 z-50">
                  <div className="pointer-events-auto absolute right-full top-1/2 mr-3 -translate-y-1/2">
                    {overlay}
                  </div>
                </div>
              ) : null}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {data.leaders.map((leader, index) => {
                  const theme = themeMap[leader.theme];
                  const base = `dimensions.personnel.leaders.${index}`;
                  return (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                    >
                      <div className={cn("mb-2 h-1 rounded-full", theme.bar)} />
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold text-slate-900">
                          <Edit path={`${base}.name`} />
                        </h4>
                        <span className={cn("text-xs font-semibold", theme.text)}>
                          <Edit path={`${base}.role`} />
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-slate-800">
                        <Edit path={`${base}.headline`} />
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                        <Edit path={`${base}.description`} />
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {leader.tags.map((_, tagIndex) => (
                          <span
                            key={tagIndex}
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px]",
                              theme.badge,
                            )}
                          >
                            <Edit path={`${base}.tags.${tagIndex}`} />
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <SummaryBar>
          <p>
            <Edit path="dimensions.personnel.coordination" />
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            <Edit path="dimensions.personnel.footnote" />
          </p>
        </SummaryBar>
      </div>
    </SlideCanvas>
  );
}
