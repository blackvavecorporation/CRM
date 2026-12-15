interface ChartBarItem {
  label: string;
  value: number;
}

interface ChartCardProps {
  title: string;
  subtitle?: string;
  data: ChartBarItem[];
  unitPrefix?: string;
  unitSuffix?: string;
  accentClass?: string;
}

export function ChartCard({
  title,
  subtitle,
  data,
  unitPrefix = "",
  unitSuffix = "",
  accentClass = "bg-indigo-600",
}: ChartCardProps) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
          Demo Data
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {data.map((item) => {
          const pct = Math.round((item.value / maxVal) * 100);
          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">{item.label}</span>
                <span className="font-semibold text-slate-900">
                  {unitPrefix}
                  {item.value}
                  {unitSuffix}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${accentClass} transition-all duration-300`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
