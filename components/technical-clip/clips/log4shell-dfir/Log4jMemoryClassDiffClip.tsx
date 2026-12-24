'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, T } from './parts';

/** Two lookup tables side by side. One ruler goes down both of them, and one row differs. */

const ROWS = [
  ['date', 'DateLookup'],
  ['env', 'EnvironmentLookup'],
  ['lower', 'LowerLookup'],
  ['upper', 'UpperLookup'],
  ['jndi', 'JndiLookup'],
] as const;
const ROW = 38;
const TOP = 134;
const BYTES = ['6A 00', '6E 00', '64 00', '69 00'];

const BEATS = [
  {
    id: 0,
    tag: '01',
    title: 'Both processes hold the same table',
    story: 'Two lists lie side by side, one from the old process and one from the new. A ruler compares line after line.',
    technical: 'strLookupMap of the class Interpolator in PID 4418 (2.14.1) and PID 6230 (2.17.1).',
  },
  {
    id: 1,
    tag: '02',
    title: 'One row exists only in the old process',
    story: 'In the last line the old list has an entry. In the new list this line is empty.',
    technical: '2.17.1 adds the key jndi only if JndiManager.isJndiLookupEnabled() returns true. The default is false.',
  },
  {
    id: 2,
    tag: '03',
    title: 'The key can be read in the memory dump',
    story: 'In raw memory the word looks like a row of numbers. Two numbers stand for one letter.',
    technical: 'Java 8 stores text as UTF-16: 6A 00 6E 00 64 00 69 00 is the word jndi.',
  },
  {
    id: 3,
    tag: '04',
    title: 'The old process also remembers the foreign address',
    story: 'The old process still knows the address where the foreign part came from. The new one never learned it.',
    technical: 'Heap of PID 4418: http://198.51.100.42:8888/. This text is missing in PID 6230.',
  },
];

const CAMERAS = [
  { id: 'BOTH TABLES', transform: 'scale(1)' },
  { id: 'LAST ROW', transform: 'scale(1.35) translate(0%, 4%)' },
  { id: 'BYTES', transform: 'scale(1.4) translate(13%, -15%)' },
];

function Table({ x, name, title, version, colour, empty }: { x: number; name: string; title: string; version: string; colour: string; empty?: boolean }) {
  return (
    <g>
      <rect x={x} y={40} width={500} height={300} rx={16} fill={INK.panel} stroke={colour} strokeWidth={2.4} />
      <T x={x + 22} y={72} fill={colour} fontWeight={700}>{title}</T>
      <T x={x + 478} y={72} textAnchor="end" fill={INK.dim}>{version}</T>
      <T x={x + 22} y={106} fill={INK.dim}>strLookupMap</T>
      {ROWS.map(([key, helper], i) => {
        const gone = empty && key === 'jndi';
        const y = TOP + i * ROW;
        return (
          <g key={key}>
            <rect x={x + 16} y={y} width={468} height={ROW - 6} rx={6} fill={gone ? 'none' : '#1e293b'} stroke={INK.line} strokeWidth={1.6} strokeDasharray={gone ? '6 6' : undefined} className={`${name}-${key}`} />
            {gone ? null : <T x={x + 30} y={y + 22} fontWeight={700}>{key}</T>}
            {gone ? null : <T x={x + 180} y={y + 22} fill={INK.dim}>{helper}</T>}
          </g>
        );
      })}
    </g>
  );
}

export function Log4jMemoryClassDiffClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.ruler'), { y: 0, autoAlpha: 1 });
    gsap.set(q('.same, .missing, .bytes, .origin, .none'), { autoAlpha: 0 });
    gsap.set(q('.old-jndi, .new-jndi'), { attr: { stroke: INK.line } });
    gsap.set(q('.byte, .letter'), { autoAlpha: 0 });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    for (let i = 0; i < 4; i++) {
      if (i) tl.to(q('.ruler'), { y: i * ROW, duration: 0.6 });
      else tl.to({}, { duration: 0.8 });
      tl.to(q(`.same-${i}`), { autoAlpha: 1, duration: 0.35 });
    }
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.ruler'), { y: 4 * ROW, duration: 0.8 }, 'beat1');
    tl.to(q('.old-jndi'), { attr: { stroke: INK.red }, duration: 0.5 }, 'beat1+=0.9');
    tl.to(q('.new-jndi'), { attr: { stroke: INK.green }, duration: 0.5 }, 'beat1+=1.3');
    tl.to(q('.missing'), { autoAlpha: 1, duration: 0.6 }, 'beat1+=1.5');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.set(q('.bytes'), { autoAlpha: 1 }, 'beat2');
    BYTES.forEach((_, i) => {
      tl.to(q(`.byte-${i}`), { autoAlpha: 1, duration: 0.45 }, `beat2+=${0.3 + i * 0.9}`);
      tl.to(q(`.letter-${i}`), { autoAlpha: 1, duration: 0.35 }, `beat2+=${0.75 + i * 0.9}`);
    });
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.origin'), { autoAlpha: 1, duration: clipPace.teach }, 'beat3');
    tl.to(q('.none'), { autoAlpha: 1, duration: 0.8 }, 'beat3+=2.2');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-log4j-memory" stageLabel="MEMORY" mitreId="T1190" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="The lookup table of the old process has the row jndi, the table of the new process does not">
        <FilmBackdrop prefix="l4mem" />
        <Table x={40} name="old" title="java PID 4418" version="log4j-core 2.14.1" colour={INK.red} />
        <Table x={660} name="new" title="java PID 6230" version="log4j-core 2.17.1" colour={INK.green} empty />
        {[0, 1, 2, 3].map((i) => (
          <T key={i} className={`same same-${i}`} x={600} y={TOP + i * ROW + 23} textAnchor="middle" size={24} fill={INK.green} fontWeight={700}>=</T>
        ))}
        <T className="missing" x={600} y={TOP + 4 * ROW + 23} textAnchor="middle" size={24} fill={INK.red} fontWeight={700}>≠</T>
        <T className="missing" x={910} y={TOP + 4 * ROW + 22} textAnchor="middle" fill={INK.green}>no entry</T>
        <rect className="ruler" x={48} y={TOP - 4} width={1104} height={ROW + 2} rx={8} fill={INK.amber} fillOpacity={0.12} stroke={INK.amber} strokeWidth={2.4} />

        <g className="bytes">
          <rect x={40} y={366} width={500} height={124} rx={14} fill="#1b1230" stroke="#a78bfa" strokeWidth={2} />
          <T x={62} y={396} fill={INK.dim}>key in the heap, 0xC1A3F5D8</T>
          {BYTES.map((b, i) => (
            <g key={b}>
              <T className={`byte byte-${i}`} x={104 + i * 118} y={434} textAnchor="middle" size={20}>{b}</T>
              <T className={`letter letter-${i}`} x={104 + i * 118} y={474} textAnchor="middle" size={26} fill={INK.red} fontWeight={700}>{'jndi'[i]}</T>
            </g>
          ))}
        </g>
        <g className="origin">
          <rect x={40} y={512} width={500} height={92} rx={14} fill="#2b0d16" stroke={INK.red} strokeWidth={2.4} />
          <T x={62} y={544} fill={INK.dim}>text in the heap, 0xC2F07B40</T>
          <T x={62} y={580} fontWeight={700}>http://198.51.100.42:8888/</T>
        </g>
        <g className="none">
          <rect x={660} y={512} width={500} height={92} rx={14} fill="none" stroke={INK.green} strokeWidth={2} strokeDasharray="8 7" />
          <T x={910} y={565} textAnchor="middle" fill={INK.green}>this text is not found</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
