import type { ReactNode, SVGProps } from 'react';

export const INK = { text: '#e2e8f0', dim: '#a3b1c6', red: '#fb7185', amber: '#fbbf24', sky: '#38bdf8', green: '#4ade80', violet: '#c4b5fd', line: '#475569', panel: '#111a2c' } as const;

export function T({ size = 17, children, ...rest }: { size?: number } & Omit<SVGProps<SVGTextElement>, 'ref'>) {
  return (
    <text fill={INK.text} fontSize={size} fontFamily="ui-monospace, monospace" xmlSpace="preserve" {...rest}>
      {children}
    </text>
  );
}

/** Titled box. */
export function Panel({ x, y, w, h, title, sub, stroke = INK.line, children, className }: { x: number; y: number; w: number; h: number; title: string; sub?: string; stroke?: string; children?: ReactNode; className?: string }) {
  return (
    <g className={className}>
      <rect className="edge" x={x} y={y} width={w} height={h} rx={10} fill={INK.panel} stroke={stroke} strokeWidth={2.4} />
      <T x={x + 16} y={y + 30} fontWeight={700}>{title}</T>
      {sub ? <T x={x + 16} y={y + 55} size={16} fill={INK.dim}>{sub}</T> : null}
      {children}
    </g>
  );
}
