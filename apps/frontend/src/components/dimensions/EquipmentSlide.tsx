import { Edit } from "@/components/profile/EditableText";
import { SectionLabel } from "@/components/profile/SectionLabel";
import { SlideCanvas } from "@/components/profile/SlideCanvas";
import { SlideHeader } from "@/components/profile/SlideHeader";
import { SummaryBar } from "@/components/profile/SummaryBar";
import { themeMap } from "@/lib/theme";
import type { EquipmentDimension } from "@/lib/types";
import { cn } from "@/lib/utils";

export function EquipmentSlide({ data }: { data: EquipmentDimension }) {
  const maxLocation = Math.max(1, ...data.locations.map((loc) => loc.count));

  return (
    <SlideCanvas>
      <div className="relative flex h-full min-h-0 flex-col">
        <SlideHeader
          hospitalName={<Edit path="hospitalName" />}
          title={<Edit path="dimensions.equipment.title" />}
          badge={<Edit path="dimensions.equipment.badge" tone="inverse" />}
        />
        <div className="shrink-0 px-4 pt-2">
          <div className="grid grid-cols-6 gap-2">
            {data.summary.map((item, index) => {
              const theme = themeMap[item.theme];
              return (
                <div
                  key={index}
                  className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm"
                >
                  <div className={cn("mb-1 h-1 w-8 rounded", theme.bar)} />
                  <p className="text-[10px] text-slate-500">
                    <Edit path={`dimensions.equipment.summary.${index}.label`} />
                  </p>
                  <p className={cn("text-2xl font-bold", theme.text)}>
                    <Edit path={`dimensions.equipment.summary.${index}.count`} kind="int" />
                  </p>
                  <p className="text-xs text-slate-500">
                    <Edit path={`dimensions.equipment.summary.${index}.percent`} />
                  </p>
                </div>
              );
            })}
            <ActivationCard />
          </div>
        </div>
        <div className="min-h-0 flex-1 grid grid-cols-12 gap-3 px-4 pb-14 pt-3">
          <div className="col-span-7 rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel
              index={<Edit path="dimensions.equipment.labels.modelsIndex" />}
              title={<Edit path="dimensions.equipment.labels.modelsTitle" />}
            />
            <div className="space-y-2">
              {data.models.map((model, index) => {
                const theme = themeMap[model.theme];
                return (
                  <div
                    key={index}
                    className="rounded border border-slate-100 p-2"
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded px-2 py-0.5 text-[10px] font-bold text-white",
                          theme.bar,
                        )}
                      >
                        <Edit
                          path={`dimensions.equipment.models.${index}.category`}
                          tone="inverse"
                        />
                      </span>
                      <span className="text-[10px] text-slate-500">
                        <Edit path={`dimensions.equipment.models.${index}.count`} />
                      </span>
                    </div>
                    <p className="whitespace-pre-line text-[10px] leading-relaxed text-slate-700">
                      <Edit
                        path={`dimensions.equipment.models.${index}.text`}
                        multiline
                        className="whitespace-pre-line"
                      />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="col-span-5 rounded-lg border border-slate-200 p-3 shadow-sm">
            <SectionLabel
              index={<Edit path="dimensions.equipment.labels.locationsIndex" />}
              title={<Edit path="dimensions.equipment.labels.locationsTitle" />}
            />
            <div className="space-y-3">
              {data.locations.map((loc, index) => (
                <div key={index}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-700">
                      <Edit path={`dimensions.equipment.locations.${index}.name`} />
                    </span>
                    <span className="font-bold text-slate-900">
                      <Edit
                        path={`dimensions.equipment.locations.${index}.count`}
                        kind="int"
                      />
                      <Edit path={`dimensions.equipment.locations.${index}.suffix`} />
                    </span>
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
              <p className="text-[10px] font-semibold text-[#c8102e]">
                <Edit path="dimensions.equipment.labels.statusTitle" />
              </p>
              <p className="text-[10px] leading-relaxed text-slate-700">
                <Edit path="dimensions.equipment.statusNote" />
              </p>
            </div>
          </div>
        </div>
        <SummaryBar>
          <p>
            <Edit path="dimensions.equipment.profile" />
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            <Edit path="dimensions.equipment.footnote" />
          </p>
        </SummaryBar>
      </div>
    </SlideCanvas>
  );
}

function ActivationCard() {
  return (
    <div className="col-span-2 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
      <p className="text-[10px] text-slate-500">
        <Edit path="dimensions.equipment.labels.activationTitle" />
      </p>
      <div className="mt-2 flex items-end gap-4">
        <div>
          <p className="text-2xl font-bold text-emerald-600">
            <Edit path="dimensions.equipment.activation.inUse" kind="int" />
          </p>
          <p className="text-xs text-slate-500">
            <Edit path="dimensions.equipment.labels.inUseLabel" />
          </p>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-700">
            <Edit path="dimensions.equipment.activation.idle" kind="int" />
          </p>
          <p className="text-xs text-slate-500">
            <Edit path="dimensions.equipment.labels.idleLabel" />
          </p>
        </div>
      </div>
    </div>
  );
}
