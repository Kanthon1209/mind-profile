"use client";

import { Save } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { updateCustomerProfile } from "@/lib/api";
import { countLeafDiffs, normalizeProfile, setProfilePath } from "@/lib/profileText";
import type { CustomerProfileResponse } from "@/lib/types";

type InlineEditContextValue = {
  draft: CustomerProfileResponse;
  pendingCount: number;
  saving: boolean;
  error: string | null;
  updatePath: (path: string, value: unknown) => void;
  save: () => Promise<void>;
  discard: () => void;
  adopt: (profile: CustomerProfileResponse) => void;
};

const InlineEditContext = createContext<InlineEditContextValue | null>(null);

export function useInlineEdit(): InlineEditContextValue {
  const ctx = useContext(InlineEditContext);
  if (!ctx) {
    throw new Error("Inline edit is only available on the portrait page");
  }
  return ctx;
}

export function InlineEditProvider({
  initial,
  children,
}: {
  initial: CustomerProfileResponse;
  children: ReactNode;
}) {
  const [baseline, setBaseline] = useState(() => normalizeProfile(initial));
  const [draft, setDraft] = useState(() => normalizeProfile(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const baselineRef = useRef(baseline);
  const draftRef = useRef(draft);

  const adopt = useCallback((profile: CustomerProfileResponse) => {
    const next = normalizeProfile(profile);
    baselineRef.current = next;
    draftRef.current = next;
    setBaseline(next);
    setDraft(next);
    setError(null);
  }, []);

  useEffect(() => {
    adopt(initial);
  }, [initial, adopt]);

  const updatePath = useCallback((path: string, value: unknown) => {
    const next = setProfilePath(draftRef.current, path, value);
    draftRef.current = next;
    setDraft(next);
  }, []);

  const discard = useCallback(() => {
    const next = structuredClone(baselineRef.current);
    draftRef.current = next;
    setDraft(next);
    setError(null);
  }, []);

  const save = useCallback(async () => {
    const current = draftRef.current;
    if (!current.name.trim() || !current.hospitalName.trim()) {
      setError("医院名称不能为空");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const saved = await updateCustomerProfile(current.id, current);
      adopt(saved);
    } catch {
      setError("保存失败，请重试");
    } finally {
      setSaving(false);
    }
  }, [adopt]);

  const pendingCount = useMemo(
    () => countLeafDiffs(baseline, draft),
    [baseline, draft],
  );

  const value = useMemo<InlineEditContextValue>(
    () => ({
      draft,
      pendingCount,
      saving,
      error,
      updatePath,
      save,
      discard,
      adopt,
    }),
    [draft, pendingCount, saving, error, updatePath, save, discard, adopt],
  );

  return (
    <InlineEditContext.Provider value={value}>{children}</InlineEditContext.Provider>
  );
}

export function SaveChangesRail({ hidden = false }: { hidden?: boolean }) {
  const { pendingCount, saving, error, save, discard } = useInlineEdit();
  if (hidden || (pendingCount === 0 && !error)) return null;

  return (
    <div
      className="fixed right-3 top-1/2 z-[70] flex w-max max-w-[calc(100vw-1.5rem)] -translate-y-1/2 flex-col items-end gap-1.5"
      data-testid="save-changes-rail"
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => void save()}
          disabled={saving || pendingCount === 0}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#c8102e] px-4 py-2.5 text-sm font-medium text-white shadow-lg transition hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden />
          {saving ? "保存中…" : "保存修改"}
        </button>
        {pendingCount > 0 ? (
          <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c8102e] px-1 text-[11px] font-semibold leading-none text-white ring-2 ring-white">
            {pendingCount}
          </span>
        ) : null}
      </div>
      <button
        type="button"
        onClick={discard}
        disabled={saving || pendingCount === 0}
        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
      >
        取消修改
      </button>
      <p className="text-xs text-slate-500">
        {pendingCount > 0 ? `有 ${pendingCount} 处未保存` : "正在保存"}
      </p>
      {error ? (
        <p className="max-w-40 text-right text-[11px] leading-snug text-[#c8102e]">{error}</p>
      ) : null}
    </div>
  );
}
