"use client";

import {
  AddRowButton,
  FieldGroup,
  RowCard,
  TagsField,
  TextAreaField,
  TextField,
  ThemeSelect,
} from "@/components/customers/edit/FormPrimitives";
import type { LeaderCard, PersonnelDimension } from "@/lib/types";

export function PersonnelDimensionForm({
  value,
  onChange,
}: {
  value: PersonnelDimension;
  onChange: (v: PersonnelDimension) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <TextField
          label="幻灯片标题"
          value={value.title}
          onChange={(title) => onChange({ ...value, title })}
        />
        <TextField
          label="右上角徽章"
          value={value.badge}
          onChange={(badge) => onChange({ ...value, badge })}
        />
      </div>
      <FieldGroup title="科室主任">
        <PersonCardFields
          card={value.director}
          onChange={(director) => onChange({ ...value, director })}
          showTheme={false}
        />
      </FieldGroup>
      <FieldGroup title="专业组长">
        {value.leaders.map((leader, i) => (
          <RowCard
            key={i}
            title={`组长 ${i + 1}`}
            onRemove={() =>
              onChange({
                ...value,
                leaders: value.leaders.filter((_, j) => j !== i),
              })
            }
          >
            <PersonCardFields
              card={leader}
              showTheme
              onChange={(next) => {
                const leaders = [...value.leaders];
                leaders[i] = next as LeaderCard;
                onChange({ ...value, leaders });
              }}
            />
          </RowCard>
        ))}
        <AddRowButton
          label="添加组长"
          onClick={() =>
            onChange({
              ...value,
              leaders: [
                ...value.leaders,
                {
                  name: "",
                  role: "",
                  headline: "",
                  description: "",
                  tags: [],
                  theme: "blue",
                },
              ],
            })
          }
        />
      </FieldGroup>
      <TextAreaField
        label="协同机制（底栏）"
        value={value.coordination}
        onChange={(coordination) => onChange({ ...value, coordination })}
      />
      <TextField
        label="脚注"
        value={value.footnote}
        onChange={(footnote) => onChange({ ...value, footnote })}
      />
    </div>
  );
}

function PersonCardFields({
  card,
  onChange,
  showTheme,
}: {
  card: LeaderCard | PersonnelDimension["director"];
  onChange: (c: LeaderCard | PersonnelDimension["director"]) => void;
  showTheme: boolean;
}) {
  return (
    <>
      <TextField label="姓名" value={card.name} onChange={(name) => onChange({ ...card, name })} />
      <TextField label="职务" value={card.role} onChange={(role) => onChange({ ...card, role })} />
      <TextField
        label="职责标题"
        value={card.headline}
        onChange={(headline) => onChange({ ...card, headline })}
      />
      <div className="md:col-span-2">
        <TextAreaField
          label="职责说明"
          value={card.description}
          onChange={(description) => onChange({ ...card, description })}
        />
      </div>
      <div className="md:col-span-2">
        <TagsField label="标签" tags={card.tags} onChange={(tags) => onChange({ ...card, tags })} />
      </div>
      {showTheme && "theme" in card ? (
        <ThemeSelect
          label="主题色"
          value={card.theme}
          onChange={(theme) => onChange({ ...card, theme } as LeaderCard)}
        />
      ) : null}
    </>
  );
}