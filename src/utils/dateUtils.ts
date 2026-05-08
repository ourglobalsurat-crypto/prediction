export function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate();
}

export function getMonthName(month: number): string {
  return new Date(2000, month - 1, 1).toLocaleString('en-IN', { month: 'long' });
}

export function getMonthOptions(): { value: number; label: string }[] {
  return Array.from({ length: 12 }, (_, i) => ({
    value: i + 1,
    label: getMonthName(i + 1),
  }));
}

export function getYearOptions(count = 3): number[] {
  const current = new Date().getFullYear();
  return Array.from({ length: count }, (_, i) => current + i - 1);
}

export function ensureDailySpend(daily: number[], month: number, year: number): number[] {
  const days = getDaysInMonth(month, year);
  const arr = [...daily];
  while (arr.length < days) arr.push(0);
  return arr.slice(0, days);
}
