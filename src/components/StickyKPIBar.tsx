'use client';
import { BarChart2 } from 'lucide-react';
import { fmt } from '../utils/formatters';
import type { SummaryCalc } from '../types/dashboard';

interface Props {
  calc: SummaryCalc | null;
}

export default function StickyKPIBar({ calc }: Props) {
  if (!calc) {
    return (
      <div className="p-5 flex flex-col items-center justify-center h-full text-center">
        <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
          <BarChart2 className="w-6 h-6 text-gray-400" />
        </div>
        <p className="text-sm font-semibold text-gray-500">Select a client</p>
        <p className="text-xs text-gray-400 mt-1">Projections appear here</p>
      </div>
    );
  }

  const rows = [
    { label: 'First Month to Global Surat', value: fmt(calc.firstMonthGS), accent: true },
    { label: 'Recurring Monthly (GS)', value: fmt(calc.recurringGS), accent: false },
    { label: 'GoKwik Monthly', value: fmt(calc.goKwikMonthly), accent: false },
    { label: 'Meta Ads Payable', value: fmt(calc.metaPayable), accent: false },
    { label: 'Google Ads Payable', value: fmt(calc.googlePayable), accent: false },
    { label: 'First Month Total Outflow', value: fmt(calc.firstMonthTotal), accent: true },
    { label: 'Recurring Monthly Outflow', value: fmt(calc.recurringTotal), accent: false },
    { label: 'Projected Revenue', value: fmt(calc.combinedOrderValue), accent: false },
    { label: 'Projected Orders', value: calc.combinedOrders.toFixed(0), accent: false },
    { label: 'Avg ROAS', value: `${calc.avgROAS.toFixed(2)}x`, accent: false },
    { label: 'Return Multiple', value: `${calc.returnMultiple.toFixed(2)}x`, accent: false },
  ];

  return (
    <div className="p-4 space-y-2">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Live Summary</p>
      {rows.map((r) => (
        <div key={r.label} className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl ${r.accent ? 'bg-[#EA6C2D]/8 border border-[#EA6C2D]/20' : 'bg-gray-50'}`}>
          <span className="text-xs text-gray-600 leading-snug">{r.label}</span>
          <span className={`text-sm font-black whitespace-nowrap ${r.accent ? 'text-[#EA6C2D]' : 'text-gray-900'}`}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}
