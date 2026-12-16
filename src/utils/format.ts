const UNITS = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']] as const;

export function formatValue(n: number): string {
  for (const [size, suffix] of UNITS) if (n >= size) return `${+(n / size).toFixed(2)}${suffix}`;
  return String(n);
}

export function timeAgo(days: number): string {
  return days === 0 ? 'Updated today' : `Updated ${days} day${days === 1 ? '' : 's'} ago`;
}
