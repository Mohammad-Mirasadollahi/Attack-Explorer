'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, T } from './parts';

/** Three machines as three vertical lines. Every message leaves one event at the machine that receives it. */

const LANES = [
  { x: 190, name: 'WKS-OPS-12', sub: '10.20.14.44', colour: INK.orange },
  { x: 600, name: 'CORP-DC01', sub: '10.20.10.10', colour: INK.sky },
  { x: 1010, name: 'FIN-SQL01', sub: '10.20.30.15', colour: INK.sky },
] as const;

const STEPS = [
  { y: 190, from: 190, to: 600, text: 'sign-in, right password', event: '4768  svc_sql_prod', type: 'key type 0x12 (AES)' },
  { y: 300, from: 190, to: 1010, text: 'ADMIN$ over SMB, port 445', event: '4624  logon type 3', type: 'from 10.20.14.44' },
  { y: 410, from: 190, to: 1010, text: 'copy and start SqlHealthDiag.exe', event: '7045  SqlHealthDiag', type: 'runs as LocalSystem' },
] as const;

const BEATS = [
  { id: 0, tag: '01', title: 'The password is correct at the first try', story: 'The visitor has the real key and does not need a trick.', technical: 'Event 4768: PreAuthEncryptionType 0x12. The password gives an AES key, a stolen NT hash would not.' },
  { id: 1, tag: '02', title: 'The server accepts a normal logon', story: 'The door opens like every day. Only the person is wrong.', technical: 'Event 4624, logon type 3, Kerberos. svc_sql_prod is a local administrator on FIN-SQL01.' },
  { id: 2, tag: '03', title: 'A foreign service starts', story: 'A small red device is left inside and begins to work.', technical: 'Event 7045: SqlHealthDiag with the program C:\\Windows\\Temp\\SqlHealthDiag.exe, account LocalSystem.' },
  { id: 3, tag: '04', title: 'The repair takes the value out of the ticket', story: 'The room gets a new lock whose key nobody can guess.', technical: 'gmsa_sql01$: password made by Windows, changed every 30 days, AES only, no administrator rights.' },
];

const CAMERAS = [
  { id: 'ALL MACHINES', transform: 'scale(1)' },
  { id: 'SIGN-IN', transform: 'scale(1.35) translate(12%, 10%)' },
  { id: 'SERVER', transform: 'scale(1.35) translate(-13%, 2%)' },
];

export function KerbStep4PthLateralClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    STEPS.forEach((s, i) => gsap.set(q(`.wire-${i}`), { attr: { x2: s.from + 14 }, autoAlpha: 0 }));
    gsap.set(q('.say, .log, .repair'), { autoAlpha: 0 });
    STEPS.forEach((s, i) => {
      const b = `beat${i}`;
      tl.addLabel(b, i ? undefined : 0).call(() => setBeat(i), [], b);
      tl.set(q(`.wire-${i}`), { autoAlpha: 1 }, `${b}+=0.4`);
      tl.to(q(`.say-${i}`), { autoAlpha: 1, duration: 0.4 }, `${b}+=0.4`);
      tl.to(q(`.wire-${i}`), { attr: { x2: s.to - 16 }, duration: clipPace.travel }, `${b}+=0.6`);
      tl.to(q(`.log-${i}`), { autoAlpha: 1, duration: 0.5 }, `${b}+=2`);
      tl.to({}, { duration: clipPace.hold + 0.4 });
    });
    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.repair'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=0.5');
    tl.to({}, { duration: clipPace.end + 1 });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-kerb-step4" stageLabel="STEP #4" mitreId="T1021.002" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="The attacker signs in with the found password and starts a service on FIN-SQL01">
        <FilmBackdrop prefix="kb4" />
        {LANES.map((l) => (
          <g key={l.name}>
            <line x1={l.x} y1={118} x2={l.x} y2={500} stroke={l.colour} strokeWidth={3} strokeOpacity={0.55} />
            <rect x={l.x - 130} y={44} width={260} height={74} rx={12} fill={INK.panel} stroke={l.colour} strokeWidth={2.4} />
            <T x={l.x} y={74} textAnchor="middle" fontWeight={700}>{l.name}</T>
            <T x={l.x} y={101} textAnchor="middle" fill={INK.dim}>{l.sub}</T>
          </g>
        ))}
        {STEPS.map((s, i) => (
          <g key={s.event}>
            <line className={`wire-${i}`} x1={s.from + 4} y1={s.y} x2={s.to - 16} y2={s.y} stroke={INK.red} strokeWidth={4} markerEnd="url(#kb4-arrow-rose)" />
            <T className={`say say-${i}`} x={s.from + 24} y={s.y - 14}>{s.text}</T>
            <g className={`log log-${i}`}>
              <rect x={i ? 770 : 614} y={s.y + 12} width={228} height={58} rx={8} fill="#07231a" stroke={INK.green} strokeWidth={2} />
              <T x={i ? 782 : 626} y={s.y + 36} size={15.5} fill={INK.green} fontWeight={700}>{s.event}</T>
              <T x={i ? 782 : 626} y={s.y + 59} size={15.5}>{s.type}</T>
            </g>
          </g>
        ))}
        <g className="repair">
          <rect x={60} y={524} width={1080} height={76} rx={12} fill="#07231a" stroke={INK.green} strokeWidth={2.6} />
          <T x={82} y={555} fill={INK.green} fontWeight={700}>after the repair</T>
          <T x={82} y={584}>gmsa_sql01$: long random password, AES only (0x12), no local administrator</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
