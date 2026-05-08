'use client';
import { FileText, Building2, Zap, BarChart2 } from 'lucide-react';
import { ReactNode } from 'react';
import SectionCard from '../ui/SectionCard';
import { fmt } from '../../utils/formatters';
import type { SummaryCalc, OneTimeCalc, MonthlyCalc, GoKwikSubCalc } from '../../types/dashboard';

interface Props {
  summary: SummaryCalc;
  oneTime: OneTimeCalc;
  monthly: MonthlyCalc;
  goKwik: GoKwikSubCalc;
}

function StreamCard({
  title, icon, color, bgColor, borderColor, rows, total, totalLabel,
}: {
  title: string;
  icon: ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
  rows: { label: string; value: string; sub?: string }[];
  total: string;
  totalLabel: string;
}) {
  return (
    <div className={`rounded-2xl border p-4 ${borderColor} ${bgColor}`}>
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}18`, color }}>
          {icon}
        </div>
        <h3 className="font-bold text-gray-900">{title}</h3>
      </div>
      <div className="space-y-2 mb-4">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between items-center px-3 py-2 rounded-xl bg-white border border-gray-100">
            <div>
              <p className="text-xs text-gray-500">{r.label}</p>
              {r.sub && <p className="text-[10px] text-gray-400">{r.sub}</p>}
            </div>
            <span className="text-sm font-bold text-gray-900">{r.value}</span>
          </div>
        ))}
      </div>
      <div className="rounded-xl p-3 text-center" style={{ backgroundColor: color }}>
        <p className="text-xs text-white/80 mb-0.5">{totalLabel}</p>
        <p className="font-black text-white text-xl">{total}</p>
      </div>
    </div>
  );
}

export default function FinalQuoteSummary({ summary, oneTime, monthly, goKwik }: Props) {
  return (
    <SectionCard id="summary" title="Final Quote Summary"
      subtitle="Three separate payment streams — clearly separated by payee"
      icon={<FileText className="w-5 h-5" />} accent="#EA6C2D">

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StreamCard
            title="Global Surat"
            icon={<Building2 className="w-4 h-4" />}
            color="#EA6C2D"
            bgColor="bg-orange-50/30"
            borderColor="border-[#EA6C2D]/20"
            rows={[
              { label: 'One-Time Setup', value: fmt(oneTime.gsTotal), sub: `incl. ${fmt(oneTime.gsGST)} GST` },
              { label: 'Monthly Services', value: fmt(monthly.total), sub: `incl. ${fmt(monthly.gst)} GST` },
            ]}
            totalLabel="First Month to Global Surat"
            total={fmt(summary.firstMonthGS)}
          />

          <StreamCard
            title="GoKwik"
            icon={<Zap className="w-4 h-4" />}
            color="#7C3AED"
            bgColor="bg-violet-50/30"
            borderColor="border-violet-200"
            rows={[
              ...(summary.goKwikSetupDirect > 0
                ? [{ label: 'Setup Fee (Direct)', value: fmt(summary.goKwikSetupDirect) }]
                : []),
              { label: 'Monthly Subscription', value: fmt(goKwik.total), sub: `incl. ${fmt(goKwik.gst)} GST` },
            ]}
            totalLabel="Total to GoKwik"
            total={fmt(summary.goKwikMonthly + summary.goKwikSetupDirect)}
          />

          <StreamCard
            title="Meta & Google"
            icon={<BarChart2 className="w-4 h-4" />}
            color="#1877F2"
            bgColor="bg-blue-50/30"
            borderColor="border-blue-200"
            rows={[
              { label: 'Meta Ads Payable', value: fmt(summary.metaPayable), sub: 'incl. GST' },
              { label: 'Google Ads Payable', value: fmt(summary.googlePayable), sub: 'incl. GST' },
            ]}
            totalLabel="Total Ad Platform Spend"
            total={fmt(summary.metaPayable + summary.googlePayable)}
          />
        </div>

        {/* Grand totals */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50/50 p-4">
          <p className="font-bold text-gray-900 mb-4 text-sm">Grand Total Summary</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border-2 border-[#EA6C2D] bg-white p-4">
              <p className="text-xs font-semibold text-gray-500 mb-1">First Month — Total Outflow</p>
              <p className="font-black text-[#EA6C2D] text-2xl">{fmt(summary.firstMonthTotal)}</p>
              <p className="text-xs text-gray-400 mt-1">One-time + monthly + GoKwik + ads</p>
            </div>
            <div className="rounded-xl border-2 border-gray-200 bg-white p-4">
              <p className="text-xs font-semibold text-gray-500 mb-1">Recurring Monthly — Total Outflow</p>
              <p className="font-black text-gray-900 text-2xl">{fmt(summary.recurringTotal)}</p>
              <p className="text-xs text-gray-400 mt-1">Monthly services + GoKwik + ads</p>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
