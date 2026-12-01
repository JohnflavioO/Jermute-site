/** Ilustração em linhas (arcos concêntricos) do conceito visual. Decorativa. */
export function ArchLines({ className }: { className?: string }) {
  const arches = Array.from({ length: 9 }, (_, i) => i);
  const width = 260;
  const base = 180;
  const cx = width / 2;
  return (
    <svg
      viewBox={`0 0 ${width} ${base + 20}`}
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      {arches.map((i) => {
        const r = 120 - i * 12;
        const top = 10 + i * 14;
        return (
          <path
            key={i}
            d={`M ${cx - r} ${base} V ${top + r} A ${r} ${r} 0 0 1 ${cx + r} ${top + r} V ${base}`}
            stroke="currentColor"
            strokeOpacity={i % 2 ? 0.55 : 0.9}
            strokeWidth={1}
          />
        );
      })}
      <line x1="0" y1={base - 52} x2={width} y2={base - 52} stroke="currentColor" strokeOpacity={0.5} />
      <line x1={cx} y1="0" x2={cx} y2={base + 20} stroke="currentColor" strokeOpacity={0.6} />
      {Array.from({ length: 27 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={4 + i * 9.6}
          y1={base - 52}
          x2={4 + i * 9.6}
          y2={base + 10}
          stroke="currentColor"
          strokeOpacity={0.35}
        />
      ))}
    </svg>
  );
}
