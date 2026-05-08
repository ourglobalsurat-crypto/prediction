'use client';
import { useState } from 'react';
import { Plus, Edit2, Trash2, Check, X, Users, Calendar } from 'lucide-react';
import type { Client } from '../types/dashboard';

interface Props {
  clients: Client[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAdd: (name: string) => void;
  onEdit: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export default function ClientManager({ clients, selectedId, onSelect, onAdd, onEdit, onDelete }: Props) {
  const [adding, setAdding] = useState(false);
  const [addVal, setAddVal] = useState('');
  const [addErr, setAddErr] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editVal, setEditVal] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  function validate(name: string, excludeId?: string) {
    if (!name.trim()) return 'Name cannot be empty';
    if (clients.some((c) => c.name.toLowerCase() === name.trim().toLowerCase() && c.id !== excludeId))
      return 'Client already exists';
    return '';
  }

  function submitAdd() {
    const err = validate(addVal);
    if (err) { setAddErr(err); return; }
    onAdd(addVal.trim());
    setAddVal(''); setAdding(false); setAddErr('');
  }

  function submitEdit(id: string) {
    const err = validate(editVal, id);
    if (err) { setAddErr(err); return; }
    onEdit(id, editVal.trim());
    setEditId(null); setEditVal(''); setAddErr('');
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#EA6C2D]" />
            <span className="text-sm font-bold text-gray-900">Clients</span>
            <span className="text-[11px] bg-[#EA6C2D]/10 text-[#EA6C2D] px-1.5 py-0.5 rounded-full font-bold">{clients.length}</span>
          </div>
          <button onClick={() => { setAdding(true); setAddVal(''); setAddErr(''); }}
            className="w-7 h-7 bg-[#EA6C2D] text-white rounded-lg flex items-center justify-center hover:bg-[#d55a1a] transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {adding && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-3">
            <p className="text-xs font-semibold text-[#EA6C2D] mb-2">New Client</p>
            <input autoFocus value={addVal}
              onChange={(e) => { setAddVal(e.target.value); setAddErr(''); }}
              onKeyDown={(e) => { if (e.key === 'Enter') submitAdd(); if (e.key === 'Escape') setAdding(false); }}
              placeholder="Client name…"
              className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA6C2D]/20 focus:border-[#EA6C2D] mb-2"
            />
            {addErr && <p className="text-xs text-red-500 mb-2">{addErr}</p>}
            <div className="flex gap-2">
              <button onClick={submitAdd} className="flex-1 py-1.5 text-xs font-bold bg-[#EA6C2D] text-white rounded-lg hover:bg-[#d55a1a]">Add</button>
              <button onClick={() => setAdding(false)} className="px-3 py-1.5 text-xs text-gray-500 bg-white border border-gray-200 rounded-lg">Cancel</button>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {clients.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            <Users className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No clients yet</p>
            <p className="text-xs mt-1">Click <strong>+</strong> to add one</p>
          </div>
        )}
        {clients.map((client) => {
          const isSelected = client.id === selectedId;
          const isEditing = editId === client.id;

          if (isEditing) return (
            <div key={client.id} className="p-2.5 rounded-xl bg-orange-50 border border-orange-200">
              <input autoFocus value={editVal}
                onChange={(e) => { setEditVal(e.target.value); setAddErr(''); }}
                onKeyDown={(e) => { if (e.key === 'Enter') submitEdit(client.id); if (e.key === 'Escape') setEditId(null); }}
                className="w-full px-2.5 py-1.5 text-sm border border-[#EA6C2D] rounded-lg focus:outline-none mb-1.5"
              />
              {addErr && <p className="text-xs text-red-500 mb-1">{addErr}</p>}
              <div className="flex gap-1.5">
                <button onClick={() => submitEdit(client.id)} className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold bg-[#EA6C2D] text-white rounded-lg"><Check className="w-3 h-3" />Save</button>
                <button onClick={() => setEditId(null)} className="flex items-center gap-1 px-2.5 py-1 text-xs text-gray-500 bg-white border border-gray-200 rounded-lg"><X className="w-3 h-3" />Cancel</button>
              </div>
            </div>
          );

          if (deleteConfirm === client.id) return (
            <div key={client.id} className="p-3 rounded-xl bg-red-50 border border-red-200">
              <p className="text-xs text-red-700 font-medium mb-2">Delete "{client.name}"?</p>
              <div className="flex gap-1.5">
                <button onClick={() => { onDelete(client.id); setDeleteConfirm(null); }} className="flex-1 py-1 text-xs font-bold bg-red-500 text-white rounded-lg">Delete</button>
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-1 text-xs text-gray-500 bg-white border border-gray-200 rounded-lg">Cancel</button>
              </div>
            </div>
          );

          return (
            <div key={client.id}
              className={`group relative flex items-center gap-2.5 p-2.5 rounded-xl cursor-pointer transition-all ${isSelected ? 'bg-[#EA6C2D] shadow-md' : 'hover:bg-gray-50'}`}
              onClick={() => onSelect(client.id)}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black flex-shrink-0 ${isSelected ? 'bg-white/25 text-white' : 'bg-[#EA6C2D]/10 text-[#EA6C2D]'}`}>
                {client.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${isSelected ? 'text-white' : 'text-gray-800'}`}>{client.name}</p>
                <p className={`text-[11px] flex items-center gap-1 mt-0.5 ${isSelected ? 'text-white/70' : 'text-gray-400'}`}>
                  <Calendar className="w-3 h-3" />
                  {new Date(client.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
              </div>
              <div className={`flex gap-0.5 flex-shrink-0 transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                <button onClick={(e) => { e.stopPropagation(); setEditId(client.id); setEditVal(client.name); setAddErr(''); }}
                  className={`p-1.5 rounded-lg transition-colors ${isSelected ? 'hover:bg-white/20 text-white/80' : 'hover:bg-gray-200 text-gray-500'}`}>
                  <Edit2 className="w-3 h-3" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm(client.id); }}
                  className={`p-1.5 rounded-lg transition-colors ${isSelected ? 'hover:bg-white/20 text-white/80' : 'hover:bg-red-50 text-gray-500 hover:text-red-500'}`}>
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
