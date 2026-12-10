export function SectionLabel({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <span className="text-sm font-bold text-[#c8102e]">{index}</span>
      <span className="text-sm font-semibold text-slate-800">{title}</span>
    </div>
  );
}