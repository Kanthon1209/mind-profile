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
        <TextField label="Slide title" value={value.title} onChange={(title) => onChange({ ...value, title })} />
        <TextField label="Top-right badge" value={value.badge} onChange={(badge) => onChange({ ...value, badge })} />
      </div>

      <FieldGroup title="Annual volume (bar chart)">
        <TextField
          label="Unit label"
          value={value.volume.unit}
          onChange={(unit) =>
            onChange({ ...value, volume: { ...value.volume, unit } })
          }
        />
        {value.volume.items.map((item, i) => (
          <RowCard
            key={i}
            title={`Volume row ${i + 1}`}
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
              label="Category"
              value={item.label}
              onChange={(label) => {
                const items = [...value.volume.items];
                items[i] = { ...item, label };
                onChange({ ...value, volume: { ...value.volume, items } });
              }}
            />
            <NumberField
              label="Value"
              value={item.value}
              onChange={(n) => {
                const items = [...value.volume.items];
                items[i] = { ...item, value: n };
                onChange({ ...value, volume: { ...value.volume, items } });
              }}
            />
            <ThemeSelect
              label="Bar color"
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
          label="Add volume row"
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
          label="Observation"
          value={value.volume.observation}
          onChange={(observation) =>
            onChange({ ...value, volume: { ...value.volume, observation } })
          }
        />
        <TextAreaField
          label="Opportunity callout"
          value={value.volume.opportunity}
          onChange={(opportunity) =>
            onChange({ ...value, volume: { ...value.volume, opportunity } })
          }
        />
      </FieldGroup>

      <FieldGroup title="Projects / packages">
        {value.projects.map((project, i) => (
          <RowCard
            key={i}
            title={`Project ${i + 1}`}
            onRemove={() =>
              onChange({
                ...value,
                projects: value.projects.filter((_, j) => j !== i),
              })
            }
          >
            <TextField
              label="Category"
              value={project.category}
              onChange={(category) => {
                const projects = [...value.projects];
                projects[i] = { ...project, category };
                onChange({ ...value, projects });
              }}
            />
            <ThemeSelect
              label="Theme"
              value={project.theme}
              onChange={(theme) => {
                const projects = [...value.projects];
                projects[i] = { ...project, theme };
                onChange({ ...value, projects });
              }}
            />
            <div className="md:col-span-2">
              <StringListField
                label="Content lines"
                items={project.lines}
                itemLabel="line"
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
          label="Add project block"
          onClick={() =>
            onChange({
              ...value,
              projects: [...value.projects, { category: "", theme: "red", lines: [""] }],
            })
          }
        />
      </FieldGroup>

      <FieldGroup title="Mindray equipment matrix">
        <TextAreaField
          label="Note"
          value={value.mindrayMatrix.note}
          onChange={(note) =>
            onChange({ ...value, mindrayMatrix: { ...value.mindrayMatrix, note } })
          }
        />
        {value.mindrayMatrix.items.map((item, i) => (
          <RowCard
            key={i}
            title={`Matrix ${i + 1}`}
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
              label="Label"
              value={item.label}
              onChange={(label) => {
                const items = [...value.mindrayMatrix.items];
                items[i] = { ...item, label };
                onChange({ ...value, mindrayMatrix: { ...value.mindrayMatrix, items } });
              }}
            />
            <TextField
              label="Text"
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
          label="Add matrix item"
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

      <FieldGroup title="Competitor landscape">
        <TextField
          label="Competition focus"
          value={value.competitors.focus}
          onChange={(focus) =>
            onChange({ ...value, competitors: { ...value.competitors, focus } })
          }
        />
        {value.competitors.items.map((item, i) => (
          <RowCard
            key={i}
            title={`Competitor ${i + 1}`}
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
              label="Category"
              value={item.category}
              onChange={(category) => {
                const items = [...value.competitors.items];
                items[i] = { ...item, category };
                onChange({ ...value, competitors: { ...value.competitors, items } });
              }}
            />
            <TextField
              label="Brand"
              value={item.brand}
              onChange={(brand) => {
                const items = [...value.competitors.items];
                items[i] = { ...item, brand };
                onChange({ ...value, competitors: { ...value.competitors, items } });
              }}
            />
            <TextField
              label="Model"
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
              Highlight on slide
            </label>
          </RowCard>
        ))}
        <AddRowButton
          label="Add competitor"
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