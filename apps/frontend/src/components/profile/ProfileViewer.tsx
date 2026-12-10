"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { BusinessSlide } from "@/components/dimensions/BusinessSlide";
import { EquipmentSlide } from "@/components/dimensions/EquipmentSlide";
import { ManagerSlide } from "@/components/dimensions/ManagerSlide";
import { OverviewSlide } from "@/components/dimensions/OverviewSlide";
import { PersonnelSlide } from "@/components/dimensions/PersonnelSlide";
import { TATSlide } from "@/components/dimensions/TATSlide";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DIMENSION_LABELS,
  DIMENSION_ORDER,
  type CustomerProfileResponse,
  type DimensionKey,
} from "@/lib/types";

export function ProfileViewer({ profile }: { profile: CustomerProfileResponse }) {
  const [active, setActive] = useState<DimensionKey>("overview");

  const go = useCallback((delta: number) => {
    setActive((current) => {
      const index = DIMENSION_ORDER.indexOf(current);
      const next = DIMENSION_ORDER[index + delta];
      return next ?? current;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        go(1);
      } else if (event.key === "ArrowLeft") {
        go(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go]);

  const activeIndex = DIMENSION_ORDER.indexOf(active);
  const canPrev = activeIndex > 0;
  const canNext = activeIndex < DIMENSION_ORDER.length - 1;

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-[#c8102e]">
              客户画像
            </p>
            <h1 className="text-lg font-bold text-slate-900">{profile.name}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="default">
              <Link href={`/customers/${profile.id}/edit`}>编辑信息</Link>
            </Button>
            <DimensionControls
              canPrev={canPrev}
              canNext={canNext}
              onPrev={() => go(-1)}
              onNext={() => go(1)}
              label={`${activeIndex + 1} / ${DIMENSION_ORDER.length}`}
            />
          </div>
        </div>
      </header>

      <Tabs value={active} onValueChange={(v) => setActive(v as DimensionKey)}>
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 pt-3">
          <TabsList className="w-max min-w-full justify-start">
            {DIMENSION_ORDER.map((key) => (
              <TabsTrigger key={key} value={key}>
                {DIMENSION_LABELS[key]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {DIMENSION_ORDER.map((key) => (
          <TabsContent key={key} value={key}>
            {renderSlide(key, profile)}
          </TabsContent>
        ))}
      </Tabs>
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

function DimensionControls({
  canPrev,
  canNext,
  onPrev,
  onNext,
  label,
}: {
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" onClick={onPrev} disabled={!canPrev}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="min-w-14 text-center text-sm text-slate-600">{label}</span>
      <Button variant="outline" size="icon" onClick={onNext} disabled={!canNext}>
        <ChevronRight className="h-4 w-4" />
      </Button>
      <span className="hidden text-xs text-slate-400 md:inline">← → 切换维度</span>
    </div>
  );
}