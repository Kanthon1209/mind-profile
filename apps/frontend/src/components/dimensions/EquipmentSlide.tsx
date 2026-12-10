import { SlideCanvas } from "@/components/profile/SlideCanvas";
import { SectionLabel } from "@/components/profile/SectionLabel";
import { SlideHeader } from "@/components/profile/SlideHeader";
import { SummaryBar } from "@/components/profile/SummaryBar";
import { themeMap } from "@/lib/theme";
import type { EquipmentDimension } from "@/lib/types";
import { cn } from "@/lib/utils";

export function EquipmentSlide({
  hospitalName,
  data,
}: {
  hospitalName: string;
  data: EquipmentDimension;
}) {
  const maxLocation = Math.max(...data.locations.map((l) => l.count));

  return (
    <SlideCanvas>
      <div className="relative flex h-full min-h-0 flex-col">
        <SlideHeader
          hospitalName={hospitalName}
          title={data.title}
          badge={data.badge}
        />
        <div className="shrink-0 px-4 pt-2">
        <div className="grid grid-cols-6 gap-2">
          {data.summary.map((item) => {
            const theme = themeMap[item.theme];
            return (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm"
              >
                <div className={cn("mb-1 h-1 w-8 rounded", theme.bar)} />
                <p className="text-[10px] text-slate-500">{item.label}</p>
                <p className={cn("text-2xl font-bold", theme.text)}>
                  {item.count}
                </p>
                <p className="text-xs text-slate-500">{item.percent}</p>
              </div>
            );
          })}
          <ActivationCard data={data.activation} />
        </div>
        </div>
        <div className="min-h-0 flex-1 grid grid-cols-12 gap-3 px-4 pb-14 pt-3">
        <div className="col-span-7 rounded-lg border border-slate-200 p-3 shadow-sm">
          <SectionLabel index="01" title="设备构成与主要型号" />
          <div className="space-y-2">
            {data.models.map((model) => {
              const theme = themeMap[model.theme];
              return (
                <div
                  key={model.category}
                  className="rounded border border-slate-100 p-2"
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span
                      className={cn(
                        "rounded px-2 py-0.5 text-[10px] font-bold text-white",
                        theme.bar,
                      )}
                    >
                      {model.category}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {model.count}
                    </span>
                  </div>
                  <p className="whitespace-pre-line text-[10px] leading-relaxed text-slate-700">
                    {model.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="col-span-5 rounded-lg border border-slate-200 p-3 shadow-sm">
          <SectionLabel index="02" title="安装区域分布" />
          <div className="space-y-3">
            {data.locations.map((loc, index) => (
              <div key={loc.name}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-slate-700">{loc.name}</span>
                  <span className="font-bold text-slate-900">{loc.count}台</span>
                </div>
                <div className="h-3 rounded bg-slate-100">
                  <div
                    className={cn(
                      "h-3 rounded",
                      index === 0
                        ? "bg-[#c8102e]"
                        : index === 1
                          ? "bg-blue-600"
                          : "bg-purple-600",
                    )}
                    style={{
                      width: `${(loc.count / maxLocation) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded border border-red-100 bg-red-50 p-2">
            <p className="text-[10px] font-semibold text-[#c8102e]">状态提示</p>
            <p className="text-[10px] leading-relaxed text-slate-700">
              {data.statusNote}
            </p>
          </div>
        </div>
      </div>
        <SummaryBar>
          <p>{data.profile}</p>
          <p className="mt-1 text-[10px] text-slate-400">{data.footnote}</p>
        </SummaryBar>
      </div>
    </SlideCanvas>
  );
}

function ActivationCard({ data }: { data: { inUse: number; idle: number } }) {
  return (
    <div className="col-span-2 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
      <p className="text-[10px] text-slate-500">启用状态</p>
      <div className="mt-2 flex items-end gap-4">
        <div>
          <p className="text-2xl font-bold text-emerald-600">{data.inUse}</p>
          <p className="text-xs text-slate-500">在用</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-700">{data.idle}</p>
          <p className="text-xs text-slate-500">未启用</p>
        </div>
      </div>
    </div>
  );
}