'use client';
import type { BillingOwner } from '../../types/dashboard';

const CONFIG: Record<BillingOwner, { label: string; className: string }> = {
  GlobalSurat: { label: 'Paid to Global Surat', className: 'bg-orange-100 text-orange-700 border-orange-200' },
  GoKwik:      { label: 'Paid directly to GoKwik', className: 'bg-violet-100 text-violet-700 border-violet-200' },
  Meta:        { label: 'Paid directly to Meta', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  Google:      { label: 'Paid directly to Google', className: 'bg-green-100 text-green-700 border-green-200' },
};

export default function BillingBadge({ owner, size = 'sm' }: { owner: BillingOwner; size?: 'xs' | 'sm' }) {
  const { label, className } = CONFIG[owner];
  return (
    <span className={`inline-flex items-center border rounded-full font-semibold ${size === 'xs' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1'} ${className}`}>
      {label}
    </span>
  );
}
