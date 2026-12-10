"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";

import { BusinessDimensionForm } from "@/components/customers/edit/BusinessDimensionForm";
import { EquipmentDimensionForm } from "@/components/customers/edit/EquipmentDimensionForm";
import { ManagerDimensionForm } from "@/components/customers/edit/ManagerDimensionForm";
import { PersonnelDimensionForm } from "@/components/customers/edit/PersonnelDimensionForm";
import { TATDimensionForm } from "@/components/customers/edit/TATDimensionForm";
import { Button } from "@/components/ui/button";
import { updateCustomerProfile } from "@/lib/api";
import type {
  CustomerProfileResponse,
  Dimensions,
  PortraitDimensionKey,
} from "@/lib/types";
import { DIMENSION_LABELS } from "@/lib/types";

const titles: Record<PortraitDimensionKey, string> = {
  personnel: "关键人员与职责分工",
  business: "业务体量与竞争格局",
  equipment: "迈瑞设备现状",
  tat: "MT8000 高峰期 TAT",
  manager: "客户经理画像",
};

export function DimensionEditOverlay({
  dimension,
  profile,
  onClose,
  onSaved,
}: {
  dimension: PortraitDimensionKey;
  profile: CustomerProfileResponse;
  onClose: () => void;
  onSaved: (profile: CustomerProfileResponse) => void;
}) {
  const [draft, setDraft] = useState(profile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDraft(profile);
    setError(null);
  }, [profile, dimension]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function setDimension<K extends keyof Dimensions>(key: K, value: Dimensions[K]) {
    setDraft((p) => ({
      ...p,
      dimensions: { ...p.dimensions, [key]: value },
    }));
  }

  async function onSave() {
    setSaving(true);
    setError(null);
    try {
      const saved = await updateCustomerProfile(draft.id, draft);
      onSaved(saved);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "保存失败");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:p-8">
      <div
        role="dialog"
        aria-labelledby="dimension-edit-title"
        className="relative my-4 w-full max-w-3xl rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
          <div>
            <p className="text-xs font-semibold text-[#c8102e]">
              {DIMENSION_LABELS[dimension]}
            </p>
            <h2 id="dimension-edit-title" className="text-lg font-bold text-slate-900">
              修改 · {titles[dimension]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
            aria-label="关闭"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[min(70vh,720px)] overflow-y-auto px-4 py-4">
          {error ? (
            <p className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}
          {dimension === "personnel" ? (
            <PersonnelDimensionForm
              value={draft.dimensions.personnel}
              onChange={(v) => setDimension("personnel", v)}
            />
          ) : null}
          {dimension === "business" ? (
            <BusinessDimensionForm
              value={draft.dimensions.business}
              onChange={(v) => setDimension("business", v)}
            />
          ) : null}
          {dimension === "equipment" ? (
            <EquipmentDimensionForm
              value={draft.dimensions.equipment}
              onChange={(v) => setDimension("equipment", v)}
            />
          ) : null}
          {dimension === "tat" ? (
            <TATDimensionForm
              value={draft.dimensions.tat}
              onChange={(v) => setDimension("tat", v)}
            />
          ) : null}
          {dimension === "manager" ? (
            <ManagerDimensionForm
              value={draft.dimensions.manager}
              onChange={(v) => setDimension("manager", v)}
            />
          ) : null}
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 px-4 py-3">
          <Button type="button" variant="outline" onClick={onClose}>
            取消
          </Button>
          <Button type="button" onClick={onSave} disabled={saving}>
            {saving ? "保存中…" : "保存"}
          </Button>
        </div>
      </div>
    </div>
  );
}