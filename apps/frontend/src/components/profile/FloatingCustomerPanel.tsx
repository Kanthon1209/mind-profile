"use client";

import { Check, ChevronLeft, ChevronRight, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createCustomer,
  listCustomers,
  type CustomerListItem,
} from "@/lib/api";
import { cn } from "@/lib/utils";

const COLLAPSED_KEY = "mind-profile-customer-panel-collapsed";

export function FloatingCustomerPanel({
  currentId,
  currentName,
  currentHospital,
  onEditName,
}: {
  currentId: string;
  currentName: string;
  currentHospital: string;
  onEditName?: () => void;
}) {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [customers, setCustomers] = useState<CustomerListItem[] | null>(null);
  const [listError, setListError] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(COLLAPSED_KEY) === "1") {
      setCollapsed(true);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    setListError(false);
    listCustomers()
      .then((items) => {
        if (!cancelled) setCustomers(items);
      })
      .catch(() => {
        if (!cancelled) setListError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [currentId]);

  function setCollapsedPersist(next: boolean) {
    setCollapsed(next);
    sessionStorage.setItem(COLLAPSED_KEY, next ? "1" : "0");
  }

  const rows = useMemo(() => {
    const current: CustomerListItem = {
      id: currentId,
      name: currentName,
      hospitalName: currentHospital,
      createdAt: "",
      updatedAt: "",
    };
    if (!customers) return [current];
    if (customers.some((item) => item.id === currentId)) return customers;
    return [current, ...customers];
  }, [customers, currentHospital, currentId, currentName]);

  return (
    <>
      {collapsed ? (
        <button
          type="button"
          onClick={() => setCollapsedPersist(false)}
          aria-expanded={false}
          aria-controls="customer-float-panel"
          className="fixed left-0 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-2 rounded-r-xl bg-[#c8102e] px-1.5 py-3 text-white shadow-md transition hover:bg-[#a50d25]"
        >
          <Users className="h-4 w-4" aria-hidden />
          <span className="text-[13px] font-medium tracking-widest [writing-mode:vertical-rl]">
            客户列表
          </span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      ) : (
        <aside
          id="customer-float-panel"
          aria-label="客户"
          className="fixed left-3 top-1/2 z-50 flex w-[268px] max-w-[calc(100%-1.5rem)] -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.12)]"
        >
          <div className="flex items-center justify-between gap-2 px-3.5 pb-1 pt-3">
            <div className="flex min-w-0 items-baseline gap-2">
              <h2 className="text-[15px] font-bold text-slate-900">客户</h2>
              <span className="text-xs text-slate-400">
                {customers ? `共 ${rows.length} 个` : "…"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCollapsedPersist(true)}
              aria-expanded
              aria-label="收起客户列表"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>

          <ul className="max-h-[min(52vh,420px)] space-y-0.5 overflow-y-auto px-2 py-1">
            {listError ? (
              <li className="px-2 py-2 text-xs text-slate-500">客户列表加载失败</li>
            ) : null}
            {rows.map((customer) => {
              const active = customer.id === currentId;
              return (
                <li key={customer.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (!active) router.push(`/customers/${customer.id}`);
                    }}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition",
                      active
                        ? "bg-[#fff1f2] shadow-[inset_3px_0_0_#c8102e]"
                        : "hover:bg-slate-50",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-sm font-semibold",
                        active
                          ? "bg-[#f8d5dc] text-[#c8102e]"
                          : "bg-slate-100 text-slate-500",
                      )}
                      aria-hidden
                    >
                      {initialOf(customer.name)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block truncate text-sm font-bold",
                          active ? "text-[#c8102e]" : "text-slate-900",
                        )}
                      >
                        {customer.name}
                      </span>
                      <span className="block truncate text-xs text-slate-400">
                        {customer.hospitalName}
                      </span>
                    </span>
                    {active ? (
                      <Check
                        className="h-4 w-4 shrink-0 text-[#c8102e]"
                        aria-hidden
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="space-y-1.5 px-3 pb-3 pt-1.5">
            {onEditName ? (
              <button
                type="button"
                onClick={onEditName}
                className="flex h-9 w-full items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800 transition hover:bg-slate-50"
              >
                编辑名称
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex h-10 w-full items-center justify-center rounded-lg bg-[#c8102e] text-sm font-medium text-white shadow-sm transition hover:bg-[#a50d25]"
            >
              ＋ 添加客户
            </button>
          </div>
        </aside>
      )}

      {adding ? (
        <AddCustomerDialog
          onClose={() => setAdding(false)}
          onCreated={(id) => {
            setAdding(false);
            router.push(`/customers/${id}`);
          }}
        />
      ) : null}
    </>
  );
}

function AddCustomerDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (id: string) => void;
}) {
  const titleId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !busy) onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("请填写客户名称");
      return;
    }
    // The create API requires a hospital name. The dialog leaves it optional.
    const trimmedHospital = hospitalName.trim() || trimmedName;
    setBusy(true);
    setError(null);
    try {
      const profile = await createCustomer({
        id: newCustomerId(),
        name: trimmedName,
        hospitalName: trimmedHospital,
      });
      onCreated(profile.id);
    } catch (err) {
      setError(createErrorMessage(err));
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-[440px] rounded-2xl bg-white px-6 pb-5 pt-6 shadow-2xl"
      >
        <h2 id={titleId} className="text-lg font-bold text-slate-900">
          添加客户
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          新建一个客户画像，创建后自动切换到该客户
        </p>
        <form className="mt-5 space-y-4" onSubmit={onSubmit}>
          {error ? (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}
          <div>
            <Label htmlFor="add-customer-name" className="mb-1.5 block">
              客户名称
              <span className="text-[#c8102e]">*</span>
            </Label>
            <Input
              ref={nameRef}
              id="add-customer-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：黄陂区人民医院检验科"
              className="h-11 rounded-lg border-slate-200 shadow-none"
            />
          </div>
          <div>
            <Label htmlFor="add-customer-hospital" className="mb-1.5 block">
              医院名称
            </Label>
            <Input
              id="add-customer-hospital"
              value={hospitalName}
              onChange={(e) => setHospitalName(e.target.value)}
              placeholder="例如：安徽省第二人民医院"
              className="h-11 rounded-lg border-slate-200 shadow-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={onClose}
              className="h-10 rounded-lg px-5"
            >
              取消
            </Button>
            <Button type="submit" disabled={busy} className="h-10 rounded-lg px-5">
              {busy ? "创建中…" : "创建"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function initialOf(name: string): string {
  const trimmed = name.trim();
  return Array.from(trimmed)[0] ?? "客";
}

function newCustomerId(): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `c-${hex}`;
}

function createErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : "";
  if (raw.includes("409") || raw.includes("conflict")) {
    return "创建失败：请重试";
  }
  if (raw.includes("400")) return "创建失败：请检查客户名称";
  return "创建失败，请稍后重试";
}
