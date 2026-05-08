'use client';
import {
  Wrench, RefreshCw, ArrowRightLeft, MonitorPlay,
  Search, TrendingUp, FileText, DollarSign, List,
} from 'lucide-react';

const NAV = [
  { id: 'one-time',     label: 'One-Time Setup',   Icon: Wrench },
  { id: 'monthly',      label: 'Monthly Services', Icon: RefreshCw },
  { id: 'pass-through', label: 'Pass-Through',     Icon: ArrowRightLeft },
  { id: 'meta-ads',     label: 'Meta Ads',         Icon: MonitorPlay },
  { id: 'google-ads',   label: 'Google Ads',       Icon: Search },
  { id: 'expected',     label: 'Expected Output',  Icon: TrendingUp },
  { id: 'summary',      label: 'Quote Summary',    Icon: FileText },
  { id: 'outflow',      label: 'Total Outflow',    Icon: DollarSign },
  { id: 'line-items',   label: 'Line Items',       Icon: List },
];

export default function NavSidebar({ activeSection }: { activeSection?: string }) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className="p-3 space-y-0.5">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">Sections</p>
      {NAV.map(({ id, label, Icon }) => {
        const active = activeSection === id;
        return (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-xl transition-all text-left ${
              active
                ? 'bg-[#EA6C2D]/10 text-[#EA6C2D] font-semibold'
                : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700 font-medium'
            }`}
          >
            <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-[#EA6C2D]' : 'text-gray-400'}`} />
            <span className="truncate">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
