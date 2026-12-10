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
        label="能力画像（底栏）"
        value={value.profile}
        onChange={(profile) => onChange({ ...value, profile })}
      />
      <TextField
        label="脚注"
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
      <TextField label="客户经理姓名（幻灯片标题）" value={value.name} onChange={(name) => onChange({ ...value, name })} />
      <TextField label="副标题" value={value.subtitle} onChange={(subtitle) => onChange({ ...value, subtitle })} />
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
    <FieldGroup title="职业历程">
      {value.career.map((item, i) => (
        <RowCard
          key={i}
          title={`历程 ${i + 1}`}
          onRemove={() =>
            onChange({ ...value, career: value.career.filter((_, j) => j !== i) })
          }
        >
          <TextField
            label="时间段"
            value={item.period}
            onChange={(period) => {
              const career = [...value.career];
              career[i] = { ...item, period };
              onChange({ ...value, career });
            }}
          />
          <ThemeSelect
            label="主题色"
            value={item.theme}
            onChange={(theme) => {
              const career = [...value.career];
              career[i] = { ...item, theme };
              onChange({ ...value, career });
            }}
          />
          <TextField
            label="职位"
            value={item.title}
            onChange={(title) => {
              const career = [...value.career];
              career[i] = { ...item, title };
              onChange({ ...value, career });
            }}
          />
          <TextField
            label="副标题"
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
        label="添加历程"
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
    <FieldGroup title="客户经营与区域管理">
      {value.management.map((item, i) => (
        <RowCard
          key={i}
          title={`条目 ${item.index || i + 1}`}
          onRemove={() =>
            onChange({
              ...value,
              management: value.management.filter((_, j) => j !== i),
            })
          }
        >
          <TextField
            label="序号标签"
            value={item.index}
            onChange={(index) => {
              const management = [...value.management];
              management[i] = { ...item, index };
              onChange({ ...value, management });
            }}
          />
          <ThemeSelect
            label="主题色"
            value={item.theme}
            onChange={(theme) => {
              const management = [...value.management];
              management[i] = { ...item, theme };
              onChange({ ...value, management });
            }}
          />
          <TextField
            label="职位"
            value={item.title}
            onChange={(title) => {
              const management = [...value.management];
              management[i] = { ...item, title };
              onChange({ ...value, management });
            }}
          />
          <div className="md:col-span-2">
            <TextAreaField
              label="说明"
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
        label="添加条目"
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
    <FieldGroup title="项目交付实践">
      <TextField
        label="高亮文案"
        value={value.delivery.highlight}
        onChange={(highlight) =>
          onChange({ ...value, delivery: { ...value.delivery, highlight } })
        }
      />
      <TextField
        label="说明标签"
        value={value.delivery.label}
        onChange={(label) =>
          onChange({ ...value, delivery: { ...value.delivery, label } })
        }
      />
      <StringListField
        label="医院/站点列表"
        items={value.delivery.hospitals}
        itemLabel="站点"
        onChange={(hospitals) =>
          onChange({ ...value, delivery: { ...value.delivery, hospitals } })
        }
      />
      <TextField
        label="关键词"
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
    <FieldGroup title="专业资质与荣誉">
      <TextAreaField
        label="服务资质"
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
        label="认证能力"
        value={value.qualifications.certification}
        onChange={(certification) =>
          onChange({
            ...value,
            qualifications: { ...value.qualifications, certification },
          })
        }
      />
      <TextAreaField
        label="荣誉表现"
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