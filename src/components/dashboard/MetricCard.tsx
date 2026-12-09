import React from "react";

interface MetricCardProps {
  label: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  iconColorClass?: string;
  iconBgClass?: string;
}

export function MetricCard({
  label,
  value,
  description,
  icon,
  iconColorClass = "text-[#426B50]",
  iconBgClass = "bg-[#426B50]/10",
}: MetricCardProps) {
  return (
    <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] hover:border-[#426B50]/35 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-[#747970]">{label}</span>
        <span
          className={`w-7 h-7 rounded-lg ${iconBgClass} flex items-center justify-center ${iconColorClass}`}
        >
          {icon}
        </span>
      </div>
      <div className="text-xl sm:text-2xl font-bold text-[#20231F] tracking-tight tabular-nums">
        {value}
      </div>
      <p className="text-[11px] text-[#747970] mt-1">{description}</p>
    </div>
  );
}
