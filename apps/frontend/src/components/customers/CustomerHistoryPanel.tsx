"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  createCustomer,
  duplicateCustomer,
  type CustomerListItem,
} from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CustomerHistoryPanel({
  initialCustomers,
}: {
  initialCustomers: CustomerListItem[];
}) {
  const router = useRouter();
  const [customers, setCustomers] = useState(initialCustomers);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({
    id: "",
    name: "",
    hospitalName: "",
  });
  const [dupFor, setDupFor] = useState<CustomerListItem | null>(null);
  const [dupForm, setDupForm] = useState({ id: "", name: "", hospitalName: "" });

  async function refreshList() {
    const res = await fetch("/api/v1/customers");
    const data = (await res.json()) as { customers: CustomerListItem[] };
    setCustomers(data.customers);
  }

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const newId = createForm.id;
      await createCustomer(createForm);
      setShowCreate(false);
      setCreateForm({ id: "", name: "", hospitalName: "" });
      await refreshList();
      router.push(`/customers/${newId}/edit`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "创建失败");
    } finally {
      setBusy(false);
    }
  }

  async function onDuplicate(e: React.FormEvent) {
    e.preventDefault();
    if (!dupFor) return;
    setBusy(true);
    setError(null);
    try {
      const profile = await duplicateCustomer(dupFor.id, dupForm);
      setDupFor(null);
      setDupForm({ id: "", name: "", hospitalName: "" });
      await refreshList();
      router.push(`/customers/${profile.id}/edit`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "复制失败");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">历史记录</h2>
          <p className="text-sm text-slate-500">
            已保存的客户画像（每位客户一条记录，可再次打开查看或编辑）。
          </p>
        </div>
        <Button onClick={() => setShowCreate(true)}>新建客户画像</Button>
      </div>

      {error ? (
        <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <ul className="space-y-4">
        {customers.map((customer) => (
          <li
            key={customer.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {customer.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {customer.hospitalName}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  保存于 {customer.updatedAt} · 客户 ID：{customer.id}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline">
                  <Link href={`/customers/${customer.id}`}>查看画像</Link>
                </Button>
                <Button asChild>
                  <Link href={`/customers/${customer.id}/edit`}>编辑</Link>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setDupFor(customer);
                    setDupForm({
                      id: `${customer.id}-copy`,
                      name: "",
                      hospitalName: "",
                    });
                  }}
                >
                  复制为模板
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {showCreate ? (
        <Modal title="新建客户画像" onClose={() => setShowCreate(false)}>
          <form className="space-y-3" onSubmit={onCreate}>
            <Field label="客户 ID（英文/数字/连字符）">
              <Input
                required
                pattern="[a-z0-9-]+"
                value={createForm.id}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, id: e.target.value }))
                }
                placeholder="例如 wuhan-demo-lab"
              />
            </Field>
            <Field label="检验科名称">
              <Input
                required
                value={createForm.name}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, name: e.target.value }))
                }
              />
            </Field>
            <Field label="医院名称">
              <Input
                required
                value={createForm.hospitalName}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, hospitalName: e.target.value }))
                }
              />
            </Field>
            <Button disabled={busy} type="submit" className="w-full">
              创建并进入编辑
            </Button>
          </form>
        </Modal>
      ) : null}

      {dupFor ? (
        <Modal title={`复制「${dupFor.name}」`} onClose={() => setDupFor(null)}>
          <form className="space-y-3" onSubmit={onDuplicate}>
            <Field label="新客户 ID">
              <Input
                required
                pattern="[a-z0-9-]+"
                value={dupForm.id}
                onChange={(e) =>
                  setDupForm((f) => ({ ...f, id: e.target.value }))
                }
              />
            </Field>
            <Field label="检验科名称（可选）">
              <Input
                value={dupForm.name}
                onChange={(e) =>
                  setDupForm((f) => ({ ...f, name: e.target.value }))
                }
              />
            </Field>
            <Field label="医院名称（可选）">
              <Input
                value={dupForm.hospitalName}
                onChange={(e) =>
                  setDupForm((f) => ({ ...f, hospitalName: e.target.value }))
                }
              />
            </Field>
            <Button disabled={busy} type="submit" className="w-full">
              复制并进入编辑
            </Button>
          </form>
        </Modal>
      ) : null}
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label className="mb-1.5 block">{label}</Label>
      {children}
    </div>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            关闭
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}