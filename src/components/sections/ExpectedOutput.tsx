'use client';
import { TrendingUp, MonitorPlay, Search } from 'lucide-react';
import SectionCard from '../ui/SectionCard';
import KPICard from '../ui/KPICard';
import { fmt, fmtShort } from '../../utils/formatters';
import type { AdSpendCalc, SummaryCalc } from '../../types/dashboard';

interface Props {
  meta: AdSpendCalc;
  google: AdSpendCalc;
  summary: SummaryCalc;
}

export default function ExpectedOutput({ meta, google, summary }: Props) {
  const totalSpend = meta.monthlySpend + google.monthlySpend;
  const totalRevenue = meta.totalOrderValue + google.totalOrderValue;
  const totalOrders = meta.totalOrders + google.totalOrders;

  return (
    <SectionCard id="expected" title="Expected Output"
      subtitle="Projected results combining Meta + Google ad spend"
      icon={<TrendingUp className="w-5 h-5" />} accent="#EA6C2D">

      <div className="space-y-5">
        {/* Combined KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <KPICard label="Total Ad Spend" value={fmt(totalSpend)} sub="Meta + Google" accent />
          <KPICard label="Projected Revenue" value={fmtShort(totalRevenue)} sub="Combined order value" />
          <KPICard label="Total Orders" value={totalOrders.toFixed(0)} sub="Est. conversions" />
          <KPICard label="Avg ROAS" value={`${summary.avgROAS.toFixed(2)}x`} sub="Revenue / Spend" />
        </div>

        {/* Per-platform breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Meta */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/30 p-4">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <MonitorPlay className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-bold text-gray-900">Meta Ads</h3>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Ad Spend', value: fmt(meta.monthlySpend) },
                { label: 'Platform Payable (incl. GST)', value: fmt(meta.platformPayable), highlight: true },
                { label: 'Projected Revenue', value: fmt(meta.totalOrderValue) },
                { label: 'Orders', value: meta.totalOrders.toFixed(0) },
                { label: 'ROAS', value: meta.avgROAS > 0 ? `${meta.avgROAS.toFixed(2)}x` : '—' },
                { label: 'Active Days', value: `${meta.dailyMetrics.filter(d => d.spend > 0).length} / ${meta.daysInMonth}` },
              ].map((row) => (
                <div key={row.label} className={`flex justify-between items-center px-3 py-2 rounded-xl ${row.highlight ? 'bg-blue-600 text-white' : 'bg-white border border-gray-100'}`}>
                  <span className={`text-xs ${row.highlight ? 'text-white/80' : 'text-gray-500'}`}>{row.label}</span>
                  <span className={`text-sm font-black ${row.highlight ? 'text-white' : 'text-gray-900'}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Google */}
          <div className="rounded-2xl border border-green-200 bg-green-50/30 p-4">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Search className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-bold text-gray-900">Google Ads</h3>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Ad Spend', value: fmt(google.monthlySpend) },
                { label: 'Platform Payable (incl. GST)', value: fmt(google.platformPayable), highlight: true },
                { label: 'Projected Revenue', value: fmt(google.totalOrderValue) },
                { label: 'Orders', value: google.totalOrders.toFixed(0) },
                { label: 'ROAS', value: google.avgROAS > 0 ? `${google.avgROAS.toFixed(2)}x` : '—' },
                { label: 'Active Days', value: `${google.dailyMetrics.filter(d => d.spend > 0).length} / ${google.daysInMonth}` },
              ].map((row) => (
                <div key={row.label} className={`flex justify-between items-center px-3 py-2 rounded-xl ${row.highlight ? 'bg-green-600 text-white' : 'bg-white border border-gray-100'}`}>
                  <span className={`text-xs ${row.highlight ? 'text-white/80' : 'text-gray-500'}`}>{row.label}</span>
                  <span className={`text-sm font-black ${row.highlight ? 'text-white' : 'text-gray-900'}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Return multiple */}
        <div className="rounded-2xl border border-[#EA6C2D]/20 bg-orange-50/40 p-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Platform Payable</p>
              <p className="font-black text-gray-900">{fmt(summary.totalPlatformPayable)}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">incl. GST</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Projected Revenue</p>
              <p className="font-black text-gray-900">{fmt(totalRevenue)}</p>
            </div>
            <div className="bg-[#EA6C2D] rounded-xl p-3 text-center col-span-2 sm:col-span-1">
              <p className="text-xs text-white/80 mb-1">Return Multiple</p>
              <p className="font-black text-white text-lg">{summary.returnMultiple > 0 ? `${summary.returnMultiple.toFixed(2)}x` : '—'}</p>
              <p className="text-[10px] text-white/70 mt-0.5">Revenue / Platform Payable</p>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
