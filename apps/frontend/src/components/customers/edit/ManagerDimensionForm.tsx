"use client";

import {
  AddRowButton,
  FieldGroup,
  RowCard,
  StringListField,
  TextAreaField,
  TextField,
  ThemeSelect,
} from "@/components/customers/edit/FormPrimitives";
import type { ManagerDimension } from "@/lib/types";

export function ManagerDimensionForm({
  value,
  onChange,
}: {
  value: ManagerDimension;
  onChange: (v: ManagerDimension) => void;
}) {
  return (
    <div className="space-y-4">
      <ManagerHeaderFields value={value} onChange={onChange} />
      <CareerSection value={value} onChange={onChange} />
      <ManagementSection value={value} onChange={onChange} />
      <DeliverySection value={value} onChange={onChange} />
      <QualificationsSection value={value} onChange={onChange} />
      <TextAreaField
        label="Capability profile (footer)"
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

function ManagerHeaderFields({
  value,
  onChange,
}: {
  value: ManagerDimension;
  onChange: (v: ManagerDimension) => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <TextField label="Manager name (slide title)" value={value.name} onChange={(name) => onChange({ ...value, name })} />
      <TextField label="Subtitle" value={value.subtitle} onChange={(subtitle) => onChange({ ...value, subtitle })} />
    </div>
  );
}

function CareerSection({
  value,
  onChange,
}: {
  value: ManagerDimension;
  onChange: (v: ManagerDimension) => void;
}) {
  return (
    <FieldGroup title="Career timeline">
      {value.career.map((item, i) => (
        <RowCard
          key={i}
          title={`Career ${i + 1}`}
          onRemove={() =>
            onChange({ ...value, career: value.career.filter((_, j) => j !== i) })
          }
        >
          <TextField
            label="Period"
            value={item.period}
            onChange={(period) => {
              const career = [...value.career];
              career[i] = { ...item, period };
              onChange({ ...value, career });
            }}
          />
          <ThemeSelect
            label="Theme"
            value={item.theme}
            onChange={(theme) => {
              const career = [...value.career];
              career[i] = { ...item, theme };
              onChange({ ...value, career });
            }}
          />
          <TextField
            label="Title"
            value={item.title}
            onChange={(title) => {
              const career = [...value.career];
              career[i] = { ...item, title };
              onChange({ ...value, career });
            }}
          />
          <TextField
            label="Subtitle"
            value={item.subtitle}
            onChange={(subtitle) => {
              const career = [...value.career];
              career[i] = { ...item, subtitle };
              onChange({ ...value, career });
            }}
          />
        </RowCard>
      ))}
      <AddRowButton
        label="Add career step"
        onClick={() =>
          onChange({
            ...value,
            career: [...value.career, { period: "", title: "", subtitle: "", theme: "blue" }],
          })
        }
      />
    </FieldGroup>
  );
}

function ManagementSection({
  value,
  onChange,
}: {
  value: ManagerDimension;
  onChange: (v: ManagerDimension) => void;
}) {
  return (
    <FieldGroup title="Customer & regional management">
      {value.management.map((item, i) => (
        <RowCard
          key={i}
          title={`Item ${item.index || i + 1}`}
          onRemove={() =>
            onChange({
              ...value,
              management: value.management.filter((_, j) => j !== i),
            })
          }
        >
          <TextField
            label="Index label"
            value={item.index}
            onChange={(index) => {
              const management = [...value.management];
              management[i] = { ...item, index };
              onChange({ ...value, management });
            }}
          />
          <ThemeSelect
            label="Theme"
            value={item.theme}
            onChange={(theme) => {
              const management = [...value.management];
              management[i] = { ...item, theme };
              onChange({ ...value, management });
            }}
          />
          <TextField
            label="Title"
            value={item.title}
            onChange={(title) => {
              const management = [...value.management];
              management[i] = { ...item, title };
              onChange({ ...value, management });
            }}
          />
          <div className="md:col-span-2">
            <TextAreaField
              label="Description"
              value={item.text}
              onChange={(text) => {
                const management = [...value.management];
                management[i] = { ...item, text };
                onChange({ ...value, management });
              }}
            />
          </div>
        </RowCard>
      ))}
      <AddRowButton
        label="Add management item"
        onClick={() =>
          onChange({
            ...value,
            management: [
              ...value.management,
              { index: "01", title: "", text: "", theme: "orange" },
            ],
          })
        }
      />
    </FieldGroup>
  );
}

function DeliverySection({
  value,
  onChange,
}: {
  value: ManagerDimension;
  onChange: (v: ManagerDimension) => void;
}) {
  return (
    <FieldGroup title="Project delivery">
      <TextField
        label="Highlight"
        value={value.delivery.highlight}
        onChange={(highlight) =>
          onChange({ ...value, delivery: { ...value.delivery, highlight } })
        }
      />
      <TextField
        label="Label"
        value={value.delivery.label}
        onChange={(label) =>
          onChange({ ...value, delivery: { ...value.delivery, label } })
        }
      />
      <StringListField
        label="Hospital / site list"
        items={value.delivery.hospitals}
        itemLabel="site"
        onChange={(hospitals) =>
          onChange({ ...value, delivery: { ...value.delivery, hospitals } })
        }
      />
      <TextField
        label="Keywords"
        value={value.delivery.keywords}
        onChange={(keywords) =>
          onChange({ ...value, delivery: { ...value.delivery, keywords } })
        }
      />
    </FieldGroup>
  );
}

function QualificationsSection({
  value,
  onChange,
}: {
  value: ManagerDimension;
  onChange: (v: ManagerDimension) => void;
}) {
  return (
    <FieldGroup title="Qualifications & honors">
      <TextAreaField
        label="Service credentials"
        value={value.qualifications.service}
        onChange={(service) =>
          onChange({
            ...value,
            qualifications: { ...value.qualifications, service },
          })
        }
        rows={4}
      />
      <TextField
        label="Certifications"
        value={value.qualifications.certification}
        onChange={(certification) =>
          onChange({
            ...value,
            qualifications: { ...value.qualifications, certification },
          })
        }
      />
      <TextAreaField
        label="Honors"
        value={value.qualifications.honors}
        onChange={(honors) =>
          onChange({
            ...value,
            qualifications: { ...value.qualifications, honors },
          })
        }
        rows={4}
      />
    </FieldGroup>
  );
}