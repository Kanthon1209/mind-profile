"use client";

import { useState } from "react";

import { BusinessSlide } from "@/components/dimensions/BusinessSlide";
import { EquipmentSlide } from "@/components/dimensions/EquipmentSlide";
import { PersonnelSlide } from "@/components/dimensions/PersonnelSlide";
import { TATSlide } from "@/components/dimensions/TATSlide";
import { CustomerBasicInfoOverlay } from "@/components/profile/CustomerBasicInfoOverlay";
import { DimensionEditOverlay } from "@/components/profile/DimensionEditOverlay";
import { FloatingCustomerPanel } from "@/components/profile/FloatingCustomerPanel";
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
        <FloatingCustomerPanel
          currentId={draft.id}
          currentName={draft.name}
          currentHospital={draft.hospitalName}
          onEditName={() => setEditingBasicInfo(true)}
        />
        <main className="flex w-full flex-col">
          {PORTRAIT_DIMENSION_ORDER.map((key) => (
            <section
              key={key}
              id={key}
              aria-label={key}
              className="relative flex w-full shrink-0 justify-center"
            >
              <div className="relative w-full max-w-7xl shrink-0">
                {renderSlide(key, draft)}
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
) {
  const { dimensions } = profile;
  switch (key) {
    case "personnel":
      return <PersonnelSlide data={dimensions.personnel} />;
    case "business":
      return <BusinessSlide data={dimensions.business} />;
    case "equipment":
      return <EquipmentSlide data={dimensions.equipment} />;
    case "tat":
      return <TATSlide data={dimensions.tat} />;
    default:
      return null;
  }
}
