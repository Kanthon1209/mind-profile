import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

export function SlideHeader({
  hospitalName,
  title,
  badge,
}: {
  hospitalName: ReactNode;
  title: ReactNode;
  badge?: ReactNode;
}) {
  const showBadge = badge !== undefined && badge !== null && badge !== "";
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 pb-3 pt-5">
      <div className="min-w-0">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {hospitalName}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{title}</p>
      </div>
      {showBadge ? (
        <Badge className="shrink-0 rounded-md px-4 py-1.5 text-sm shadow-sm">
          {badge}
        </Badge>
      ) : null}
    </div>
  );
}