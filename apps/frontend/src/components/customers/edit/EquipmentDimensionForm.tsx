"use client";

import {
  AddRowButton,
  FieldGroup,
  NumberField,
  RowCard,
  TextAreaField,
  TextField,
  ThemeSelect,
} from "@/components/customers/edit/FormPrimitives";
import type { EquipmentDimension } from "@/lib/types";

export function EquipmentDimensionForm({
  value,
  onChange,
}: {
  value: EquipmentDimension;
  onChange: (v: EquipmentDimension) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <TextField label="Slide title" value={value.title} onChange={(title) => onChange({ ...value, title })} />
        <TextField label="Top-right badge" value={value.badge} onChange={(badge) => onChange({ ...value, badge })} />
      </div>

      <FieldGroup title="Category summary cards">
        {value.summary.map((row, i) => (
          <RowCard
            key={i}
            title={`Summary ${i + 1}`}
            onRemove={() =>
              onChange({ ...value, summary: value.summary.filter((_, j) => j !== i) })
            }
          >
            <TextField
              label="Label"
              value={row.label}
              onChange={(label) => {
                const summary = [...value.summary];
                summary[i] = { ...row, label };
                onChange({ ...value, summary });
              }}
            />
            <NumberField
              label="Count"
              value={row.count}
              onChange={(count) => {
                const summary = [...value.summary];
                summary[i] = { ...row, count };
                onChange({ ...value, summary });
              }}
            />
            <TextField
              label="Percent text"
              value={row.percent}
              onChange={(percent) => {
                const summary = [...value.summary];
                summary[i] = { ...row, percent };
                onChange({ ...value, summary });
              }}
            />
            <ThemeSelect
              label="Theme"
              value={row.theme}
              onChange={(theme) => {
                const summary = [...value.summary];
                summary[i] = { ...row, theme };
                onChange({ ...value, summary });
              }}
            />
          </RowCard>
        ))}
        <AddRowButton
          label="Add summary row"
          onClick={() =>
            onChange({
              ...value,
              summary: [
                ...value.summary,
                { label: "", count: 0, percent: "0%", theme: "red" },
              ],
            })
          }
        />
      </FieldGroup>

      <FieldGroup title="Activation status">
        <div className="grid gap-3 md:grid-cols-2">
          <NumberField
            label="In use"
            value={value.activation.inUse}
            onChange={(inUse) =>
              onChange({ ...value, activation: { ...value.activation, inUse } })
            }
          />
          <NumberField
            label="Not in use"
            value={value.activation.idle}
            onChange={(idle) =>
              onChange({ ...value, activation: { ...value.activation, idle } })
            }
          />
        </div>
      </FieldGroup>

      <FieldGroup title="Models by category">
        {value.models.map((model, i) => (
          <RowCard
            key={i}
            title={`Model group ${i + 1}`}
            onRemove={() =>
              onChange({ ...value, models: value.models.filter((_, j) => j !== i) })
            }
          >
            <TextField
              label="Category"
              value={model.category}
              onChange={(category) => {
                const models = [...value.models];
                models[i] = { ...model, category };
                onChange({ ...value, models });
              }}
            />
            <TextField
              label="Count label"
              value={model.count}
              onChange={(count) => {
                const models = [...value.models];
                models[i] = { ...model, count };
                onChange({ ...value, models });
              }}
            />
            <ThemeSelect
              label="Theme"
              value={model.theme}
              onChange={(theme) => {
                const models = [...value.models];
                models[i] = { ...model, theme };
                onChange({ ...value, models });
              }}
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="Model list (use line breaks between lines)"
                value={model.text}
                onChange={(text) => {
                  const models = [...value.models];
                  models[i] = { ...model, text };
                  onChange({ ...value, models });
                }}
                rows={4}
              />
            </div>
          </RowCard>
        ))}
        <AddRowButton
          label="Add model group"
          onClick={() =>
            onChange({
              ...value,
              models: [...value.models, { category: "", count: "", theme: "red", text: "" }],
            })
          }
        />
      </FieldGroup>

      <FieldGroup title="Install locations">
        {value.locations.map((loc, i) => (
          <RowCard
            key={i}
            title={`Location ${i + 1}`}
            onRemove={() =>
              onChange({ ...value, locations: value.locations.filter((_, j) => j !== i) })
            }
          >
            <TextField
              label="Area name"
              value={loc.name}
              onChange={(name) => {
                const locations = [...value.locations];
                locations[i] = { ...loc, name };
                onChange({ ...value, locations });
              }}
            />
            <NumberField
              label="Unit count"
              value={loc.count}
              onChange={(count) => {
                const locations = [...value.locations];
                locations[i] = { ...loc, count };
                onChange({ ...value, locations });
              }}
            />
          </RowCard>
        ))}
        <AddRowButton
          label="Add location"
          onClick={() =>
            onChange({
              ...value,
              locations: [...value.locations, { name: "", count: 0 }],
            })
          }
        />
      </FieldGroup>

      <TextAreaField
        label="Status note"
        value={value.statusNote}
        onChange={(statusNote) => onChange({ ...value, statusNote })}
      />
      <TextAreaField
        label="Profile summary (footer bar)"
        value={value.profile}
        onChange={(profile) => onChange({ ...value, profile })}
      />
      <TextField
        label="Footnote"
        value={value.footnote}
        onChange={(footnote) => onChange({ ...value, footnote })}
      />
    </div>
  );
}