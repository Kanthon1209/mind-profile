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
          label="Slide title"
          value={value.title}
          onChange={(title) => onChange({ ...value, title })}
        />
        <TextField
          label="Top-right badge"
          value={value.badge}
          onChange={(badge) => onChange({ ...value, badge })}
        />
      </div>
      <FieldGroup title="Department director">
        <PersonCardFields
          card={value.director}
          onChange={(director) => onChange({ ...value, director })}
          showTheme={false}
        />
      </FieldGroup>
      <FieldGroup title="Group leaders">
        {value.leaders.map((leader, i) => (
          <RowCard
            key={i}
            title={`Leader ${i + 1}`}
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
          label="Add leader"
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
        label="Coordination summary (footer)"
        value={value.coordination}
        onChange={(coordination) => onChange({ ...value, coordination })}
      />
      <TextField
        label="Footnote"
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
      <TextField label="Name" value={card.name} onChange={(name) => onChange({ ...card, name })} />
      <TextField label="Role" value={card.role} onChange={(role) => onChange({ ...card, role })} />
      <TextField
        label="Headline"
        value={card.headline}
        onChange={(headline) => onChange({ ...card, headline })}
      />
      <div className="md:col-span-2">
        <TextAreaField
          label="Description"
          value={card.description}
          onChange={(description) => onChange({ ...card, description })}
        />
      </div>
      <div className="md:col-span-2">
        <TagsField label="Tags" tags={card.tags} onChange={(tags) => onChange({ ...card, tags })} />
      </div>
      {showTheme && "theme" in card ? (
        <ThemeSelect
          label="Theme color"
          value={card.theme}
          onChange={(theme) => onChange({ ...card, theme } as LeaderCard)}
        />
      ) : null}
    </>
  );
}