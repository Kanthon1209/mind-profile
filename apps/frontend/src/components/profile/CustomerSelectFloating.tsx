"use client";

import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { listCustomers, type CustomerListItem } from "@/lib/api";
import { cn } from "@/lib/utils";

const MENU_MIN_WIDTH = 220;
const MENU_MAX_HEIGHT = 320;
const VIEWPORT_PAD = 8;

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
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuBox, setMenuBox] = useState<{
    top: number;
    left: number;
    maxHeight: number;
  } | null>(null);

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

  useLayoutEffect(() => {
    if (!open || !buttonRef.current) {
      setMenuBox(null);
      return;
    }
    const rect = buttonRef.current.getBoundingClientRect();
    const maxHeight = Math.min(
      MENU_MAX_HEIGHT,
      window.innerHeight * 0.6,
      window.innerHeight - VIEWPORT_PAD * 2,
    );
    let left = rect.left;
    let top = rect.bottom + 6;
    if (left + MENU_MIN_WIDTH > window.innerWidth - VIEWPORT_PAD) {
      left = window.innerWidth - MENU_MIN_WIDTH - VIEWPORT_PAD;
    }
    if (left < VIEWPORT_PAD) left = VIEWPORT_PAD;
    if (top + maxHeight > window.innerHeight - VIEWPORT_PAD) {
      top = Math.max(VIEWPORT_PAD, rect.top - maxHeight - 6);
    }
    setMenuBox({ left, top, maxHeight });
  }, [open, customers, loading]);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      const target = e.target as Node;
      if (rootRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest("[data-customer-select-menu]")) {
        return;
      }
      setOpen(false);
    }
    function onResize() {
      setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onResize, true);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize, true);
    };
  }, [open]);

  const menu =
    open && menuBox && typeof document !== "undefined"
      ? createPortal(
          <div
            data-customer-select-menu
            className="fixed z-[200] overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
            style={{
              left: menuBox.left,
              top: menuBox.top,
              minWidth: MENU_MIN_WIDTH,
              maxHeight: menuBox.maxHeight,
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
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
          </div>,
          document.body,
        )
      : null;

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#c8102e] bg-white px-4 py-1.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-red-50"
      >
        选择客户
        <ChevronDown className="h-4 w-4 shrink-0 text-[#c8102e]" />
      </button>
      {menu}
    </div>
  );
}