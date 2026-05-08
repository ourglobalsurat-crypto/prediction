'use client';
import { memo, useState } from 'react';
import { MonitorPlay, Search } from 'lucide-react';
import SectionCard from '../ui/SectionCard';
import NumberInput from '../ui/NumberInput';
import GSTSelector from '../ui/GSTSelector';
import BillingBadge from '../ui/BillingBadge';
import { fmt, fmtShort } from '../../utils/formatters';
import { getDaysInMonth, getMonthName, getMonthOptions, getYearOptions, ensureDailySpend } from '../../utils/dateUtils';
import type { AdSpendData, AdSpendCalc } from '../../types/dashboard';

interface Props {
  data: AdSpendData;
  calc: AdSpendCalc;
  platform: 'Meta' | 'Google';
  onChange: (d: AdSpendData) => void;
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface DayCellProps {
  day: number;
  spend: number;
  orderValue: number;
  orders: number;
  onChange: (v: number) => void;
}

const DayCell = memo(function DayCell({ day, spend, orderValue, orders, onChange }: DayCellProps) {
  const [local, setLocal] = useState(String(spend || ''));
  const hasSpend = spend > 0;

  return (
    <div className={`rounded-xl border p-2 transition-colors ${hasSpend ? 'border-[#EA6C2D]/30 bg-orange-50/40' : 'border-gray-200 bg-white'}`}>
      <p className="text-[10px] font-bold text-gray-400 mb-1.5">{day}</p>
      <input
        type="number"
        min={0}
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        onBlur={() => {
          const v = parseFloat(local) || 0;
          setLocal(String(v || ''));
          onChange(v);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
        }}
        placeholder="0"
        className="w-full text-xs font-semibold text-gray-800 bg-transparent border-none outline-none placeholder-gray-300 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      {hasSpend && (
        <div className="mt-1 pt-1 border-t border-[#EA6C2D]/20 space-y-0.5">
          <p className="text-[9px] text-orange-500 font-medium truncate">{fmtShort(orderValue)}</p>
          <p className="text-[9px] text-gray-400 truncate">{orders.toFixed(0)} ord</p>
        </div>
      )}
    </div>
  );
});

export default function AdSpendProjector({ data, calc, platform, onChange }: Props) {
  const [quickFill, setQuickFill] = useState('');
  const monthOptions = getMonthOptions();
  const yearOptions = getYearOptions();
  const daysInMonth = getDaysInMonth(data.month, data.year);
  const spend = ensureDailySpend(data.dailySpend, data.month, data.year);

  const accentColor = platform === 'Meta' ? '#1877F2' : '#34A853';
  const accentBg = platform === 'Meta' ? 'bg-blue-600' : 'bg-green-600';
  const accentBorder = platform === 'Meta' ? 'border-blue-200 bg-blue-50/30' : 'border-green-200 bg-green-50/30';
  const sectionId = platform === 'Meta' ? 'meta-ads' : 'google-ads';
  const billingOwner = platform === 'Meta' ? 'Meta' : 'Google';

  function updateField(field: keyof AdSpendData, value: any) {
    onChange({ ...data, [field]: value });
  }

  function updateDay(index: number, value: number) {
    const next = ensureDailySpend(data.dailySpend, data.month, data.year);
    next[index] = value;
    onChange({ ...data, dailySpend: next });
  }

  function applyQuickFill() {
    const v = parseFloat(quickFill) || 0;
    onChange({ ...data, dailySpend: Array(daysInMonth).fill(v) });
    setQuickFill('');
  }

  function clearAll() {
    onChange({ ...data, dailySpend: Array(daysInMonth).fill(0) });
  }

  // Calendar offset: day 1 of the month's weekday (Monday=0)
  const firstDayOfWeek = new Date(data.year, data.month - 1, 1).getDay();
  const offset = (firstDayOfWeek + 6) % 7; // convert Sun=0 to Mon=0

  return (
    <SectionCard id={sectionId}
      title={`${platform === 'Meta' ? 'Meta' : 'Google'} Ads Spend Projector`}
      subtitle={`Daily ad spend calendar with ROAS projections — paid directly to ${platform === 'Meta' ? 'Meta' : 'Google'}`}
      icon={platform === 'Meta' ? <MonitorPlay className="w-5 h-5" /> : <Search className="w-5 h-5" />}
      accent={accentColor}>

      <div className="space-y-5">

        {/* Controls row */}
        <div className={`rounded-2xl border p-4 ${accentBorder}`}>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-bold text-gray-900">Campaign Settings</h3>
            <BillingBadge owner={billingOwner as any} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Month</p>
              <select value={data.month}
                onChange={(e) => updateField('month', parseInt(e.target.value))}
                className="w-full h-10 px-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#EA6C2D]/20 focus:border-[#EA6C2D] bg-white">
                {monthOptions.map((m) => (
                  <option key={m.value} value={m.value}>{m.label}</option>
                ))}
              </select>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Year</p>
              <select value={data.year}
                onChange={(e) => updateField('year', parseInt(e.target.value))}
                className="w-full h-10 px-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#EA6C2D]/20 focus:border-[#EA6C2D] bg-white">
                {yearOptions.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Target ROAS</p>
              <NumberInput value={data.targetROAS} onChange={(v) => updateField('targetROAS', v)} suffix="x" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Avg Order Value</p>
              <NumberInput value={data.averageOrderValue} onChange={(v) => updateField('averageOrderValue', v)} prefix="₹" />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <p className="text-xs text-gray-500 font-medium">Quick fill all days:</p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                value={quickFill}
                onChange={(e) => setQuickFill(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') applyQuickFill(); }}
                placeholder="Daily budget"
                className="w-32 h-8 px-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EA6C2D]/20 focus:border-[#EA6C2D] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button onClick={applyQuickFill}
                className="h-8 px-3 text-xs font-semibold bg-[#EA6C2D] text-white rounded-xl hover:bg-[#d55a1a] transition-colors">
                Fill
              </button>
              <button onClick={clearAll}
                className="h-8 px-3 text-xs font-semibold border border-gray-200 text-gray-500 rounded-xl hover:bg-gray-50 transition-colors">
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Calendar header */}
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
            {getMonthName(data.month)} {data.year} — {daysInMonth} days
          </p>

          {/* Desktop: 7-column grid */}
          <div className="hidden sm:block">
            <div className="grid grid-cols-7 gap-1 mb-1">
              {WEEK_DAYS.map((d) => (
                <p key={d} className="text-center text-[10px] font-bold text-gray-400 uppercase">{d}</p>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {/* Offset cells */}
              {Array(offset).fill(null).map((_, i) => (
                <div key={`off-${i}`} />
              ))}
              {calc.dailyMetrics.map((m, i) => (
                <DayCell
                  key={i}
                  day={m.day}
                  spend={m.spend}
                  orderValue={m.orderValue}
                  orders={m.orders}
                  onChange={(v) => updateDay(i, v)}
                />
              ))}
            </div>
          </div>

          {/* Mobile: 4-column grid */}
          <div className="sm:hidden grid grid-cols-4 gap-1.5">
            {calc.dailyMetrics.map((m, i) => (
              <DayCell
                key={i}
                day={m.day}
                spend={m.spend}
                orderValue={m.orderValue}
                orders={m.orders}
                onChange={(v) => updateDay(i, v)}
              />
            ))}
          </div>
        </div>

        {/* Summary strip */}
        <div className={`rounded-2xl border p-4 ${accentBorder}`}>
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <p className="font-bold text-gray-900">Monthly Summary</p>
            <div className="flex items-center gap-2">
              <GSTSelector value={data.gstRate} onChange={(v) => updateField('gstRate', v)} />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Total Ad Spend</p>
              <p className="font-black text-gray-900">{fmt(calc.monthlySpend)}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">GST ({data.gstRate}%)</p>
              <p className="font-black text-gray-900">{fmt(calc.platformGST)}</p>
            </div>
            <div className={`rounded-xl p-3 text-center ${accentBg}`}>
              <p className="text-xs text-white/80 mb-1">Platform Payable</p>
              <p className="font-black text-white text-lg">{fmt(calc.platformPayable)}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Projected Revenue</p>
              <p className="font-black text-gray-900">{fmt(calc.totalOrderValue)}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">{calc.totalOrders.toFixed(0)} orders</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Effective ROAS</p>
              <p className="font-black text-gray-900">{calc.avgROAS > 0 ? `${calc.avgROAS.toFixed(2)}x` : '—'}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Avg Daily Spend</p>
              <p className="font-black text-gray-900">
                {fmt(calc.monthlySpend > 0 ? calc.monthlySpend / calc.dailyMetrics.filter(m => m.spend > 0).length : 0)}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center col-span-2 sm:col-span-1">
              <p className="text-xs text-gray-500 mb-1">Active Days</p>
              <p className="font-black text-gray-900">
                {calc.dailyMetrics.filter(m => m.spend > 0).length} / {calc.daysInMonth}
              </p>
            </div>
          </div>
        </div>

      </div>
    </SectionCard>
  );
}
