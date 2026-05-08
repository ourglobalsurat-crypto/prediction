'use client';
import { Download, Upload, Menu, CheckCircle, Loader2, Zap } from 'lucide-react';
import { useRef } from 'react';
import type { Client } from '../types/dashboard';

type SaveStatus = 'saved' | 'saving' | 'idle';

interface Props {
  clients: Client[];
  selectedClientId: string | null;
  onSelectClient: (id: string) => void;
  saveStatus: SaveStatus;
  onExport: () => void;
  onImport: (json: string) => void;
  onToggleSidebar: () => void;
}

export default function Header({ clients, selectedClientId, onSelectClient, saveStatus, onExport, onImport, onToggleSidebar }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => onImport(ev.target?.result as string);
    reader.readAsText(f);
    e.target.value = '';
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-4 h-16 gap-3">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button onClick={onToggleSidebar} className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors">
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#EA6C2D] rounded-xl flex items-center justify-center shadow-sm">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block leading-none">
              <span className="text-lg font-black text-gray-900">Global Surat</span>
              <span className="block text-[11px] text-gray-400 font-medium mt-0.5">Growth Engine</span>
            </div>
          </div>
        </div>

        {/* Center: client selector */}
        <div className="flex-1 max-w-xs">
          <select
            value={selectedClientId ?? ''}
            onChange={(e) => e.target.value && onSelectClient(e.target.value)}
            className="w-full px-3 py-2 text-sm font-semibold border border-gray-200 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#EA6C2D]/20 focus:border-[#EA6C2D] cursor-pointer"
          >
            <option value="" disabled>— Select Client —</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Save status */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium">
            {saveStatus === 'saving' && <><Loader2 className="w-3.5 h-3.5 text-gray-400 animate-spin" /><span className="text-gray-400">Saving…</span></>}
            {saveStatus === 'saved' && <><CheckCircle className="w-3.5 h-3.5 text-green-500" /><span className="text-green-600">Saved locally</span></>}
          </div>

          <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleFile} />
          <button onClick={() => fileRef.current?.click()} className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Import</span>
          </button>
          <button onClick={onExport} className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold bg-[#EA6C2D] text-white rounded-xl hover:bg-[#d55a1a] transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>
    </header>
  );
}
