import type { SVGProps } from 'react';

export const INK = { text: '#e2e8f0', dim: '#94a3b8', red: '#fb7185', amber: '#fbbf24', sky: '#38bdf8', green: '#4ade80', line: '#475569', panel: '#111a2c' } as const;

export function T({ size = 17, children, ...rest }: { size?: number } & Omit<SVGProps<SVGTextElement>, 'ref'>) {
  return (
    <text fill={INK.text} fontSize={size} fontFamily="ui-monospace, monospace" xmlSpace="preserve" {...rest}>
      {children}
    </text>
  );
}

export const CELL = 28;

/** A text as a strip of single characters, so that a comparison or a removal can be shown per character. */
export function Strip({ text, name, stroke = INK.line, fill = '#1e293b' }: { text: string; name: string; stroke?: string; fill?: string }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <g key={i} className={`${name} ${name}-${i}`}>
          <rect x={i * CELL + 1} y={0} width={CELL - 2} height={36} rx={4} fill={fill} stroke={stroke} strokeWidth={1.6} className={`${name}-box`} />
          <T x={i * CELL + CELL / 2} y={25} size={19} textAnchor="middle" fontWeight={700}>
            {ch}
          </T>
        </g>
      ))}
    </>
  );
}
