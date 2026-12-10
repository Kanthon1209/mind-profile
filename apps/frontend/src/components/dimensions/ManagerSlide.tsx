import { SlideCanvas } from "@/components/profile/SlideCanvas";
import { SectionLabel } from "@/components/profile/SectionLabel";
import { SummaryBar } from "@/components/profile/SummaryBar";
import { themeMap } from "@/lib/theme";
import type { ManagerDimension } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ManagerSlide({ data }: { data: ManagerDimension }) {
  return (
    <SlideCanvas>
      <div className="relative flex h-full min-h-0 flex-col">
        <div className="shrink-0 border-b border-slate-100 px-6 pb-3 pt-5">
          <h2 className="text-2xl font-bold text-slate-900">{data.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{data.subtitle}</p>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-4 pb-14 pt-3">
          <div className="mb-3 rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel index="01" title="职业历程" />
            <div className="grid grid-cols-3 gap-2">
              {data.career.map((item) => {
                const theme = themeMap[item.theme];
                return (
                  <div key={item.period} className="rounded border border-slate-100 p-2">
                    <p className={cn("text-[10px] font-bold", theme.text)}>
                      {item.period}
                    </p>
                    <p className="text-xs font-semibold text-slate-800">
                      {item.title}
                    </p>
                    <p className="text-[10px] text-slate-600">{item.subtitle}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid h-[calc(100%-6.5rem)] min-h-0 grid-cols-3 gap-3">
            <div className="rounded-lg border border-slate-200 p-3 shadow-sm">
              <SectionLabel index="02" title="客户经营与区域管理" />
              <ul className="space-y-2">
                {data.management.map((item) => {
                  const theme = themeMap[item.theme];
                  return (
                    <li key={item.index} className="flex gap-2">
                      <span
                        className={cn(
                          "flex h-5 w-8 shrink-0 items-center justify-center rounded text-[10px] font-bold text-white",
                          theme.bar,
                        )}
                      >
                        {item.index}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-slate-800">
                          {item.title}
                        </p>
                        <p className="text-[10px] leading-relaxed text-slate-600">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 p-3 shadow-sm">
              <SectionLabel index="03" title="项目交付实践" />
              <div className="rounded border border-red-100 bg-red-50 p-3">
                <p className="text-lg font-bold text-[#c8102e]">
                  {data.delivery.highlight}
                </p>
                <p className="text-[10px] text-slate-600">{data.delivery.label}</p>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1">
                {data.delivery.hospitals.map((hospital) => (
                  <span
                    key={hospital}
                    className="rounded bg-slate-100 px-2 py-1 text-center text-[10px] text-slate-700"
                  >
                    {hospital}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[10px] text-slate-600">
                {data.delivery.keywords}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 p-3 shadow-sm">
              <SectionLabel index="04" title="专业资质与荣誉" />
              <div className="space-y-2 text-[10px] leading-relaxed text-slate-700">
                <div>
                  <p className="font-semibold text-blue-700">服务资质</p>
                  <p className="whitespace-pre-line">{data.qualifications.service}</p>
                </div>
                <div>
                  <p className="font-semibold text-emerald-700">认证能力</p>
                  <p>{data.qualifications.certification}</p>
                </div>
                <div>
                  <p className="font-semibold text-orange-700">荣誉表现</p>
                  <p className="whitespace-pre-line">{data.qualifications.honors}</p>
                </div>
              </div>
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