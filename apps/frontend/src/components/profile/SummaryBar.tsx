export function SummaryBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-x-0 bottom-0 border-t border-slate-200 bg-slate-50 px-6 py-2.5 text-xs leading-relaxed text-slate-600">
      {children}
    </div>
  );
}