"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateCustomerProfile } from "@/lib/api";
import type { CustomerProfileResponse } from "@/lib/types";

export function CustomerBasicInfoOverlay({
  profile,
  onClose,
  onSaved,
}: {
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
  }, [profile]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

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
        aria-labelledby="basic-info-title"
        className="relative my-4 w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
          <div>
            <p className="text-xs font-semibold text-[#c8102e]">基本信息</p>
            <h2 id="basic-info-title" className="text-lg font-bold text-slate-900">
              编辑客户名称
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

        <div className="space-y-3 px-4 py-4">
          {error ? (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}
          <div>
            <Label className="mb-1 block">客户 ID</Label>
            <Input value={draft.id} disabled />
          </div>
          <div>
            <Label className="mb-1 block">检验科名称</Label>
            <Input
              value={draft.name}
              onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
            />
          </div>
          <div>
            <Label className="mb-1 block">医院名称</Label>
            <Input
              value={draft.hospitalName}
              onChange={(e) =>
                setDraft((p) => ({ ...p, hospitalName: e.target.value }))
              }
            />
          </div>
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