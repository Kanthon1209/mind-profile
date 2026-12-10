"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createCustomer } from "@/lib/api";

export function CreateCustomerPortraitPill({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          "whitespace-nowrap rounded-full border border-[#c8102e] bg-white px-4 py-1.5 text-sm font-medium text-[#c8102e] shadow-sm transition hover:bg-red-50"
        }
      >
        新建客户画像
      </button>
      {open ? <CreateCustomerPortraitDialog onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function CreateCustomerPortraitDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ id: "", name: "", hospitalName: "" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const id = form.id;
      await createCustomer(form);
      onClose();
      router.push(`/customers/${id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "创建失败");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:p-8">
      <div
        role="dialog"
        aria-labelledby="create-portrait-title"
        className="relative my-4 w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
          <h2 id="create-portrait-title" className="text-lg font-bold text-slate-900">
            新建客户画像
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
            aria-label="关闭"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form className="space-y-3 px-4 py-4" onSubmit={onSubmit}>
          {error ? (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}
          <div>
            <Label className="mb-1 block">客户 ID（英文/数字/连字符）</Label>
            <Input
              required
              pattern="[a-z0-9-]+"
              value={form.id}
              onChange={(e) => setForm((f) => ({ ...f, id: e.target.value }))}
              placeholder="例如 wuhan-demo-lab"
            />
          </div>
          <div>
            <Label className="mb-1 block">检验科名称</Label>
            <Input
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>
          <div>
            <Label className="mb-1 block">医院名称</Label>
            <Input
              required
              value={form.hospitalName}
              onChange={(e) =>
                setForm((f) => ({ ...f, hospitalName: e.target.value }))
              }
            />
          </div>
          <Button disabled={busy} type="submit" className="w-full">
            {busy ? "创建中…" : "创建并查看画像"}
          </Button>
        </form>
      </div>
    </div>
  );
}