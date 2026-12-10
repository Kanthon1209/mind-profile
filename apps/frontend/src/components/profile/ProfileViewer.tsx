"use client";

import { useEffect, useState } from "react";

import { BusinessSlide } from "@/components/dimensions/BusinessSlide";
import { EquipmentSlide } from "@/components/dimensions/EquipmentSlide";
import { ManagerSlide } from "@/components/dimensions/ManagerSlide";
import { PersonnelSlide } from "@/components/dimensions/PersonnelSlide";
import { TATSlide } from "@/components/dimensions/TATSlide";
import { CustomerSelectFloating } from "@/components/profile/CustomerSelectFloating";
import { DimensionEditOverlay } from "@/components/profile/DimensionEditOverlay";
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
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState<PortraitDimensionKey | null>(null);

  useEffect(() => {
    setProfile(initialProfile);
    setEditing(null);
  }, [initialProfile]);

  return (
    <PortraitStackProvider>
      <div className="min-h-screen bg-slate-100">
        <main className="mx-auto flex w-full max-w-[1280px] flex-col">
          {PORTRAIT_DIMENSION_ORDER.map((key) => (
            <section
              key={key}
              id={key}
              aria-label={key}
              className="relative w-full shrink-0"
            >
              {key === "personnel" ? (
                <div className="pointer-events-none absolute inset-0 z-[60] overflow-visible">
                  <div className="pointer-events-auto absolute left-0 top-8 -translate-x-[calc(100%+0.75rem)]">
                    <CustomerSelectFloating currentId={profile.id} />
                  </div>
                </div>
              ) : null}
              {renderSlide(key, profile)}
              <button
                type="button"
                onClick={() => setEditing(key)}
                className="absolute bottom-5 right-5 z-40 rounded-sm bg-[#c8102e] px-5 py-1.5 text-sm font-medium text-white shadow-md transition hover:bg-[#a50d25]"
              >
                修改
              </button>
            </section>
          ))}
        </main>
      </div>

      {editing ? (
        <DimensionEditOverlay
          dimension={editing}
          profile={profile}
          onClose={() => setEditing(null)}
          onSaved={setProfile}
        />
      ) : null}
    </PortraitStackProvider>
  );
}

function renderSlide(key: PortraitDimensionKey, profile: CustomerProfileResponse) {
  const { dimensions, hospitalName } = profile;
  switch (key) {
    case "personnel":
      return (
        <PersonnelSlide hospitalName={hospitalName} data={dimensions.personnel} />
      );
    case "business":
      return (
        <BusinessSlide hospitalName={hospitalName} data={dimensions.business} />
      );
    case "equipment":
      return (
        <EquipmentSlide hospitalName={hospitalName} data={dimensions.equipment} />
      );
    case "tat":
      return <TATSlide hospitalName={hospitalName} data={dimensions.tat} />;
    case "manager":
      return <ManagerSlide data={dimensions.manager} />;
    default:
      return null;
  }
}