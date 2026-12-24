import type { ReactNode, SVGProps } from 'react';

export const INK = { text: '#e2e8f0', dim: '#94a3b8', red: '#fb7185', orange: '#fb923c', sky: '#38bdf8', green: '#4ade80', line: '#475569', panel: '#111a2c' } as const;

export function T({ size = 17, children, ...rest }: { size?: number } & Omit<SVGProps<SVGTextElement>, 'ref'>) {
  return (
    <text fill={INK.text} fontSize={size} fontFamily="ui-monospace, monospace" xmlSpace="preserve" {...rest}>
      {children}
    </text>
  );
}

export function Panel({ at: [x, y, w, h], colour = INK.line, name, children }: { at: [number, number, number, number]; colour?: string; name?: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={name} width={w} height={h} rx={12} fill={INK.panel} stroke={colour} strokeWidth={2.4} />
      {children}
    </g>
  );
}
