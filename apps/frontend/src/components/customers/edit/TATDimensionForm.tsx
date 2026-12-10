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
        <TextField label="幻灯片标题" value={value.title} onChange={(title) => onChange({ ...value, title })} />
        <TextField label="目标徽章" value={value.badge} onChange={(badge) => onChange({ ...value, badge })} />
      </div>

      <FieldGroup title="当前问题">
        <TextField
          label="问题标题"
          value={value.problem.headline}
          onChange={(headline) =>
            onChange({ ...value, problem: { ...value.problem, headline } })
          }
        />
        <TextAreaField
          label="问题说明"
          value={value.problem.detail}
          onChange={(detail) =>
            onChange({ ...value, problem: { ...value.problem, detail } })
          }
        />
        <TagsField
          label="问题标签"
          tags={value.problem.tags}
          onChange={(tags) =>
            onChange({ ...value, problem: { ...value.problem, tags } })
          }
        />
      </FieldGroup>

      <FieldGroup title="原因研判">
        {value.causes.map((cause, i) => (
          <RowCard
            key={i}
            title={`原因 ${i + 1}`}
            onRemove={() =>
              onChange({ ...value, causes: value.causes.filter((_, j) => j !== i) })
            }
          >
            <NumberField
              label="序号"
              value={cause.index}
              onChange={(index) => {
                const causes = [...value.causes];
                causes[i] = { ...cause, index };
                onChange({ ...value, causes });
              }}
            />
            <TextField
              label="标题"
              value={cause.title}
              onChange={(title) => {
                const causes = [...value.causes];
                causes[i] = { ...cause, title };
                onChange({ ...value, causes });
              }}
            />
            <ThemeSelect
              label="主题色"
              value={cause.theme}
              onChange={(theme) => {
                const causes = [...value.causes];
                causes[i] = { ...cause, theme };
                onChange({ ...value, causes });
              }}
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="说明"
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
          label="添加原因"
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
          label="核心矛盾"
          value={value.coreConflict}
          onChange={(coreConflict) => onChange({ ...value, coreConflict })}
        />
      </FieldGroup>

      <FieldGroup title="优化措施">
        {value.measures.map((measure, i) => (
          <RowCard
            key={i}
            title={`措施 ${measure.id || i + 1}`}
            onRemove={() =>
              onChange({ ...value, measures: value.measures.filter((_, j) => j !== i) })
            }
          >
            <TextField
              label="编号（如 4.1）"
              value={measure.id}
              onChange={(id) => {
                const measures = [...value.measures];
                measures[i] = { ...measure, id };
                onChange({ ...value, measures });
              }}
            />
            <ThemeSelect
              label="主题色"
              value={measure.theme}
              onChange={(theme) => {
                const measures = [...value.measures];
                measures[i] = { ...measure, theme };
                onChange({ ...value, measures });
              }}
            />
            <TextField
              label="标题"
              value={measure.title}
              onChange={(title) => {
                const measures = [...value.measures];
                measures[i] = { ...measure, title };
                onChange({ ...value, measures });
              }}
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="说明"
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
          label="添加措施"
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

      <FieldGroup title="当前进度">
        {value.progress.map((step, i) => (
          <RowCard
            key={i}
            title={`进度 ${i + 1}`}
            onRemove={() =>
              onChange({ ...value, progress: value.progress.filter((_, j) => j !== i) })
            }
          >
            <TextField
              label="状态"
              value={step.status}
              onChange={(status) => {
                const progress = [...value.progress];
                progress[i] = { ...step, status };
                onChange({ ...value, progress });
              }}
            />
            <ThemeSelect
              label="主题色"
              value={step.theme}
              onChange={(theme) => {
                const progress = [...value.progress];
                progress[i] = { ...step, theme };
                onChange({ ...value, progress });
              }}
            />
            <div className="md:col-span-2">
              <TextAreaField
                label="说明"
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
          label="添加进度"
          onClick={() =>
            onChange({
              ...value,
              progress: [...value.progress, { status: "", text: "", theme: "green" }],
            })
          }
        />
      </FieldGroup>

      <TextAreaField
        label="处理路径（底栏）"
        value={value.path}
        onChange={(path) => onChange({ ...value, path })}
      />
      <TextField
        label="脚注"
        value={value.footnote}
        onChange={(footnote) => onChange({ ...value, footnote })}
      />
    </div>
  );
}