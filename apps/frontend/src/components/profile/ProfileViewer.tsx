import Link from "next/link";

import { BusinessSlide } from "@/components/dimensions/BusinessSlide";
import { EquipmentSlide } from "@/components/dimensions/EquipmentSlide";
import { ManagerSlide } from "@/components/dimensions/ManagerSlide";
import { OverviewSlide } from "@/components/dimensions/OverviewSlide";
import { PersonnelSlide } from "@/components/dimensions/PersonnelSlide";
import { TATSlide } from "@/components/dimensions/TATSlide";
import { Button } from "@/components/ui/button";
import {
  DIMENSION_ORDER,
  type CustomerProfileResponse,
  type DimensionKey,
} from "@/lib/types";

export function ProfileViewer({ profile }: { profile: CustomerProfileResponse }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="text-xs tracking-wide text-[#c8102e]">客户画像</p>
            <h1 className="text-lg font-bold text-slate-900">{profile.name}</h1>
            <p className="text-xs text-slate-500">向下滚动查看全部六个维度</p>
          </div>
          <Button asChild variant="default">
            <Link href={`/customers/${profile.id}/edit`}>编辑信息</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8">
        {DIMENSION_ORDER.map((key) => (
          <section key={key} id={key} aria-label={key}>
            {renderSlide(key, profile)}
          </section>
        ))}
      </main>
    </div>
  );
}

function renderSlide(key: DimensionKey, profile: CustomerProfileResponse) {
  const { dimensions, hospitalName } = profile;
  switch (key) {
    case "overview":
      return <OverviewSlide data={dimensions.overview} />;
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