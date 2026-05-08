'use client';
import { useState, useEffect } from 'react';

interface Props {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  placeholder?: string;
  step?: number;
}

export default function NumberInput({ value, onChange, min = 0, max, prefix, suffix, className = '', placeholder = '0', step = 1 }: Props) {
  const [local, setLocal] = useState(value === 0 ? '' : String(value));

  useEffect(() => {
    setLocal(value === 0 ? '' : String(value));
  }, [value]);

  const commit = () => {
    const n = parseFloat(local);
    const safe = isNaN(n) ? 0 : Math.max(min, max !== undefined ? Math.min(max, n) : n);
    onChange(safe);
    setLocal(safe === 0 ? '' : String(safe));
  };

  return (
    <div className={`flex items-center border border-gray-200 rounded-xl bg-white focus-within:border-[#EA6C2D] focus-within:ring-2 focus-within:ring-[#EA6C2D]/20 transition-all ${className}`}>
      {prefix && <span className="px-3 text-sm text-gray-400 border-r border-gray-200 bg-gray-50 rounded-l-xl py-2 select-none">{prefix}</span>}
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={local}
        placeholder={placeholder}
        className="flex-1 px-3 py-2 text-sm font-medium text-gray-800 bg-transparent focus:outline-none min-w-0"
        onChange={(e) => setLocal(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && commit()}
      />
      {suffix && <span className="px-3 text-sm text-gray-400 border-l border-gray-200 bg-gray-50 rounded-r-xl py-2 select-none">{suffix}</span>}
    </div>
  );
}
