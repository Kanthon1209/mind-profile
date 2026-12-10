"use client";

import {
  AddRowButton,
  FieldGroup,
  NumberField,
  RowCard,
  StringListField,
  TextAreaField,
  TextField,
  ThemeSelect,
} from "@/components/customers/edit/FormPrimitives";
import type { BusinessDimension } from "@/lib/types";

export function BusinessDimensionForm({
  value,
  onChange,
}: {
  value: BusinessDimension;
  onChange: (v: BusinessDimension) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <TextField label="幻灯片标题" value={value.title} onChange={(title) => onChange({ ...value, title })} />
        <TextField label="右上角徽章" value={value.badge} onChange={(badge) => onChange({ ...value, badge })} />
      </div>

      <FieldGroup title="年度业务体量（柱状图）">
        <TextField
          label="单位"
          value={value.volume.unit}
          onChange={(unit) =>
            onChange({ ...value, volume: { ...value.volume, unit } })
          }
        />
        {value.volume.items.map((item, i) => (
          <RowCard
            key={i}
            title={`体量行 ${i + 1}`}
            onRemove={() =>
              onChange({
                ...value,
                volume: {
                  ...value.volume,
                  items: value.volume.items.filter((_, j) => j !== i),
                },
              })
            }
          >
            <TextField
              label="类别"
              value={item.label}
              onChange={(label) => {
                const items = [...value.volume.items];
                items[i] = { ...item, label };
                onChange({ ...value, volume: { ...value.volume, items } });
              }}
            />
            <NumberField
              label="数值"
              value={item.value}
              onChange={(n) => {
                const items = [...value.volume.items];
                items[i] = { ...item, value: n };
                onChange({ ...value, volume: { ...value.volume, items } });
              }}
            />
            <ThemeSelect
              label="柱条颜色"
              value={item.color}
              onChange={(color) => {
                const items = [...value.volume.items];
                items[i] = { ...item, color };
                onChange({ ...value, volume: { ...value.volume, items } });
              }}
            />
          </RowCard>
        ))}
        <AddRowButton
          label="添加体量行"
          onClick={() =>
            onChange({
              ...value,
              volume: {
                ...value.volume,
                items: [...value.volume.items, { label: "", value: 0, color: "red" }],
              },
            })
          }
        />
        <TextAreaField
          label="结构观察"
          value={value.volume.observation}
          onChange={(observation) =>
            onChange({ ...value, volume: { ...value.volume, observation } })
          }
        />
        <TextAreaField
          label="机会点"
          value={value.volume.opportunity}
          onChange={(opportunity) =>
            onChange({ ...value, volume: { ...value.volume, opportunity } })
          }
        />
      </FieldGroup>

      <FieldGroup title="已开展项目 / 套餐">
        {value.projects.map((project, i) => (
          <RowCard
            key={i}
            title={`项目 ${i + 1}`}
            onRemove={() =>
              onChange({
                ...value,
                projects: value.projects.filter((_, j) => j !== i),
              })
            }
          >
            <TextField
              label="类别"
              value={project.category}
              onChange={(category) => {
                const projects = [...value.projects];
                projects[i] = { ...project, category };
                onChange({ ...value, projects });
              }}
            />
            <ThemeSelect
              label="主题色"
              value={project.theme}
              onChange={(theme) => {
                const projects = [...value.projects];
                projects[i] = { ...project, theme };
                onChange({ ...value, projects });
              }}
            />
            <div className="md:col-span-2">
              <StringListField
                label="内容行"
                items={project.lines}
                itemLabel="行"
                onChange={(lines) => {
                  const projects = [...value.projects];
                  projects[i] = { ...project, lines };
                  onChange({ ...value, projects });
                }}
              />
            </div>
          </RowCard>
        ))}
        <AddRowButton
          label="添加项目块"
          onClick={() =>
            onChange({
              ...value,
              projects: [...value.projects, { category: "", theme: "red", lines: [""] }],
            })
          }
        />
      </FieldGroup>

      <FieldGroup title="迈瑞设备矩阵">
        <TextAreaField
          label="备注"
          value={value.mindrayMatrix.note}
          onChange={(note) =>
            onChange({ ...value, mindrayMatrix: { ...value.mindrayMatrix, note } })
          }
        />
        {value.mindrayMatrix.items.map((item, i) => (
          <RowCard
            key={i}
            title={`矩阵项 ${i + 1}`}
            onRemove={() =>
              onChange({
                ...value,
                mindrayMatrix: {
                  ...value.mindrayMatrix,
                  items: value.mindrayMatrix.items.filter((_, j) => j !== i),
                },
              })
            }
          >
            <TextField
              label="标签"
              value={item.label}
              onChange={(label) => {
                const items = [...value.mindrayMatrix.items];
                items[i] = { ...item, label };
                onChange({ ...value, mindrayMatrix: { ...value.mindrayMatrix, items } });
              }}
            />
            <TextField
              label="文案"
              value={item.text}
              onChange={(text) => {
                const items = [...value.mindrayMatrix.items];
                items[i] = { ...item, text };
                onChange({ ...value, mindrayMatrix: { ...value.mindrayMatrix, items } });
              }}
            />
          </RowCard>
        ))}
        <AddRowButton
          label="添加矩阵项"
          onClick={() =>
            onChange({
              ...value,
              mindrayMatrix: {
                ...value.mindrayMatrix,
                items: [...value.mindrayMatrix.items, { label: "", text: "" }],
              },
            })
          }
        />
      </FieldGroup>

      <FieldGroup title="竞品设备格局">
        <TextField
          label="竞争焦点"
          value={value.competitors.focus}
          onChange={(focus) =>
            onChange({ ...value, competitors: { ...value.competitors, focus } })
          }
        />
        {value.competitors.items.map((item, i) => (
          <RowCard
            key={i}
            title={`竞品 ${i + 1}`}
            onRemove={() =>
              onChange({
                ...value,
                competitors: {
                  ...value.competitors,
                  items: value.competitors.items.filter((_, j) => j !== i),
                },
              })
            }
          >
            <TextField
              label="类别"
              value={item.category}
              onChange={(category) => {
                const items = [...value.competitors.items];
                items[i] = { ...item, category };
                onChange({ ...value, competitors: { ...value.competitors, items } });
              }}
            />
            <TextField
              label="品牌"
              value={item.brand}
              onChange={(brand) => {
                const items = [...value.competitors.items];
                items[i] = { ...item, brand };
                onChange({ ...value, competitors: { ...value.competitors, items } });
              }}
            />
            <TextField
              label="型号"
              value={item.model}
              onChange={(model) => {
                const items = [...value.competitors.items];
                items[i] = { ...item, model };
                onChange({ ...value, competitors: { ...value.competitors, items } });
              }}
            />
            <label className="flex items-center gap-2 text-xs md:col-span-2">
              <input
                type="checkbox"
                checked={Boolean(item.highlight)}
                onChange={(e) => {
                  const items = [...value.competitors.items];
                  items[i] = { ...item, highlight: e.target.checked };
                  onChange({ ...value, competitors: { ...value.competitors, items } });
                }}
              />
              幻灯片高亮显示
            </label>
          </RowCard>
        ))}
        <AddRowButton
          label="添加竞品"
          onClick={() =>
            onChange({
              ...value,
              competitors: {
                ...value.competitors,
                items: [
                  ...value.competitors.items,
                  { category: "", brand: "", model: "", highlight: false },
                ],
              },
            })
          }
        />
      </FieldGroup>
    </div>
  );
}