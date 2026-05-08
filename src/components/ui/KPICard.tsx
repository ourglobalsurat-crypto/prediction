'use client';
import { ReactNode } from 'react';

interface Props {
  label: string;
  value: string;
  sub?: string;
  icon?: ReactNode;
  accent?: boolean;
  className?: string;
}

export default function KPICard({ label, value, sub, icon, accent, className = '' }: Props) {
  return (
    <div className={`rounded-2xl border p-4 bg-white ${accent ? 'border-[#EA6C2D] bg-orange-50/40' : 'border-gray-200'} ${className}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-gray-500 leading-snug">{label}</p>
        {icon && (
          <div className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center ${accent ? 'bg-[#EA6C2D]/15 text-[#EA6C2D]' : 'bg-gray-100 text-gray-500'}`}>
            {icon}
          </div>
        )}
      </div>
      <p className={`mt-2 text-2xl font-black tracking-tight ${accent ? 'text-[#EA6C2D]' : 'text-gray-900'}`}>{value}</p>
      {sub && <p className="mt-0.5 text-xs text-gray-400">{sub}</p>}
    </div>
  );
}
