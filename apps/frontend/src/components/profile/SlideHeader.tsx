import { Badge } from "@/components/ui/badge";

export function SlideHeader({
  hospitalName,
  title,
  badge,
}: {
  hospitalName: string;
  title: string;
  badge?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 pb-3 pt-5">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {hospitalName}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{title}</p>
      </div>
      {badge ? (
        <Badge className="rounded-md px-4 py-1.5 text-sm shadow-sm">
          {badge}
        </Badge>
      ) : null}
    </div>
  );
}