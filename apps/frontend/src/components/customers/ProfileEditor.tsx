"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { BusinessDimensionForm } from "@/components/customers/edit/BusinessDimensionForm";
import { EquipmentDimensionForm } from "@/components/customers/edit/EquipmentDimensionForm";
import { ManagerDimensionForm } from "@/components/customers/edit/ManagerDimensionForm";
import { PersonnelDimensionForm } from "@/components/customers/edit/PersonnelDimensionForm";
import { TATDimensionForm } from "@/components/customers/edit/TATDimensionForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { updateCustomerProfile } from "@/lib/api";
import type { CustomerProfileResponse, Dimensions } from "@/lib/types";

const dimensionKeys = [
  ["overview", "01 客户概览"],
  ["personnel", "02 关键人员"],
  ["business", "03 业务体量"],
  ["equipment", "04 设备现状"],
  ["tat", "05 TAT 进展"],
  ["manager", "06 客户经理"],
] as const;

export function ProfileEditor({
  initialProfile,
}: {
  initialProfile: CustomerProfileResponse;
}) {
  const router = useRouter();
  const [profile, setProfile] = useState(initialProfile);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const overview = profile.dimensions.overview;

  async function onSave() {
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const saved = await updateCustomerProfile(profile.id, profile);
      setProfile(saved);
      setMessage("已保存，画像展示页将显示最新内容。");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "保存失败");
    } finally {
      setSaving(false);
    }
  }

  function setDimension<K extends keyof Dimensions>(key: K, value: Dimensions[K]) {
    setProfile((p) => ({
      ...p,
      dimensions: { ...p.dimensions, [key]: value },
    }));
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-xs font-semibold text-[#c8102e]">编辑客户画像</p>
            <h1 className="text-xl font-bold text-slate-900">{profile.name}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link href={`/customers/${profile.id}`}>预览画像</Link>
            </Button>
            <Button onClick={onSave} disabled={saving}>
              {saving ? "保存中…" : "保存"}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {error ? (
          <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}
        {message ? (
          <p className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            {message}
          </p>
        ) : null}

        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold text-slate-800">基本信息</h2>
          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <Label className="mb-1 block">客户 ID</Label>
              <Input value={profile.id} disabled />
            </div>
            <div>
              <Label className="mb-1 block">检验科名称</Label>
              <Input
                value={profile.name}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, name: e.target.value }))
                }
              />
            </div>
            <div>
              <Label className="mb-1 block">医院名称</Label>
              <Input
                value={profile.hospitalName}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, hospitalName: e.target.value }))
                }
              />
            </div>
          </div>
        </section>

        <Tabs defaultValue="overview">
          <TabsList className="mb-4 flex h-auto w-full flex-wrap justify-start">
            {dimensionKeys.map(([key, label]) => (
              <TabsTrigger key={key} value={key}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="overview">
            <EditorCard title="客户概览">
              <OverviewFields
                value={overview}
                onChange={(next) => setDimension("overview", next)}
              />
            </EditorCard>
          </TabsContent>

          <TabsContent value="personnel">
            <EditorCard title="关键人员与职责分工">
              <PersonnelDimensionForm
                value={profile.dimensions.personnel}
                onChange={(v) => setDimension("personnel", v)}
              />
            </EditorCard>
          </TabsContent>

          <TabsContent value="business">
            <EditorCard title="业务体量与竞争格局">
              <BusinessDimensionForm
                value={profile.dimensions.business}
                onChange={(v) => setDimension("business", v)}
              />
            </EditorCard>
          </TabsContent>

          <TabsContent value="equipment">
            <EditorCard title="迈瑞设备现状">
              <EquipmentDimensionForm
                value={profile.dimensions.equipment}
                onChange={(v) => setDimension("equipment", v)}
              />
            </EditorCard>
          </TabsContent>

          <TabsContent value="tat">
            <EditorCard title="MT8000 高峰期 TAT">
              <TATDimensionForm
                value={profile.dimensions.tat}
                onChange={(v) => setDimension("tat", v)}
              />
            </EditorCard>
          </TabsContent>

          <TabsContent value="manager">
            <EditorCard title="客户经理画像">
              <ManagerDimensionForm
                value={profile.dimensions.manager}
                onChange={(v) => setDimension("manager", v)}
              />
            </EditorCard>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function OverviewFields({
  value,
  onChange,
}: {
  value: Dimensions["overview"];
  onChange: (v: Dimensions["overview"]) => void;
}) {
  const fields: { key: keyof Dimensions["overview"]; label: string }[] = useMemo(
    () => [
      { key: "title", label: "封面标题" },
      { key: "subtitle", label: "副标题" },
      { key: "accountManager", label: "客户经理" },
      { key: "date", label: "日期" },
    ],
    [],
  );
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {fields.map((field) => (
        <div key={field.key}>
          <Label className="mb-1 block">{field.label}</Label>
          <Input
            value={value[field.key]}
            onChange={(e) => onChange({ ...value, [field.key]: e.target.value })}
          />
        </div>
      ))}
    </div>
  );
}

function EditorCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">{title}</h3>
      {children}
    </section>
  );
}