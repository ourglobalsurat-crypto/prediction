'use client';
import { Link, Info } from 'lucide-react';
import SectionCard from '../ui/SectionCard';
import NumberInput from '../ui/NumberInput';
import GSTSelector from '../ui/GSTSelector';
import BillingBadge from '../ui/BillingBadge';
import { fmt } from '../../utils/formatters';
import type { DirectPassThroughData, GoKwikSubCalc } from '../../types/dashboard';

interface Props {
  data: DirectPassThroughData;
  calc: GoKwikSubCalc;
  onChange: (d: DirectPassThroughData) => void;
}

export default function DirectPassThrough({ data, calc, onChange }: Props) {
  return (
    <SectionCard id="pass-through" title="Direct Pass-Through Costs"
      subtitle="Costs paid directly to third parties — not billed by Global Surat"
      icon={<Link className="w-5 h-5" />} accent="#7C3AED">

      <div className="space-y-4">
        <div className="rounded-2xl border border-violet-200 bg-violet-50/30 p-4">
          <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
            <h3 className="font-bold text-gray-900">GoKwik Monthly Subscription</h3>
            <BillingBadge owner="GoKwik" />
          </div>
          <div className="flex items-start gap-2 text-xs text-violet-600 bg-violet-100 border border-violet-200 rounded-xl px-3 py-2 mb-4">
            <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
            <span>This subscription is billed and paid directly to GoKwik. It is <strong>not</strong> included in Global Surat&apos;s invoice.</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Subscription Amount</p>
              <NumberInput
                value={data.goKwikSubscription.amount}
                onChange={(v) => onChange({ ...data, goKwikSubscription: { ...data.goKwikSubscription, amount: v } })}
                prefix="₹"
              />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">GST Rate</p>
              <GSTSelector
                value={data.goKwikSubscription.gstRate}
                onChange={(v) => onChange({ ...data, goKwikSubscription: { ...data.goKwikSubscription, gstRate: v } })}
              />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1.5">Total Payable to GoKwik</p>
              <div className="h-10 flex items-center px-3 bg-violet-100 rounded-xl border border-violet-200">
                <span className="font-black text-violet-800">{fmt(calc.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Base Amount</p>
              <p className="font-bold text-gray-800">{fmt(calc.amount)}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">GST ({data.goKwikSubscription.gstRate}%)</p>
              <p className="font-bold text-gray-800">{fmt(calc.gst)}</p>
            </div>
            <div className="bg-violet-600 rounded-xl p-3 text-center">
              <p className="text-xs text-white/80 mb-1">Total to GoKwik</p>
              <p className="font-black text-white text-lg">{fmt(calc.total)}</p>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
