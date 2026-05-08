'use client';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { BarChart2 } from 'lucide-react';
import Header from '../components/Header';
import ClientManager from '../components/ClientManager';
import NavSidebar from '../components/NavSidebar';
import StickyKPIBar from '../components/StickyKPIBar';
import OneTimeSetup from '../components/sections/OneTimeSetup';
import MonthlyRecurring from '../components/sections/MonthlyRecurring';
import DirectPassThrough from '../components/sections/DirectPassThrough';
import AdSpendProjector from '../components/sections/AdSpendProjector';
import ExpectedOutput from '../components/sections/ExpectedOutput';
import FinalQuoteSummary from '../components/sections/FinalQuoteSummary';
import TotalOutflow from '../components/sections/TotalOutflow';
import DetailedLineItems from '../components/sections/DetailedLineItems';
import {
  loadClients, saveClients, getLastClientId, setLastClientId,
  exportBackup, importBackup,
} from '../utils/storage';
import {
  calcOneTime, calcMonthly, calcGoKwikSub, calcAdSpend, calcSummary,
} from '../utils/calculations';
import { generateId } from '../utils/formatters';
import { DEFAULT_DASHBOARD_DATA } from '../types/dashboard';
import type { Client, DashboardData } from '../types/dashboard';

type SaveStatus = 'idle' | 'saving' | 'saved';

export default function Page() {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const loaded = loadClients();
    setClients(loaded);
    const lastId = getLastClientId();
    if (lastId && loaded.find(c => c.id === lastId)) {
      setSelectedId(lastId);
    } else if (loaded.length > 0) {
      setSelectedId(loaded[0].id);
    }
    setHydrated(true);
  }, []);

  // Debounced auto-save
  useEffect(() => {
    if (!hydrated) return;
    setSaveStatus('saving');
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveClients(clients);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 600);
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [clients, hydrated]);

  // Track last selected client
  useEffect(() => {
    if (selectedId) setLastClientId(selectedId);
  }, [selectedId]);

  // Intersection observer for active nav section
  useEffect(() => {
    const sections = ['packages', 'one-time', 'monthly', 'pass-through', 'meta-ads', 'google-ads', 'expected', 'summary', 'outflow', 'line-items'];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-20% 0px -60% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, [selectedId]);

  const selectedClient = clients.find(c => c.id === selectedId) ?? null;

  function updateData(updater: (d: DashboardData) => DashboardData) {
    if (!selectedId) return;
    setClients(prev => prev.map(c => c.id === selectedId
      ? { ...c, data: updater(c.data), updatedAt: new Date().toISOString() }
      : c
    ));
  }

  // Client CRUD
  const handleAddClient = useCallback((name: string) => {
    const newClient: Client = {
      id: generateId(),
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_DATA)),
    };
    setClients(prev => [...prev, newClient]);
    setSelectedId(newClient.id);
  }, []);

  const handleEditClient = useCallback((id: string, name: string) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, name, updatedAt: new Date().toISOString() } : c));
  }, []);

  const handleDeleteClient = useCallback((id: string) => {
    setClients(prev => {
      const next = prev.filter(c => c.id !== id);
      if (selectedId === id) setSelectedId(next.length > 0 ? next[0].id : null);
      return next;
    });
  }, [selectedId]);

  // Export / Import
  const handleExport = useCallback(() => exportBackup(clients), [clients]);

  const handleImport = useCallback((json: string) => {
    try {
      const imported = importBackup(json);
      setClients(prev => {
        const existingIds = new Set(prev.map(c => c.id));
        const newOnes = imported.filter(c => !existingIds.has(c.id));
        const merged = [...prev, ...newOnes];
        return merged;
      });
      alert(`Imported ${imported.length} client(s) successfully.`);
    } catch {
      alert('Import failed: invalid backup file.');
    }
  }, []);

  // Calculations (memoized)
  const data = selectedClient?.data;

  const calcOT = useMemo(() => data ? calcOneTime(data.oneTimeSetup) : null, [data?.oneTimeSetup]);
  const calcMO = useMemo(() => data ? calcMonthly(data.monthlyRecurring) : null, [data?.monthlyRecurring]);
  const calcGK = useMemo(() => data ? calcGoKwikSub(data.directPassThrough) : null, [data?.directPassThrough]);
  const calcMeta = useMemo(() => data ? calcAdSpend(data.metaAds) : null, [data?.metaAds]);
  const calcGoogle = useMemo(() => data ? calcAdSpend(data.googleAds) : null, [data?.googleAds]);

  const calcSum = useMemo(() => {
    if (!calcOT || !calcMO || !calcGK || !calcMeta || !calcGoogle) return null;
    return calcSummary(calcOT, calcMO, calcGK, calcMeta, calcGoogle);
  }, [calcOT, calcMO, calcGK, calcMeta, calcGoogle]);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-[#EA6C2D] rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white text-2xl font-black">G</span>
          </div>
          <p className="text-gray-500 text-sm">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        clients={clients}
        selectedClientId={selectedId}
        onSelectClient={setSelectedId}
        saveStatus={saveStatus}
        onExport={handleExport}
        onImport={handleImport}
        onToggleSidebar={() => setSidebarOpen(p => !p)}
      />

      <div className="flex h-[calc(100vh-64px)]">

        {/* Left sidebar */}
        <aside className={`
          fixed lg:relative inset-y-0 left-0 z-30 lg:z-auto
          w-72 bg-white border-r border-gray-200
          flex flex-col overflow-hidden
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          top-16 lg:top-auto
        `}>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            <ClientManager
              clients={clients}
              selectedId={selectedId}
              onSelect={(id) => { setSelectedId(id); setSidebarOpen(false); }}
              onAdd={handleAddClient}
              onEdit={handleEditClient}
              onDelete={handleDeleteClient}
            />
          </div>
          <div className="border-t border-gray-100">
            <NavSidebar activeSection={activeSection} />
          </div>
        </aside>

        {/* Sidebar overlay (mobile) */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/20 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          {!selectedClient ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <div className="w-20 h-20 bg-[#EA6C2D]/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <BarChart2 className="w-9 h-9 text-[#EA6C2D]" />
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">No Client Selected</h2>
              <p className="text-gray-500 text-sm max-w-sm">
                Select an existing client from the sidebar, or click the <strong>+</strong> button to add a new one.
              </p>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
              {/* Hero banner */}
              <div className="rounded-2xl bg-gradient-to-r from-[#EA6C2D] via-[#f07d3f] to-[#e8571a] px-6 py-5 shadow-lg">
                <h1 className="text-xl sm:text-2xl font-black text-white mb-1.5">
                  Build Your {selectedClient.name} Growth Engine
                </h1>
                <p className="text-sm text-white/75 leading-relaxed max-w-2xl">
                  Every line is editable. Tick what you need, change what you don&apos;t, and watch the full investment &amp; expected return update live.
                </p>
              </div>

              {calcOT && (
                <OneTimeSetup
                  data={selectedClient.data.oneTimeSetup}
                  calc={calcOT}
                  onChange={(oneTimeSetup) => updateData(d => ({ ...d, oneTimeSetup }))}
                />
              )}

              {calcMO && (
                <MonthlyRecurring
                  data={selectedClient.data.monthlyRecurring}
                  calc={calcMO}
                  onChange={(monthlyRecurring) => updateData(d => ({ ...d, monthlyRecurring }))}
                />
              )}

              {calcGK && (
                <DirectPassThrough
                  data={selectedClient.data.directPassThrough}
                  calc={calcGK}
                  onChange={(directPassThrough) => updateData(d => ({ ...d, directPassThrough }))}
                />
              )}

              {calcMeta && (
                <AdSpendProjector
                  data={selectedClient.data.metaAds}
                  calc={calcMeta}
                  platform="Meta"
                  onChange={(metaAds) => updateData(d => ({ ...d, metaAds }))}
                />
              )}

              {calcGoogle && (
                <AdSpendProjector
                  data={selectedClient.data.googleAds}
                  calc={calcGoogle}
                  platform="Google"
                  onChange={(googleAds) => updateData(d => ({ ...d, googleAds }))}
                />
              )}

              {calcMeta && calcGoogle && calcSum && (
                <ExpectedOutput
                  meta={calcMeta}
                  google={calcGoogle}
                  summary={calcSum}
                />
              )}

              {calcOT && calcMO && calcGK && calcSum && (
                <FinalQuoteSummary
                  summary={calcSum}
                  oneTime={calcOT}
                  monthly={calcMO}
                  goKwik={calcGK}
                />
              )}

              {calcOT && calcMO && calcGK && calcMeta && calcGoogle && calcSum && (
                <TotalOutflow
                  summary={calcSum}
                  oneTime={calcOT}
                  monthly={calcMO}
                  goKwik={calcGK}
                  meta={calcMeta}
                  google={calcGoogle}
                />
              )}

              {calcOT && calcMO && calcGK && calcMeta && calcGoogle && calcSum && (
                <DetailedLineItems
                  data={selectedClient.data}
                  oneTime={calcOT}
                  monthly={calcMO}
                  goKwik={calcGK}
                  meta={calcMeta}
                  google={calcGoogle}
                  summary={calcSum}
                />
              )}
            </div>
          )}
        </main>

        {/* Right KPI panel — desktop only */}
        <aside className="hidden xl:flex flex-col w-72 bg-white border-l border-gray-200 overflow-y-auto scrollbar-thin">
          <StickyKPIBar calc={calcSum} />
        </aside>

      </div>
    </div>
  );
}
