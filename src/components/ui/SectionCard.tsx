'use client';
import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Props {
  id?: string;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  badge?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
  accent?: string;
}

export default function SectionCard({
  id, title, subtitle, icon, badge, children, defaultOpen = true, collapsible = true, accent,
}: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section id={id} className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden scroll-mt-20">
      <button
        onClick={() => collapsible && setOpen((v) => !v)}
        className={`w-full flex items-center justify-between p-5 text-left transition-colors ${collapsible ? 'hover:bg-gray-50 cursor-pointer' : 'cursor-default'}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          {icon && (
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: accent ? `${accent}20` : '#f3f4f6', color: accent || '#6b7280' }}>
              {icon}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-bold text-gray-900">{title}</h2>
              {badge}
            </div>
            {subtitle && <p className="text-sm text-gray-500 mt-0.5 truncate">{subtitle}</p>}
          </div>
        </div>
        {collapsible && (
          <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 ml-3 transition-transform ${open ? 'rotate-180' : ''}`} />
        )}
      </button>
      {open && <div className="border-t border-gray-100 p-5">{children}</div>}
    </section>
  );
}
