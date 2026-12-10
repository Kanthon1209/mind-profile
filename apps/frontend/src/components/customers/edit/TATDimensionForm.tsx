"use client";

import {
  AddRowButton,
  FieldGroup,
  NumberField,
  RowCard,
  TagsField,
  TextAreaField,
  TextField,
  ThemeSelect,
} from "@/components/customers/edit/FormPrimitives";
import type { TATDimension } from "@/lib/types";

export function TATDimensionForm({
  value,
  onChange,
}: {
  value: TATDimension;
  onChange: (v: TATDimension) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <TextField label="Slide title" value={value.title} onChange={(title) => onChange({ ...value, title })} />
        <TextField label="Goal badge" value={value.badge} onChange={(badge) => onChange({ ...value, badge })} />
      </div>

      <FieldGroup title="Current problem">
        <TextField
          label="Headline"
          value={value.problem.headline}
          onChange={(headline) =>
            onChange({ ...value, problem: { ...value.problem, headline } })
          }
        />
        <TextAreaField
          label="Detail"
          value={value.problem.detail}
          onChange={(detail) =>
            onChange({ ...value, problem: { ...value.problem, detail } })
          }
        />
        <TagsField
          label="Problem tags"
          tags={value.problem.tags}
          onChange={(tags) =>
            onChange({ ...value, problem: { ...value.problem, tags } })
          }
        />
      </FieldGroup>

      <FieldGroup title="Root-cause analysis">
        {value.causes.map((cause, i) => (
          <RowCard
            key={i}
            title={`Cause ${i + 1}`}
            onRemove={() =>
              onChange({ ...value, causes: value.causes.filter((_, j) => j !== i) })
            }
          >
            <NumberField
              label="Index"
              value={cause.index}
              onChange={(index) => {
                const causes = [...value.causes];
                causes[i] = { ...cause, index };
                onChange({ ...value, causes });
              }}
            />
            <TextField
              label="Title"
              value={cause.title}
              onChange={(title) => {
                const causes = [...value.causes];
                causes[i] = { ...cause, title };
                onChange({ ...value, causes });
              }}
            />
            <ThemeSelect
              label="Theme"
              value={cause.theme}
              onChange={(theme) => {
                const causes = [...value.causes];
                causes[i] = { ...cause, theme };
                onChange({ ...value, causes });
              }}
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="Description"
                value={cause.text}
                onChange={(text) => {
                  const causes = [...value.causes];
                  causes[i] = { ...cause, text };
                  onChange({ ...value, causes });
                }}
              />
            </div>
          </RowCard>
        ))}
        <AddRowButton
          label="Add cause"
          onClick={() =>
            onChange({
              ...value,
              causes: [
                ...value.causes,
                { index: value.causes.length + 1, title: "", text: "", theme: "red" },
              ],
            })
          }
        />
        <TextField
          label="Core conflict"
          value={value.coreConflict}
          onChange={(coreConflict) => onChange({ ...value, coreConflict })}
        />
      </FieldGroup>

      <FieldGroup title="Optimization measures">
        {value.measures.map((measure, i) => (
          <RowCard
            key={i}
            title={`Measure ${measure.id || i + 1}`}
            onRemove={() =>
              onChange({ ...value, measures: value.measures.filter((_, j) => j !== i) })
            }
          >
            <TextField
              label="ID (e.g. 4.1)"
              value={measure.id}
              onChange={(id) => {
                const measures = [...value.measures];
                measures[i] = { ...measure, id };
                onChange({ ...value, measures });
              }}
            />
            <ThemeSelect
              label="Theme"
              value={measure.theme}
              onChange={(theme) => {
                const measures = [...value.measures];
                measures[i] = { ...measure, theme };
                onChange({ ...value, measures });
              }}
            />
            <TextField
              label="Title"
              value={measure.title}
              onChange={(title) => {
                const measures = [...value.measures];
                measures[i] = { ...measure, title };
                onChange({ ...value, measures });
              }}
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="Description"
                value={measure.text}
                onChange={(text) => {
                  const measures = [...value.measures];
                  measures[i] = { ...measure, text };
                  onChange({ ...value, measures });
                }}
              />
            </div>
          </RowCard>
        ))}
        <AddRowButton
          label="Add measure"
          onClick={() =>
            onChange({
              ...value,
              measures: [
                ...value.measures,
                { id: "", title: "", text: "", theme: "red" },
              ],
            })
          }
        />
      </FieldGroup>

      <FieldGroup title="Progress timeline">
        {value.progress.map((step, i) => (
          <RowCard
            key={i}
            title={`Progress ${i + 1}`}
            onRemove={() =>
              onChange({ ...value, progress: value.progress.filter((_, j) => j !== i) })
            }
          >
            <TextField
              label="Status label"
              value={step.status}
              onChange={(status) => {
                const progress = [...value.progress];
                progress[i] = { ...step, status };
                onChange({ ...value, progress });
              }}
            />
            <ThemeSelect
              label="Theme"
              value={step.theme}
              onChange={(theme) => {
                const progress = [...value.progress];
                progress[i] = { ...step, theme };
                onChange({ ...value, progress });
              }}
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="Description"
                value={step.text}
                onChange={(text) => {
                  const progress = [...value.progress];
                  progress[i] = { ...step, text };
                  onChange({ ...value, progress });
                }}
              />
            </div>
          </RowCard>
        ))}
        <AddRowButton
          label="Add progress step"
          onClick={() =>
            onChange({
              ...value,
              progress: [...value.progress, { status: "", text: "", theme: "green" }],
            })
          }
        />
      </FieldGroup>

      <TextAreaField
        label="Processing path (footer)"
        value={value.path}
        onChange={(path) => onChange({ ...value, path })}
      />
      <TextField
        label="Footnote"
        value={value.footnote}
        onChange={(footnote) => onChange({ ...value, footnote })}
      />
    </div>
  );
}