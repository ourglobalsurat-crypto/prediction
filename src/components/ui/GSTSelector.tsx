'use client';
import { useState } from 'react';

const PRESETS = [0, 5, 12, 18, 28];

interface Props {
  value: number;
  onChange: (v: number) => void;
  label?: string;
  compact?: boolean;
}

export default function GSTSelector({ value, onChange, label = 'GST', compact = false }: Props) {
  const [custom, setCustom] = useState('');
  const isCustom = !PRESETS.includes(value);

  if (compact) {
    return (
      <select
        value={isCustom ? 'custom' : value}
        onChange={(e) => {
          if (e.target.value !== 'custom') onChange(Number(e.target.value));
        }}
        className="h-8 px-2 text-xs font-semibold text-gray-600 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-[#EA6C2D]/40 focus:border-[#EA6C2D] cursor-pointer"
      >
        {PRESETS.map((p) => (
          <option key={p} value={p}>{p}%</option>
        ))}
        {isCustom && <option value="custom">{value}%</option>}
      </select>
    );
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {label && <span className="text-xs font-semibold text-gray-600">{label}</span>}
      <div className="flex items-center gap-1 flex-wrap">
        {PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg border transition-all ${
              value === p && !isCustom
                ? 'bg-[#EA6C2D] text-white border-[#EA6C2D]'
                : 'border-gray-200 text-gray-600 hover:border-[#EA6C2D] hover:text-[#EA6C2D]'
            }`}
          >
            {p}%
          </button>
        ))}
        <div className={`flex items-center border rounded-lg overflow-hidden transition-all ${isCustom ? 'border-[#EA6C2D]' : 'border-gray-200'}`}>
          <input
            type="number"
            min={0}
            max={100}
            placeholder="Custom"
            value={isCustom ? value : custom}
            className="w-16 px-2 py-1 text-xs font-bold text-gray-700 focus:outline-none bg-transparent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setCustom(e.target.value);
              if (!isNaN(v) && v >= 0 && v <= 100) onChange(v);
            }}
          />
          <span className="pr-2 text-xs text-gray-400">%</span>
        </div>
      </div>
    </div>
  );
}
