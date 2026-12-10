"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ThemeColor } from "@/lib/types";

export const THEME_OPTIONS: ThemeColor[] = [
  "red",
  "blue",
  "orange",
  "purple",
  "green",
  "pink",
];

const THEME_LABELS: Record<ThemeColor, string> = {
  red: "红色",
  blue: "蓝色",
  orange: "橙色",
  purple: "紫色",
  green: "绿色",
  pink: "粉色",
};

export function FieldGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </p>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function TextField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <Label className="mb-1 block text-xs">{label}</Label>
      <Input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <Label className="mb-1 block text-xs">{label}</Label>
      <Input
        type="number"
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
      />
    </div>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <Label className="mb-1 block text-xs">{label}</Label>
      <Textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function ThemeSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: ThemeColor;
  onChange: (v: ThemeColor) => void;
}) {
  return (
    <div>
      <Label className="mb-1 block text-xs">{label}</Label>
      <select
        className="flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value as ThemeColor)}
      >
        {THEME_OPTIONS.map((t) => (
          <option key={t} value={t}>
            {THEME_LABELS[t]}
          </option>
        ))}
      </select>
    </div>
  );
}

export function TagsField({
  label,
  tags,
  onChange,
  hint = "多个标签用逗号分隔",
}: {
  label: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  hint?: string;
}) {
  const text = tags.join("，");
  return (
    <div>
      <Label className="mb-1 block text-xs">{label}</Label>
      <Input
        value={text}
        placeholder={hint}
        onChange={(e) =>
          onChange(
            e.target.value
              .split(/[,，]/)
              .map((s) => s.trim())
              .filter(Boolean),
          )
        }
      />
    </div>
  );
}

export function StringListField({
  label,
  items,
  onChange,
  itemLabel = "行",
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  itemLabel?: string;
}) {
  return (
    <div>
      <Label className="mb-1 block text-xs">{label}</Label>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <Input
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[i] = e.target.value;
                onChange(next);
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onChange(items.filter((_, j) => j !== i))}
            >
              删除
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange([...items, ""])}
        >
          添加{itemLabel}
        </Button>
      </div>
    </div>
  );
}

export function RowCard({
  title,
  onRemove,
  children,
}: {
  title: string;
  onRemove: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700">{title}</span>
        <Button type="button" variant="ghost" size="sm" onClick={onRemove}>
          删除行
        </Button>
      </div>
      <div className="grid gap-3 md:grid-cols-2">{children}</div>
    </div>
  );
}

export function AddRowButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button type="button" variant="outline" size="sm" className="mt-2" onClick={onClick}>
      {label}
    </Button>
  );
}