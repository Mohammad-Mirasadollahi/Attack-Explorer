import type { SVGProps } from 'react';

export const INK = { text: '#e2e8f0', dim: '#a3b1c6', red: '#fb7185', amber: '#fbbf24', sky: '#38bdf8', green: '#4ade80', line: '#475569', panel: '#111a2c' } as const;

export function T({ size = 17, children, ...rest }: { size?: number } & Omit<SVGProps<SVGTextElement>, 'ref'>) {
  return (
    <text fill={INK.text} fontSize={size} fontFamily="ui-monospace, monospace" xmlSpace="preserve" {...rest}>
      {children}
    </text>
  );
}

/** Dark panel with a coloured edge. */
export function Panel({ x, y, w, h, stroke = INK.line, fill = INK.panel, className, width = 2 }: { x: number; y: number; w: number; h: number; stroke?: string; fill?: string; className?: string; width?: number }) {
  return <rect className={className} x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} strokeWidth={width} />;
}

/** A key with a round bow and two teeth. */
export function KeyGlyph({ color }: { color: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth={5} strokeLinecap="round">
      <circle cx={12} cy={0} r={11} />
      <path d="M23 0 H66 M52 0 V13 M63 0 V10" />
    </g>
  );
}
