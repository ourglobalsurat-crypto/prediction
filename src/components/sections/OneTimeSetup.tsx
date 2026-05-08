'use client';
import { Wrench, Info } from 'lucide-react';
import SectionCard from '../ui/SectionCard';
import NumberInput from '../ui/NumberInput';
import GSTSelector from '../ui/GSTSelector';
import BillingBadge from '../ui/BillingBadge';
import { fmt } from '../../utils/formatters';
import type { OneTimeSetupData, OneTimeCalc } from '../../types/dashboard';

interface Props {
  data: OneTimeSetupData;
  calc: OneTimeCalc;
  onChange: (d: OneTimeSetupData) => void;
}

export default function OneTimeSetup({ data, calc, onChange }: Props) {
  const set = (path: string, value: any) => {
    const d = JSON.parse(JSON.stringify(data));
    path.split('.').reduce((obj, k, i, arr) => {
      if (i === arr.length - 1) obj[k] = value;
      return obj[k];
    }, d);
    onChange(d);
  };

  return (
    <SectionCard id="one-time" title="One-Time Setup"
      subtitle="Foundational work — pay once, runs forever"
      icon={<Wrench className="w-5 h-5" />} accent="#EA6C2D">

      <div className="space-y-5">
        {/* Website CRO */}
        <div className="rounded-2xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-bold text-gray-900">Website CRO Changes</h3>
            <BillingBadge owner="GlobalSurat" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Work Hours</p>
              <NumberInput value={data.websiteCRO.workHours} onChange={(v) => set('websiteCRO.workHours', v)} suffix="hrs" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Hourly Rate</p>
              <NumberInput value={data.websiteCRO.hourlyRate} onChange={(v) => set('websiteCRO.hourlyRate', v)} prefix="₹" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Subtotal</p>
              <div className="h-10 flex items-center px-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="font-black text-gray-900">{fmt(calc.cro)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* GoKwik Setup */}
        <div className="rounded-2xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-bold text-gray-900">GoKwik Setup</h3>
            <BillingBadge owner={data.goKwikSetup.billingOwner} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Setup Amount</p>
              <NumberInput value={data.goKwikSetup.amount} onChange={(v) => set('goKwikSetup.amount', v)} prefix="₹" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Billing Owner</p>
              <select value={data.goKwikSetup.billingOwner}
                onChange={(e) => set('goKwikSetup.billingOwner', e.target.value)}
                className="w-full h-10 px-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#EA6C2D]/20 focus:border-[#EA6C2D] bg-white">
                <option value="GlobalSurat">Global Surat</option>
                <option value="GoKwik">GoKwik (Direct)</option>
              </select>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Subtotal</p>
              <div className="h-10 flex items-center px-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="font-black text-gray-900">{fmt(calc.goKwikSetupAmount)}</span>
              </div>
            </div>
          </div>
          {data.goKwikSetup.billingOwner === 'GoKwik' && (
            <div className="mt-3 flex items-start gap-2 text-xs text-violet-700 bg-violet-50 border border-violet-200 rounded-xl px-3 py-2">
              <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span>GoKwik Setup will be billed and collected directly by GoKwik. Not included in Global Surat&apos;s invoice.</span>
            </div>
          )}
        </div>

        {/* Totals */}
        <div className="rounded-2xl border border-[#EA6C2D]/20 bg-orange-50/40 p-4">
          <div className="flex items-center gap-2 mb-4">
            <p className="font-bold text-gray-900">One-Time Totals</p>
            <GSTSelector value={data.gstRate} onChange={(v) => onChange({ ...data, gstRate: v })} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Subtotal (GS)</p>
              <p className="font-bold text-gray-800">{fmt(calc.gsSubtotal)}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">GST ({data.gstRate}%)</p>
              <p className="font-bold text-gray-800">{fmt(calc.gsGST)}</p>
            </div>
            <div className="bg-[#EA6C2D] rounded-xl p-3 text-center col-span-2 sm:col-span-1">
              <p className="text-xs text-white/80 mb-1">Total to Global Surat</p>
              <p className="font-black text-white text-lg">{fmt(calc.gsTotal)}</p>
            </div>
            {calc.goKwikDirectAmount > 0 && (
              <div className="bg-violet-50 rounded-xl border border-violet-200 p-3 text-center">
                <p className="text-xs text-violet-600 mb-1">GoKwik Direct</p>
                <p className="font-black text-violet-700">{fmt(calc.goKwikDirectAmount)}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
