"use client";

import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { listCustomers, type CustomerListItem } from "@/lib/api";
import { cn } from "@/lib/utils";

export function CustomerSelectFloating({
  currentId,
  className,
}: {
  currentId: string;
  className?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [customers, setCustomers] = useState<CustomerListItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setCustomers(await listCustomers());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open || customers) return;
    void load();
  }, [open, customers, load]);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 rounded-full border border-[#c8102e] bg-white px-4 py-1.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-red-50"
      >
        选择客户
        <ChevronDown className="h-4 w-4 text-[#c8102e]" />
      </button>
      {open ? (
        <div className="absolute left-0 z-50 mt-2 max-h-[min(320px,60vh)] min-w-[220px] overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
          {loading ? (
            <p className="px-3 py-2 text-sm text-slate-500">加载中…</p>
          ) : null}
          {customers?.map((c) => (
            <button
              key={c.id}
              type="button"
              className={cn(
                "block w-full px-3 py-2 text-left text-sm hover:bg-slate-50",
                c.id === currentId && "bg-red-50 font-medium text-[#c8102e]",
              )}
              onClick={() => {
                setOpen(false);
                if (c.id !== currentId) router.push(`/customers/${c.id}`);
              }}
            >
              {c.name}
            </button>
          ))}
          {customers && customers.length === 0 ? (
            <p className="px-3 py-2 text-sm text-slate-500">暂无已保存客户</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}