import type { CSSProperties } from 'react';

export function DemandDots({ value }: { value: number }) {
  const color = value >= 7 ? 'var(--good)' : 'var(--warn)';
  return (
    <div className="demand">
      <span>Demand</span>
      <span className="dots" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="dot" style={{ '--c': color, '--fill': Math.min(1, Math.max(0, value / 2 - i)) } as CSSProperties} />
        ))}
      </span>
      <span>{value}/10</span>
    </div>
  );
}
