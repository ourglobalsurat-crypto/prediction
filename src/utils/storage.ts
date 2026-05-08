import type { Client } from '../types/dashboard';

const KEY = 'gs-growth-dashboard-v1';
const LAST_KEY = 'gs-last-client-id';

export function loadClients(): Client[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Client[];
  } catch {
    return [];
  }
}

export function saveClients(clients: Client[]): void {
  localStorage.setItem(KEY, JSON.stringify(clients));
}

export function getLastClientId(): string | null {
  return localStorage.getItem(LAST_KEY);
}

export function setLastClientId(id: string): void {
  localStorage.setItem(LAST_KEY, id);
}

export function clearLastClientId(): void {
  localStorage.removeItem(LAST_KEY);
}

export function exportBackup(clients: Client[]): void {
  const json = JSON.stringify({ version: '1.0', exportedAt: new Date().toISOString(), clients }, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `global-surat-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function importBackup(json: string): Client[] {
  const parsed = JSON.parse(json);
  if (!Array.isArray(parsed.clients)) throw new Error('Invalid backup format');
  return parsed.clients as Client[];
}
