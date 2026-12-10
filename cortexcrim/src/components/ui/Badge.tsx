interface BadgeProps {
  value: number; // porcentaje con signo (ej: +12.5 o -3.2)
  size?: 'sm' | 'md';
}

export function Badge({ value, size = 'sm' }: BadgeProps) {
  const isPositive = value > 0;
  const isNeutral = value === 0;

  // En criminalística: alza = malo (coral), descenso = bueno (menta)
  const colorClass = isNeutral
    ? 'text-lavender-muted bg-indigo-slate'
    : isPositive
    ? 'text-semantic-alert bg-semantic-alert/10'
    : 'text-semantic-positive bg-semantic-positive/10';

  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  const formatted = Math.abs(value).toFixed(1);
  const arrow = isNeutral ? '—' : isPositive ? '▲' : '▼';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md font-mono tabular-nums font-medium ${sizeClass} ${colorClass}`}
    >
      <span>{arrow}</span>
      <span>{formatted}%</span>
    </span>
  );
}