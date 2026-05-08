'use client';
import { useState } from 'react';
import { Plus, Trash2, Calendar, Zap, Info } from 'lucide-react';
import SectionCard from '../ui/SectionCard';
import NumberInput from '../ui/NumberInput';
import GSTSelector from '../ui/GSTSelector';
import BillingBadge from '../ui/BillingBadge';
import { fmt, generateId } from '../../utils/formatters';
import type { MonthlyRecurringData, MonthlyCalc, SEODeliverable, ValueAddService } from '../../types/dashboard';

interface Props {
  data: MonthlyRecurringData;
  calc: MonthlyCalc;
  onChange: (d: MonthlyRecurringData) => void;
}

export default function MonthlyRecurring({ data, calc, onChange }: Props) {
  const [deleteSEOId, setDeleteSEOId] = useState<string | null>(null);

  function setSEO(deliverables: SEODeliverable[]) {
    onChange({ ...data, seoDeliverables: deliverables });
  }

  function addSEO() {
    const next: SEODeliverable = {
      id: generateId(),
      name: 'New Deliverable',
      monthlyPrice: 0,
      included: true,
    };
    setSEO([...data.seoDeliverables, next]);
  }

  function updateSEO(id: string, field: keyof SEODeliverable, value: any) {
    setSEO(data.seoDeliverables.map((d) => (d.id === id ? { ...d, [field]: value } : d)));
  }

  function removeSEO(id: string) {
    setSEO(data.seoDeliverables.filter((d) => d.id !== id));
    setDeleteSEOId(null);
  }

  function updatePerf(field: string, value: any) {
    onChange({ ...data, performanceMarketing: { ...data.performanceMarketing, [field]: value } });
  }

  function updateSM(key: string, field: string, value: any) {
    onChange({
      ...data,
      socialMedia: {
        ...data.socialMedia,
        [key]: { ...(data.socialMedia as any)[key], [field]: value },
      },
    });
  }

  function updateVA(id: string, field: keyof ValueAddService, value: any) {
    onChange({
      ...data,
      valueAddServices: data.valueAddServices.map((v) => (v.id === id ? { ...v, [field]: value } : v)),
    });
  }

  const { platform } = data.performanceMarketing;

  return (
    <SectionCard id="monthly" title="Monthly Recurring Services"
      subtitle="Ongoing retainer — billed every month to Global Surat"
      icon={<Calendar className="w-5 h-5" />} accent="#EA6C2D">

      <div className="space-y-5">

        {/* SEO Deliverables */}
        <div className="rounded-2xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-bold text-gray-900">SEO Deliverables</h3>
            <BillingBadge owner="GlobalSurat" />
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-200 mb-3">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 font-semibold">
                <tr>
                  <th className="text-left px-4 py-3 w-8"></th>
                  <th className="text-left px-4 py-3">Deliverable</th>
                  <th className="text-right px-4 py-3">Monthly Price</th>
                  <th className="px-4 py-3 w-12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.seoDeliverables.map((d) => (
                  <tr key={d.id} className={`transition-colors ${d.included ? 'hover:bg-gray-50/50' : 'opacity-50 bg-gray-50/30'}`}>
                    <td className="px-4 py-3">
                      <input type="checkbox" checked={d.included}
                        onChange={(e) => updateSEO(d.id, 'included', e.target.checked)}
                        className="w-4 h-4 accent-[#EA6C2D] cursor-pointer" />
                    </td>
                    <td className="px-4 py-3">
                      {deleteSEOId === d.id ? (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-red-600">Delete?</span>
                          <button onClick={() => removeSEO(d.id)} className="px-2 py-0.5 text-xs bg-red-500 text-white rounded-lg">Yes</button>
                          <button onClick={() => setDeleteSEOId(null)} className="px-2 py-0.5 text-xs bg-gray-200 text-gray-600 rounded-lg">No</button>
                        </div>
                      ) : (
                        <input value={d.name}
                          onChange={(e) => updateSEO(d.id, 'name', e.target.value)}
                          className="w-full bg-transparent font-medium text-gray-800 focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#EA6C2D] rounded px-1 py-0.5" />
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <NumberInput value={d.monthlyPrice} onChange={(v) => updateSEO(d.id, 'monthlyPrice', v)} prefix="₹" className="max-w-[140px] ml-auto" />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => setDeleteSEOId(d.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile SEO cards */}
          <div className="md:hidden space-y-2 mb-3">
            {data.seoDeliverables.map((d) => (
              <div key={d.id} className={`border border-gray-200 rounded-xl p-3 ${!d.included ? 'opacity-50' : ''}`}>
                <div className="flex items-center gap-3">
                  <input type="checkbox" checked={d.included}
                    onChange={(e) => updateSEO(d.id, 'included', e.target.checked)}
                    className="w-4 h-4 accent-[#EA6C2D] flex-shrink-0" />
                  <input value={d.name} onChange={(e) => updateSEO(d.id, 'name', e.target.value)}
                    className="flex-1 text-sm font-medium text-gray-800 bg-transparent focus:outline-none min-w-0" />
                  <NumberInput value={d.monthlyPrice} onChange={(v) => updateSEO(d.id, 'monthlyPrice', v)} prefix="₹" className="w-32 flex-shrink-0" />
                  <button onClick={() => removeSEO(d.id)} className="p-1 text-gray-300 hover:text-red-400 flex-shrink-0">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <button onClick={addSEO}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold border-2 border-dashed border-[#EA6C2D]/40 text-[#EA6C2D] rounded-xl hover:border-[#EA6C2D] hover:bg-orange-50 transition-all">
              <Plus className="w-3.5 h-3.5" /> Add Deliverable
            </button>
            <span className="text-sm font-black text-gray-900">SEO Total: {fmt(calc.seo)}</span>
          </div>
        </div>

        {/* Performance Marketing */}
        <div className="rounded-2xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
            <h3 className="font-bold text-gray-900">Performance Marketing</h3>
            <BillingBadge owner="GlobalSurat" />
          </div>
          <p className="text-xs text-gray-400 mb-4">Choose platform — bundled pricing if you take both</p>

          {/* Platform selector cards */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {/* Meta Only */}
            <button
              onClick={() => updatePerf('platform', 'Meta')}
              className={`relative flex flex-col items-center justify-center py-4 px-2 rounded-xl border-2 transition-all ${
                platform === 'Meta'
                  ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className={`text-2xl font-black italic mb-1.5 ${platform === 'Meta' ? 'text-blue-600' : 'text-gray-400'}`}>M</span>
              <span className={`text-xs font-semibold ${platform === 'Meta' ? 'text-blue-600' : 'text-gray-500'}`}>Meta Only</span>
              {platform === 'Meta' && <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-500" />}
            </button>

            {/* Google Only */}
            <button
              onClick={() => updatePerf('platform', 'Google')}
              className={`relative flex flex-col items-center justify-center py-4 px-2 rounded-xl border-2 transition-all ${
                platform === 'Google'
                  ? 'border-green-500 bg-green-50/50 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className={`text-2xl font-black italic mb-1.5 ${platform === 'Google' ? 'text-green-600' : 'text-gray-400'}`}>G</span>
              <span className={`text-xs font-semibold ${platform === 'Google' ? 'text-green-600' : 'text-gray-500'}`}>Google Only</span>
              {platform === 'Google' && <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-green-500" />}
            </button>

            {/* Meta + Google */}
            <button
              onClick={() => updatePerf('platform', 'MetaGoogle')}
              className={`relative flex flex-col items-center justify-center py-4 px-2 rounded-xl border-2 transition-all ${
                platform === 'MetaGoogle'
                  ? 'border-[#EA6C2D] bg-orange-50/50 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Zap className={`w-6 h-6 mb-1.5 ${platform === 'MetaGoogle' ? 'text-[#EA6C2D]' : 'text-gray-400'}`} />
              <span className={`text-xs font-semibold text-center leading-tight ${platform === 'MetaGoogle' ? 'text-[#EA6C2D]' : 'text-gray-500'}`}>Meta + Google</span>
              {platform === 'MetaGoogle' && <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EA6C2D]" />}
            </button>
          </div>

          {/* Pricing table */}
          <div className="rounded-xl border border-gray-200 overflow-hidden mb-4">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Platform</th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500">Standalone</th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500">Editable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {/* Meta row */}
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center text-[10px] font-black italic text-blue-600">M</span>
                      <span className="text-sm text-gray-700">Meta Ads (standalone)</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-gray-400">{fmt(data.performanceMarketing.metaFee)}</td>
                  <td className="px-4 py-3">
                    <NumberInput value={data.performanceMarketing.metaFee} onChange={(v) => updatePerf('metaFee', v)} prefix="₹" className="max-w-[130px] ml-auto" />
                  </td>
                </tr>

                {/* Google row */}
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-green-100 flex items-center justify-center text-[10px] font-black italic text-green-600">G</span>
                      <span className="text-sm text-gray-700">Google Ads (standalone)</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-gray-400">{fmt(data.performanceMarketing.googleFee)}</td>
                  <td className="px-4 py-3">
                    <NumberInput value={data.performanceMarketing.googleFee} onChange={(v) => updatePerf('googleFee', v)} prefix="₹" className="max-w-[130px] ml-auto" />
                  </td>
                </tr>

                {/* Bundle row */}
                <tr className="hover:bg-orange-50/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-[#EA6C2D]/10 flex items-center justify-center">
                        <Zap className="w-3 h-3 text-[#EA6C2D]" />
                      </span>
                      <span className="text-sm text-gray-700">Bundle: Meta + Google</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm text-gray-300 line-through">
                      {fmt(data.performanceMarketing.metaFee + data.performanceMarketing.googleFee)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <NumberInput value={data.performanceMarketing.bundleFee} onChange={(v) => updatePerf('bundleFee', v)} prefix="₹" className="max-w-[130px] ml-auto" />
                  </td>
                </tr>
              </tbody>

              {/* Active charge footer */}
              <tfoot className="bg-gray-50 border-t-2 border-gray-200">
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-800 text-sm">
                    Active charge ({platform === 'Meta' ? 'Meta Only' : platform === 'Google' ? 'Google Only' : 'Bundle'})
                  </td>
                  <td />
                  <td className="px-4 py-3 text-right font-black text-[#EA6C2D] text-base">{fmt(calc.perfTotal)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Info note */}
          <div className="flex items-start gap-2 text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
            <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-gray-400" />
            <span>
              End-to-end account management · Pixel &amp; GA4 setup and integration · Marketing planning &amp; strategy · KPI structuring &amp; goal setting · Audience research · Performance reporting &amp; insights.
              {' '}Standalone Meta or Google is {fmt(data.performanceMarketing.metaFee)} each — cumulatively {fmt(data.performanceMarketing.metaFee + data.performanceMarketing.googleFee)}.
              {' '}Choosing both saves {fmt(data.performanceMarketing.metaFee + data.performanceMarketing.googleFee - data.performanceMarketing.bundleFee)} because management overhead is shared.
            </span>
          </div>
        </div>

        {/* Social Media Bundle */}
        <div className="rounded-2xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-bold text-gray-900">Social Media Bundle</h3>
            <BillingBadge owner="GlobalSurat" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Reels */}
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs font-bold text-gray-700 mb-3">Reels</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Count</p>
                  <NumberInput value={data.socialMedia.reels.count} onChange={(v) => updateSM('reels', 'count', v)} suffix="videos" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Price per Reel</p>
                  <NumberInput value={data.socialMedia.reels.pricePerUnit} onChange={(v) => updateSM('reels', 'pricePerUnit', v)} prefix="₹" />
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-gray-200">
                  <p className="text-xs text-gray-500">Subtotal</p>
                  <p className="font-black text-gray-900 text-sm">{fmt(calc.smReels)}</p>
                </div>
              </div>
            </div>

            {/* Carousel Posts */}
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs font-bold text-gray-700 mb-3">Carousel Posts</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Count</p>
                  <NumberInput value={data.socialMedia.carouselPosts.count} onChange={(v) => updateSM('carouselPosts', 'count', v)} suffix="posts" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Price per Post</p>
                  <NumberInput value={data.socialMedia.carouselPosts.pricePerUnit} onChange={(v) => updateSM('carouselPosts', 'pricePerUnit', v)} prefix="₹" />
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-gray-200">
                  <p className="text-xs text-gray-500">Subtotal</p>
                  <p className="font-black text-gray-900 text-sm">{fmt(calc.smCarousel)}</p>
                </div>
              </div>
            </div>

            {/* Stories */}
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs font-bold text-gray-700 mb-3">Stories</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Count</p>
                  <NumberInput value={data.socialMedia.stories.count} onChange={(v) => updateSM('stories', 'count', v)} suffix="stories" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Price per Story</p>
                  <NumberInput value={data.socialMedia.stories.pricePerUnit} onChange={(v) => updateSM('stories', 'pricePerUnit', v)} prefix="₹" />
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-gray-200">
                  <p className="text-xs text-gray-500">Subtotal</p>
                  <p className="font-black text-gray-900 text-sm">{fmt(calc.smStories)}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-3 flex justify-end">
            <span className="text-sm font-black text-gray-900">SM Total: {fmt(calc.smTotal)}</span>
          </div>
        </div>

        {/* Value-Add Services */}
        <div className="rounded-2xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-bold text-gray-900">Value-Add Services</h3>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full font-medium">Included in package</span>
          </div>
          <div className="space-y-2">
            {data.valueAddServices.map((va) => (
              <div key={va.id} className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors ${va.included ? 'border-[#EA6C2D]/20 bg-orange-50/30' : 'border-gray-100 bg-gray-50/50'}`}>
                <input type="checkbox" checked={va.included}
                  onChange={(e) => updateVA(va.id, 'included', e.target.checked)}
                  className="w-4 h-4 accent-[#EA6C2D] flex-shrink-0 cursor-pointer" />
                <div className="flex-1 min-w-0">
                  <input value={va.name} onChange={(e) => updateVA(va.id, 'name', e.target.value)}
                    className="text-sm font-medium text-gray-800 bg-transparent focus:outline-none w-full" />
                  {va.note && <p className="text-xs text-gray-400 truncate">{va.note}</p>}
                </div>
                <div className="flex-shrink-0 w-28">
                  <NumberInput value={va.price} onChange={(v) => updateVA(va.id, 'price', v)} prefix="₹" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Totals */}
        <div className="rounded-2xl border border-[#EA6C2D]/20 bg-orange-50/40 p-4">
          <div className="flex items-center gap-2 mb-4">
            <p className="font-bold text-gray-900">Monthly Totals</p>
            <GSTSelector value={data.gstRate} onChange={(v) => onChange({ ...data, gstRate: v })} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Subtotal (GS)</p>
              <p className="font-bold text-gray-800">{fmt(calc.subtotal)}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">GST ({data.gstRate}%)</p>
              <p className="font-bold text-gray-800">{fmt(calc.gst)}</p>
            </div>
            <div className="bg-[#EA6C2D] rounded-xl p-3 text-center col-span-2 sm:col-span-2">
              <p className="text-xs text-white/80 mb-1">Monthly Payable to Global Surat (incl. GST)</p>
              <p className="font-black text-white text-lg">{fmt(calc.total)}</p>
            </div>
          </div>
        </div>

      </div>
    </SectionCard>
  );
}
