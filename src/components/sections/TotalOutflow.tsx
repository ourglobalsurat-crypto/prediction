'use client';
import { DollarSign } from 'lucide-react';
import SectionCard from '../ui/SectionCard';
import { fmt } from '../../utils/formatters';
import type { SummaryCalc, OneTimeCalc, MonthlyCalc, GoKwikSubCalc, AdSpendCalc } from '../../types/dashboard';

interface Props {
  summary: SummaryCalc;
  oneTime: OneTimeCalc;
  monthly: MonthlyCalc;
  goKwik: GoKwikSubCalc;
  meta: AdSpendCalc;
  google: AdSpendCalc;
}

interface LineRow {
  label: string;
  value: number;
  badge?: string;
  badgeColor?: string;
  isTotal?: boolean;
}

function OutflowCard({ title, subtitle, rows, total, accent }: {
  title: string;
  subtitle: string;
  rows: LineRow[];
  total: number;
  accent: boolean;
}) {
  return (
    <div className={`rounded-2xl border p-4 ${accent ? 'border-[#EA6C2D]/20 bg-orange-50/20' : 'border-gray-200 bg-gray-50/20'}`}>
      <div className="mb-4">
        <p className={`font-bold text-lg ${accent ? 'text-[#EA6C2D]' : 'text-gray-900'}`}>{title}</p>
        <p className="text-xs text-gray-400">{subtitle}</p>
      </div>
      <div className="space-y-1.5 mb-4">
        {rows.map((row) => (
          <div key={row.label}
            className={`flex items-center justify-between px-3 py-2 rounded-xl ${row.isTotal ? 'bg-gray-100 border border-gray-200' : 'bg-white border border-gray-100'}`}>
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs text-gray-600 truncate">{row.label}</span>
              {row.badge && (
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ${row.badgeColor}`}>
                  {row.badge}
                </span>
              )}
            </div>
            <span className={`text-sm font-black flex-shrink-0 ml-2 ${row.isTotal ? 'text-gray-900' : 'text-gray-800'}`}>
              {fmt(row.value)}
            </span>
          </div>
        ))}
      </div>
      <div className={`rounded-xl p-4 text-center ${accent ? 'bg-[#EA6C2D]' : 'bg-gray-800'}`}>
        <p className="text-xs text-white/70 mb-1">{title}</p>
        <p className="font-black text-white text-2xl">{fmt(total)}</p>
      </div>
    </div>
  );
}

export default function TotalOutflow({ summary, oneTime, monthly, goKwik, meta, google }: Props) {
  const firstMonthRows: LineRow[] = [
    { label: 'One-Time Setup (GS)', value: oneTime.gsTotal, badge: 'Global Surat', badgeColor: 'bg-[#EA6C2D]/10 text-[#EA6C2D]' },
    ...(oneTime.goKwikDirectAmount > 0
      ? [{ label: 'GoKwik Setup (Direct)', value: oneTime.goKwikDirectAmount, badge: 'GoKwik', badgeColor: 'bg-violet-100 text-violet-700' }]
      : []),
    { label: 'Monthly Services (GS)', value: monthly.total, badge: 'Global Surat', badgeColor: 'bg-[#EA6C2D]/10 text-[#EA6C2D]' },
    { label: 'GoKwik Subscription', value: goKwik.total, badge: 'GoKwik', badgeColor: 'bg-violet-100 text-violet-700' },
    { label: 'Meta Ads', value: meta.platformPayable, badge: 'Meta', badgeColor: 'bg-blue-100 text-blue-700' },
    { label: 'Google Ads', value: google.platformPayable, badge: 'Google', badgeColor: 'bg-green-100 text-green-700' },
  ];

  const recurringRows: LineRow[] = [
    { label: 'Monthly Services (GS)', value: monthly.total, badge: 'Global Surat', badgeColor: 'bg-[#EA6C2D]/10 text-[#EA6C2D]' },
    { label: 'GoKwik Subscription', value: goKwik.total, badge: 'GoKwik', badgeColor: 'bg-violet-100 text-violet-700' },
    { label: 'Meta Ads', value: meta.platformPayable, badge: 'Meta', badgeColor: 'bg-blue-100 text-blue-700' },
    { label: 'Google Ads', value: google.platformPayable, badge: 'Google', badgeColor: 'bg-green-100 text-green-700' },
  ];

  return (
    <SectionCard id="outflow" title="Total Outflow Summary"
      subtitle="Complete cost breakdown — first month vs recurring"
      icon={<DollarSign className="w-5 h-5" />} accent="#EA6C2D">

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <OutflowCard
          title="First Month Total"
          subtitle="Includes one-time setup + all recurring costs"
          rows={firstMonthRows}
          total={summary.firstMonthTotal}
          accent
        />
        <OutflowCard
          title="Recurring Monthly Total"
          subtitle="Every subsequent month — no one-time costs"
          rows={recurringRows}
          total={summary.recurringTotal}
          accent={false}
        />
      </div>

      {/* Savings callout */}
      {(summary.firstMonthTotal - summary.recurringTotal) > 0 && (
        <div className="mt-4 rounded-2xl border border-green-200 bg-green-50/50 p-4 flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="font-semibold text-green-800 text-sm">Monthly savings from Month 2 onwards</p>
            <p className="text-xs text-green-600 mt-0.5">No more one-time charges</p>
          </div>
          <p className="font-black text-green-700 text-xl">{fmt(summary.firstMonthTotal - summary.recurringTotal)}</p>
        </div>
      )}
    </SectionCard>
  );
}
