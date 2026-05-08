'use client';
import { ClipboardList } from 'lucide-react';
import SectionCard from '../ui/SectionCard';
import BillingBadge from '../ui/BillingBadge';
import { fmt } from '../../utils/formatters';
import type {
  DashboardData, OneTimeCalc, MonthlyCalc, GoKwikSubCalc, AdSpendCalc, SummaryCalc,
} from '../../types/dashboard';

interface Props {
  data: DashboardData;
  oneTime: OneTimeCalc;
  monthly: MonthlyCalc;
  goKwik: GoKwikSubCalc;
  meta: AdSpendCalc;
  google: AdSpendCalc;
  summary: SummaryCalc;
}

interface LineItem {
  category: string;
  description: string;
  qty: string;
  unitPrice: string;
  subtotal: number;
  gst: number;
  total: number;
  billingOwner: 'GlobalSurat' | 'GoKwik' | 'Meta' | 'Google';
  frequency: 'One-Time' | 'Monthly';
}

export default function DetailedLineItems({ data, oneTime, monthly, goKwik, meta, google, summary }: Props) {
  const ot = data.oneTimeSetup;
  const mo = data.monthlyRecurring;
  const gstRate = ot.gstRate;
  const moGstRate = mo.gstRate;

  const lines: LineItem[] = [];

  // One-time: CRO
  if (ot.websiteCRO.workHours > 0) {
    const sub = ot.websiteCRO.workHours * ot.websiteCRO.hourlyRate;
    lines.push({
      category: 'One-Time Setup',
      description: 'Website CRO Changes',
      qty: `${ot.websiteCRO.workHours} hrs`,
      unitPrice: fmt(ot.websiteCRO.hourlyRate) + '/hr',
      subtotal: sub,
      gst: sub * (gstRate / 100),
      total: sub * (1 + gstRate / 100),
      billingOwner: 'GlobalSurat',
      frequency: 'One-Time',
    });
  }

  // One-time: GoKwik setup
  if (ot.goKwikSetup.amount > 0) {
    const sub = ot.goKwikSetup.amount;
    const owner = ot.goKwikSetup.billingOwner;
    const includeGST = owner === 'GlobalSurat';
    lines.push({
      category: 'One-Time Setup',
      description: 'GoKwik Setup Fee',
      qty: '1',
      unitPrice: fmt(sub),
      subtotal: sub,
      gst: includeGST ? sub * (gstRate / 100) : 0,
      total: includeGST ? sub * (1 + gstRate / 100) : sub,
      billingOwner: owner,
      frequency: 'One-Time',
    });
  }

  // Monthly: SEO — single aggregated line
  const seoSub = mo.seoDeliverables.filter(d => d.included).reduce((s, d) => s + d.monthlyPrice, 0);
  if (seoSub > 0) {
    lines.push({ category: 'Monthly', description: 'SEO Services', qty: '1 month', unitPrice: fmt(seoSub), subtotal: seoSub, gst: seoSub * (moGstRate / 100), total: seoSub * (1 + moGstRate / 100), billingOwner: 'GlobalSurat', frequency: 'Monthly' });
  }

  // Monthly: Performance Marketing — single line
  const { platform, metaFee, googleFee, bundleFee } = mo.performanceMarketing;
  const perfDesc = platform === 'Meta' ? 'Performance Marketing (Meta)' : platform === 'Google' ? 'Performance Marketing (Google)' : 'Performance Marketing (Meta + Google)';
  const perfSub = platform === 'Meta' ? metaFee : platform === 'Google' ? googleFee : bundleFee;
  if (perfSub > 0) {
    lines.push({ category: 'Monthly', description: perfDesc, qty: '1 month', unitPrice: fmt(perfSub), subtotal: perfSub, gst: perfSub * (moGstRate / 100), total: perfSub * (1 + moGstRate / 100), billingOwner: 'GlobalSurat', frequency: 'Monthly' });
  }

  // Monthly: Social Media — single aggregated line
  const { reels, carouselPosts, stories } = mo.socialMedia;
  const smSub = (reels.count * reels.pricePerUnit) + (carouselPosts.count * carouselPosts.pricePerUnit) + (stories.count * stories.pricePerUnit);
  if (smSub > 0) {
    lines.push({ category: 'Monthly', description: 'Social Media Management', qty: '1 month', unitPrice: fmt(smSub), subtotal: smSub, gst: smSub * (moGstRate / 100), total: smSub * (1 + moGstRate / 100), billingOwner: 'GlobalSurat', frequency: 'Monthly' });
  }

  // Monthly: Value-Add (priced only) — single aggregated line
  const vaSub = mo.valueAddServices.filter(v => v.included && v.price > 0).reduce((s, v) => s + v.price, 0);
  if (vaSub > 0) {
    lines.push({ category: 'Monthly', description: 'Value-Add Services', qty: '1 month', unitPrice: fmt(vaSub), subtotal: vaSub, gst: vaSub * (moGstRate / 100), total: vaSub * (1 + moGstRate / 100), billingOwner: 'GlobalSurat', frequency: 'Monthly' });
  }

  // Pass-through: GoKwik subscription
  if (goKwik.amount > 0) {
    lines.push({
      category: 'Pass-Through',
      description: 'GoKwik Monthly Subscription',
      qty: '1 month',
      unitPrice: fmt(goKwik.amount),
      subtotal: goKwik.amount,
      gst: goKwik.gst,
      total: goKwik.total,
      billingOwner: 'GoKwik',
      frequency: 'Monthly',
    });
  }

  // Ad Spend: Meta
  if (meta.monthlySpend > 0) {
    lines.push({
      category: 'Ad Spend',
      description: 'Meta Ads — Monthly Budget',
      qty: `${meta.dailyMetrics.filter(d => d.spend > 0).length} days`,
      unitPrice: '—',
      subtotal: meta.monthlySpend,
      gst: meta.platformGST,
      total: meta.platformPayable,
      billingOwner: 'Meta',
      frequency: 'Monthly',
    });
  }

  // Ad Spend: Google
  if (google.monthlySpend > 0) {
    lines.push({
      category: 'Ad Spend',
      description: 'Google Ads — Monthly Budget',
      qty: `${google.dailyMetrics.filter(d => d.spend > 0).length} days`,
      unitPrice: '—',
      subtotal: google.monthlySpend,
      gst: google.platformGST,
      total: google.platformPayable,
      billingOwner: 'Google',
      frequency: 'Monthly',
    });
  }

  const grandTotal = lines.reduce((s, l) => s + l.total, 0);
  const grandSubtotal = lines.reduce((s, l) => s + l.subtotal, 0);
  const grandGST = lines.reduce((s, l) => s + l.gst, 0);

  return (
    <SectionCard id="line-items" title="Detailed Line Items"
      subtitle="Full cost breakdown — all services, GST, and billing owners"
      icon={<ClipboardList className="w-5 h-5" />} accent="#EA6C2D">

      <div className="space-y-4">
        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 font-semibold">
              <tr>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Description</th>
                <th className="text-center px-4 py-3">Freq.</th>
                <th className="text-right px-4 py-3">Qty</th>
                <th className="text-right px-4 py-3">Unit Price</th>
                <th className="text-right px-4 py-3">Subtotal</th>
                <th className="text-right px-4 py-3">GST</th>
                <th className="text-right px-4 py-3">Total</th>
                <th className="text-center px-4 py-3">Billed By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {lines.map((line, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                      {line.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-800">{line.description}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${line.frequency === 'One-Time' ? 'bg-amber-100 text-amber-700' : 'bg-blue-50 text-blue-600'}`}>
                      {line.frequency}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-600">{line.qty}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{line.unitPrice}</td>
                  <td className="px-4 py-3 text-right text-gray-800 font-medium">{fmt(line.subtotal)}</td>
                  <td className="px-4 py-3 text-right text-gray-500">{fmt(line.gst)}</td>
                  <td className="px-4 py-3 text-right font-black text-gray-900">{fmt(line.total)}</td>
                  <td className="px-4 py-3 text-center">
                    <BillingBadge owner={line.billingOwner} />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2 border-gray-200">
              <tr>
                <td colSpan={5} className="px-4 py-3 font-bold text-gray-700">Grand Total</td>
                <td className="px-4 py-3 text-right font-bold text-gray-800">{fmt(grandSubtotal)}</td>
                <td className="px-4 py-3 text-right font-bold text-gray-800">{fmt(grandGST)}</td>
                <td className="px-4 py-3 text-right font-black text-[#EA6C2D] text-base">{fmt(grandTotal)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {lines.map((line, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-3">
              <div className="flex items-start justify-between mb-2 gap-2">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{line.description}</p>
                  <p className="text-xs text-gray-400">{line.category}</p>
                </div>
                <BillingBadge owner={line.billingOwner} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-gray-400 mb-0.5">Subtotal</p>
                  <p className="font-semibold text-gray-700">{fmt(line.subtotal)}</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-0.5">GST</p>
                  <p className="font-semibold text-gray-700">{fmt(line.gst)}</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-0.5">Total</p>
                  <p className="font-black text-gray-900">{fmt(line.total)}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="border-t-2 border-gray-200 pt-3 flex justify-between items-center px-1">
            <p className="font-bold text-gray-700">Grand Total</p>
            <p className="font-black text-[#EA6C2D] text-lg">{fmt(grandTotal)}</p>
          </div>
        </div>

        {/* Summary breakdown by payee */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50/50 p-4">
          <p className="font-bold text-gray-900 mb-3 text-sm">Total by Billing Owner</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(['GlobalSurat', 'GoKwik', 'Meta', 'Google'] as const).map((owner) => {
              const ownerTotal = lines.filter(l => l.billingOwner === owner).reduce((s, l) => s + l.total, 0);
              if (ownerTotal === 0) return null;
              return (
                <div key={owner} className="bg-white rounded-xl border border-gray-200 p-3 text-center">
                  <BillingBadge owner={owner} />
                  <p className="font-black text-gray-900 text-sm mt-2">{fmt(ownerTotal)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
