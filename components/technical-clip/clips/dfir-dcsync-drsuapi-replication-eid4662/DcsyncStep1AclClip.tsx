'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** The permission list of the domain over the years. The tool goes, its line stays, and a stolen logon matches it. */

const BEATS = [
  { id: 0, tag: '01', title: 'The list names who may replicate', story: 'The board has a row for every branch house, each with two gold marks.', technical: 'The permission list of DC=corp,DC=example gives both rights to Administrators. Domain controllers get them through two groups.' },
  { id: 1, tag: '02', title: 'A tool gets a line of its own', story: 'A helper gets the same two marks for one job.', technical: 'The sync tool runs as CORP\\svc_dirsync and needs both rights, so an entry is added.' },
  { id: 2, tag: '03', title: 'The tool is removed, the line is not', story: 'The helper leaves with the box. Nobody takes the marks off the board.', technical: 'Removing a program does not change the permission list. The account stays valid as well.' },
  { id: 3, tag: '04', title: 'A stolen logon matches the old line', story: 'A stranger shows the pass of the helper, and the board still says yes.', technical: 'The attacker signs in as svc_dirsync (T1078.002). Both rights apply at once, without any admin group.' },
];

const CAMERAS = [
  { id: 'WHOLE LIST', transform: 'scale(1)' },
  { id: 'OLD LINE', transform: 'scale(1.4) translate(-6%, -9%)' },
  { id: 'ACCOUNT', transform: 'scale(1.45) translate(17%, -8%)' },
];

const ROWS = [
  { name: 'domain controllers', note: 'through two groups', y: 172 },
  { name: 'Administrators', note: '', y: 244 },
  { name: 'svc_dirsync', note: '', y: 316 },
] as const;

export function DcsyncStep1AclClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.row-2, .thief, .beam, .hit, .verdict, .orphan'), { autoAlpha: 0 });
    gsap.set(q('.tool'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.tick'), { autoAlpha: 0 });
    gsap.set(q('.beam'), { attr: { x2: 352 } });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    [0, 1].forEach((i) => tl.to(q(`.tick-${i}`), { autoAlpha: 1, duration: 0.5, stagger: 0.35 }, 0.6 + i * clipPace.repeat));
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.tool'), { autoAlpha: 1, duration: 0.6 }, 'beat1+=0.2');
    tl.to(q('.row-2'), { autoAlpha: 1, duration: 0.6 }, 'beat1+=1');
    tl.to(q('.tick-2'), { autoAlpha: 1, duration: 0.5, stagger: 0.45 }, 'beat1+=1.6');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.tool'), { x: -330, duration: clipPace.teach }, 'beat2+=0.2');
    tl.to(q('.tool'), { autoAlpha: 0, duration: 0.3 }, 'beat2+=1.7');
    tl.to(q('.edge-2'), { attr: { stroke: INK.amber }, duration: 0.5 }, 'beat2+=2.1');
    tl.to(q('.orphan'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=2.3');
    tl.to({}, { duration: clipPace.hold + 0.4 });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.thief'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=0.2');
    tl.set(q('.beam'), { autoAlpha: 1 }, 'beat3+=0.9');
    tl.to(q('.beam'), { attr: { x2: 426 }, duration: clipPace.travel, ease: 'none' }, 'beat3+=0.9');
    tl.to(q('.edge-2'), { attr: { stroke: INK.red }, duration: 0.4 }, 'beat3+=2.1');
    tl.to(q('.hit'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=2.2');
    tl.to(q('.verdict'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=2.9');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-dcsync-step1" stageLabel="STEP #1" mitreId="T1078.002" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="The permission list of the domain keeps the entry of svc_dirsync after the sync tool was removed">
        <FilmBackdrop prefix="dcs1" />
        <T x={440} y={56} size={19} fontWeight={700} fill={INK.sky}>Permission list of DC=corp,DC=example</T>
        <T x={456} y={118} fill={INK.dim}>who</T>
        <T x={760} y={106} fill={INK.dim}>Replicating</T>
        <T x={760} y={130} fill={INK.dim}>Directory Changes</T>
        <T x={972} y={106} fill={INK.dim}>Replicating</T>
        <T x={972} y={130} fill={INK.dim}>…Changes All</T>
        {ROWS.map((r, i) => (
          <g key={r.name} className={`row-${i}`}>
            <Panel className={`edge-${i}`} x={436} y={r.y - 24} w={724} h={60} width={2.6} />
            <T x={456} y={r.y + (r.note ? 1 : 13)} size={19} fontWeight={700}>{r.name}</T>
            {r.note ? <T x={456} y={r.y + 25} size={16} fill={INK.dim}>{r.note}</T> : null}
            {[826, 1036].map((x) => (
              <g key={x}>
                <circle cx={x} cy={r.y + 6} r={18} fill="none" stroke={INK.line} strokeWidth={2} />
                <circle className={`tick tick-${i}`} cx={x} cy={r.y + 6} r={13} fill={INK.amber} />
              </g>
            ))}
          </g>
        ))}
        <g className="tool">
          <Panel x={40} y={292} w={300} h={84} stroke={INK.sky} />
          <T x={60} y={326} fontWeight={700}>directory sync tool</T>
          <T x={60} y={354} fill={INK.dim}>runs as svc_dirsync</T>
        </g>
        <T className="orphan" x={456} y={384} fill={INK.amber}>no program uses this entry any more</T>
        <g className="thief">
          <Panel x={40} y={292} w={300} h={84} stroke={INK.red} fill="#2b0d16" />
          <T x={60} y={326} fontWeight={700} fill={INK.red}>stolen password</T>
          <T x={60} y={354}>CORP\svc_dirsync</T>
        </g>
        <line className="beam" x1={346} y1={334} x2={426} y2={334} stroke={INK.red} strokeWidth={4} markerEnd="url(#dcs1-arrow-rose)" />
        <g className="hit">
          <Panel x={436} y={408} w={724} h={66} stroke={INK.red} fill="#2b0d16" />
          <T x={456} y={436} fontWeight={700}>both rights apply to whoever signs in as svc_dirsync</T>
          <T x={456} y={461} fill={INK.dim}>member of Domain Admins: no, so a group check finds nothing</T>
        </g>
        <g className="verdict">
          <Panel x={40} y={520} w={1120} h={80} stroke={INK.green} fill="#07231a" />
          <T x={60} y={552} fill={INK.green} fontWeight={700}>How to find it</T>
          <T x={60} y={580}>dsacls &quot;DC=corp,DC=example&quot; prints the list. Every entry with these rights needs an owner today.</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
