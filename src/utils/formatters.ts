export function fmt(n: number): string {
  if (isNaN(n) || !isFinite(n)) return '₹0';
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

export function fmtDec(n: number, decimals = 2): string {
  if (isNaN(n) || !isFinite(n)) return '₹0.00';
  return '₹' + n.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtShort(n: number): string {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${Math.round(n)}`;
}

export function fmtNum(n: number, decimals = 1): string {
  if (isNaN(n) || !isFinite(n)) return '0';
  return n.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtX(n: number): string {
  if (isNaN(n) || !isFinite(n)) return '0.00x';
  return `${n.toFixed(2)}x`;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
