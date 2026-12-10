"use client";

import { useState } from "react";

import { BusinessSlide } from "@/components/dimensions/BusinessSlide";
import { EquipmentSlide } from "@/components/dimensions/EquipmentSlide";
import { PersonnelSlide } from "@/components/dimensions/PersonnelSlide";
import { TATSlide } from "@/components/dimensions/TATSlide";
import { CreateCustomerPortraitPill } from "@/components/profile/CreateCustomerPortraitOverlay";
import { CustomerBasicInfoOverlay } from "@/components/profile/CustomerBasicInfoOverlay";
import { CustomerSelectFloating } from "@/components/profile/CustomerSelectFloating";
import { DimensionEditOverlay } from "@/components/profile/DimensionEditOverlay";
import {
  InlineEditProvider,
  SaveChangesRail,
  useInlineEdit,
} from "@/components/profile/InlineEditContext";
import { PortraitStackProvider } from "@/components/profile/PortraitStackContext";
import {
  PORTRAIT_DIMENSION_ORDER,
  type CustomerProfileResponse,
  type PortraitDimensionKey,
} from "@/lib/types";

export function ProfileViewer({
  profile: initialProfile,
}: {
  profile: CustomerProfileResponse;
}) {
  return (
    <InlineEditProvider initial={initialProfile}>
      <PortraitBody />
    </InlineEditProvider>
  );
}

function PortraitBody() {
  const { draft, adopt } = useInlineEdit();
  const [editing, setEditing] = useState<PortraitDimensionKey | null>(null);
  const [editingBasicInfo, setEditingBasicInfo] = useState(false);

  return (
    <PortraitStackProvider>
      <div className="min-h-screen bg-slate-100">
        <main className="flex w-full flex-col">
          {PORTRAIT_DIMENSION_ORDER.map((key) => (
            <section
              key={key}
              id={key}
              aria-label={key}
              className="relative flex w-full shrink-0 justify-center"
            >
              <div className="relative w-full max-w-7xl shrink-0">
                {renderSlide(key, draft, () => setEditingBasicInfo(true))}
                <button
                  type="button"
                  onClick={() => setEditing(key)}
                  className="pointer-events-auto absolute bottom-8 left-full z-40 ml-3 whitespace-nowrap rounded-sm bg-[#c8102e] px-5 py-1.5 text-sm font-medium text-white shadow-md transition hover:bg-[#a50d25]"
                >
                  修改
                </button>
              </div>
            </section>
          ))}
        </main>
      </div>

      <SaveChangesRail hidden={editing !== null || editingBasicInfo} />

      {editingBasicInfo ? (
        <CustomerBasicInfoOverlay
          profile={draft}
          onClose={() => setEditingBasicInfo(false)}
          onSaved={adopt}
        />
      ) : null}

      {editing ? (
        <DimensionEditOverlay
          dimension={editing}
          profile={draft}
          onClose={() => setEditing(null)}
          onSaved={adopt}
        />
      ) : null}
    </PortraitStackProvider>
  );
}

function renderSlide(
  key: PortraitDimensionKey,
  profile: CustomerProfileResponse,
  onEditBasicInfo: () => void,
) {
  const { dimensions } = profile;
  switch (key) {
    case "personnel":
      return (
        <PersonnelSlide
          data={dimensions.personnel}
          overlay={
            <div className="flex flex-col items-start gap-2">
              <CustomerSelectFloating
                key={profile.id + profile.name}
                currentId={profile.id}
              />
              <button
                type="button"
                onClick={onEditBasicInfo}
                className="whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50"
              >
                编辑名称
              </button>
              <CreateCustomerPortraitPill />
            </div>
          }
        />
      );
    case "business":
      return (
        <BusinessSlide data={dimensions.business} />
      );
    case "equipment":
      return <EquipmentSlide data={dimensions.equipment} />;
    case "tat":
      return <TATSlide data={dimensions.tat} />;
    default:
      return null;
  }
}
