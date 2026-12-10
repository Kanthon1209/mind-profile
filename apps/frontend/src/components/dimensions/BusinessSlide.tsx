import { SlideCanvas } from "@/components/profile/SlideCanvas";
import { SectionLabel } from "@/components/profile/SectionLabel";
import { SlideHeader } from "@/components/profile/SlideHeader";
import { themeMap } from "@/lib/theme";
import type { BusinessDimension } from "@/lib/types";
import { cn } from "@/lib/utils";

export function BusinessSlide({
  hospitalName,
  data,
}: {
  hospitalName: string;
  data: BusinessDimension;
}) {
  const maxVolume = Math.max(...data.volume.items.map((i) => i.value));

  return (
    <SlideCanvas>
      <div className="relative flex h-full min-h-0 flex-col">
        <SlideHeader
          hospitalName={hospitalName}
          title={data.title}
          badge={data.badge}
        />
        <div className="min-h-0 flex-1 grid grid-cols-12 gap-3 px-4 pb-3 pt-2">
        <div className="col-span-4 rounded-lg border border-slate-200 p-3 shadow-sm">
          <SectionLabel index="01" title="年度业务体量" />
          <p className="mb-2 text-[10px] text-slate-500">
            检测量（{data.volume.unit}）
          </p>
          <div className="space-y-2">
            {data.volume.items.map((item) => {
              const theme = themeMap[item.color];
              return (
                <div key={item.label} className="grid grid-cols-[3rem_1fr_2rem] items-center gap-2 text-xs">
                  <span className="text-slate-600">{item.label}</span>
                  <div className="h-4 rounded bg-slate-100">
                    <div
                      className={cn("h-4 rounded", theme.bar)}
                      style={{ width: `${(item.value / maxVolume) * 100}%` }}
                    />
                  </div>
                  <span className="text-right font-bold text-slate-800">
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[10px] leading-relaxed text-slate-600">
            {data.volume.observation}
          </p>
          <p className="mt-2 rounded bg-red-50 p-2 text-[10px] leading-relaxed text-[#c8102e]">
            {data.volume.opportunity}
          </p>
        </div>

        <div className="col-span-4 flex flex-col gap-3">
          <div className="rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel index="02" title="已开展项目 / 套餐" />
            <div className="grid grid-cols-2 gap-2">
              {data.projects.map((project) => {
                const theme = themeMap[project.theme];
                return (
                  <div
                    key={project.category}
                    className="rounded border border-slate-100 p-2"
                  >
                    <div className={cn("mb-1 text-xs font-bold", theme.text)}>
                      {project.category}
                    </div>
                    {project.lines.map((line) => (
                      <p
                        key={line}
                        className="text-[10px] leading-relaxed text-slate-600"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel index="03" title="迈瑞设备矩阵" />
            <div className="grid grid-cols-2 gap-2">
              {data.mindrayMatrix.items.map((item) => (
                <div
                  key={item.label}
                  className="rounded border border-slate-100 bg-slate-50 p-2"
                >
                  <div className="text-[10px] font-bold text-[#c8102e]">
                    {item.label}
                  </div>
                  <div className="text-[10px] text-slate-600">{item.text}</div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-amber-700">
              {data.mindrayMatrix.note}
            </p>
          </div>
        </div>

        <div className="col-span-4 rounded-lg border border-slate-200 p-3 shadow-sm">
          <SectionLabel index="04" title="竞品设备格局" />
          <div className="space-y-2">
            {data.competitors.items.map((item) => (
              <div
                key={item.category + item.brand}
                className={cn(
                  "rounded border p-2",
                  item.highlight
                    ? "border-[#c8102e] bg-red-50/60"
                    : "border-slate-200 bg-white",
                )}
              >
                <div className="text-[10px] text-slate-500">{item.category}</div>
                <div className="text-sm font-bold text-slate-900">
                  {item.brand}
                </div>
                <div className="text-xs text-slate-700">{item.model}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[10px] font-semibold text-slate-700">
            竞争焦点
          </p>
          <p className="text-[10px] leading-relaxed text-slate-600">
            {data.competitors.focus}
          </p>
        </div>
        </div>
      </div>
    </SlideCanvas>
  );
}