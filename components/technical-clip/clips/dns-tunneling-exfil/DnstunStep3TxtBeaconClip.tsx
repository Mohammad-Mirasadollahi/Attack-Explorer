'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { COMMAND_ANSWER, DATA_NAME, IDLE_NAME } from '@/modules/scenarios/dns-tunneling-exfil/samples';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, T } from './parts';

/** Three columns, time runs downwards. The resolver stands in the middle of every exchange. */

const BEATS = [
  { id: 0, tag: '01', title: 'The client asks for work', story: 'A short card asks: is there anything to do?', technical: `Idle question with ${IDLE_NAME.length} characters, about once per second. The resolver has no stored answer and asks outside.` },
  { id: 1, tag: '02', title: 'The answer carries a command', story: 'The answer says which paper to bring.', technical: `TXT record with ${COMMAND_ANSWER.length} hexadecimal characters: DOWNLOAD C:\\Finance\\payments-q4.csv, encrypted.` },
  { id: 2, tag: '03', title: 'The file leaves in 500 names', story: 'Card after card takes a piece away.', technical: `Each name has ${DATA_NAME.length} characters and 86 bytes of data. 500 × 86 = 43,000 bytes in about 24 seconds.` },
  { id: 3, tag: '04', title: 'Counting shows the tunnel', story: 'One card says little. Five hundred cards for one address say a lot.', technical: 'Different names per domain, long names and one record type together raise the alarm. Known delivery networks are exceptions.' },
];
const CAMERAS = [
  { id: 'ALL COLUMNS', transform: 'scale(1)' },
  { id: 'EXCHANGE', transform: 'scale(1.35) translate(0%, 12%)' },
  { id: 'COUNT', transform: 'scale(1.4) translate(0%, -14%)' },
];
const COL = [150, 600, 1050];

export function DnstunStep3TxtBeaconClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    const line = (name: string, from: number, to: number, at: string) => {
      tl.set(q(`.${name}`), { autoAlpha: 1 }, at);
      tl.fromTo(q(`.${name} line`), { attr: { x2: from } }, { attr: { x2: to }, duration: clipPace.travel }, at);
      tl.fromTo(q(`.${name} text`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, `${at}+=0.5`);
    };
    gsap.set(q('.a1, .a2, .b1, .b2, .c1, .c2, .rule'), { autoAlpha: 0 });
    gsap.set(q('.bar'), { attr: { width: 0 } });
    const count = { n: 0 };
    const label = q('.count')[0] as Element | undefined;
    const show = () => {
      if (label) label.textContent = `${Math.round(count.n)} names`;
    };
    show();

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    line('a1', COL[0] + 8, COL[1] - 14, 'beat0+=0.4');
    line('a2', COL[1] + 8, COL[2] - 14, 'beat0+=1.9');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    line('b1', COL[2] - 8, COL[1] + 14, 'beat1+=0.3');
    line('b2', COL[1] - 8, COL[0] + 14, 'beat1+=1.8');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    line('c1', COL[0] + 8, COL[1] - 14, 'beat2+=0.3');
    line('c2', COL[1] + 8, COL[2] - 14, 'beat2+=1.6');
    tl.to(q('.bar'), { attr: { width: 700 }, duration: 3.2, ease: 'none' }, 'beat2+=3');
    tl.fromTo(count, { n: 0 }, { n: 500, duration: 3.2, ease: 'none', onUpdate: show }, 'beat2+=3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.rule'), { autoAlpha: 1, duration: 0.8 }, 'beat3+=0.4');
    tl.to({}, { duration: clipPace.teach + clipPace.end });
    return tl;
  }, []);

  const arrow = (name: string, x1: number, x2: number, y: number, color: string, marker: string, text: string) => (
    <g className={name}>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth={3.4} markerEnd={`url(#dt3-arrow-${marker})`} />
      <T x={(x1 + x2) / 2} y={y - 12} textAnchor="middle" size={16} fill={color}>{text}</T>
    </g>
  );
  return (
    <AnimeClipStage testId="technical-clip-dnstun-step3" stageLabel="STEP #3" mitreId="T1041" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="Question and answer between dnscat2.exe, the resolver and the name server, then 500 names with the file">
        <FilmBackdrop prefix="dt3" />
        {[['dnscat2.exe', '10.10.44.14', INK.red], ['DNS-INT-01', '10.10.2.53', INK.sky], ['name server', '198.51.100.77', INK.red]].map(([a, b, c], i) => (
          <g key={a}>
            <line x1={COL[i]} y1={92} x2={COL[i]} y2={440} stroke={INK.line} strokeWidth={2} strokeDasharray="4 7" />
            <rect x={COL[i] - 110} y={28} width={220} height={64} rx={10} fill={INK.panel} stroke={c} strokeWidth={2.4} />
            <T x={COL[i]} y={54} textAnchor="middle" fontWeight={700}>{a}</T>
            <T x={COL[i]} y={79} textAnchor="middle" size={16} fill={INK.dim}>{b}</T>
          </g>
        ))}
        {arrow('a1', COL[0] + 8, COL[1] - 14, 148, INK.sky, 'cyan', `idle name, ${IDLE_NAME.length} characters`)}
        {arrow('a2', COL[1] + 8, COL[2] - 14, 184, INK.sky, 'cyan', 'the same question')}
        {arrow('b1', COL[2] - 8, COL[1] + 14, 238, INK.red, 'rose', `TXT, ${COMMAND_ANSWER.length} characters`)}
        {arrow('b2', COL[1] - 8, COL[0] + 14, 280, INK.red, 'rose', 'DOWNLOAD payments-q4.csv')}
        {arrow('c1', COL[0] + 8, COL[1] - 14, 342, INK.red, 'rose', `name with 86 bytes, ${DATA_NAME.length} chars`)}
        {arrow('c2', COL[1] + 8, COL[2] - 14, 390, INK.red, 'rose', 'every name is new')}

        <T x={40} y={482} size={16} fill={INK.dim}>file sent</T>
        <rect x={150} y={460} width={700} height={32} rx={6} fill="#0b1220" stroke={INK.line} strokeWidth={2} />
        <rect className="bar" x={150} y={460} width={0} height={32} rx={6} fill="#be123c" />
        <text className="count" x={876} y={484} fill={INK.text} fontSize={20} fontWeight={700} fontFamily="ui-monospace, monospace" />
        <g className="rule">
          <rect x={40} y={516} width={1120} height={106} rx={10} fill="#07231a" stroke={INK.green} strokeWidth={2.4} />
          <T x={58} y={546} fontWeight={700} fill={INK.green}>count per computer and domain, 15 minutes, limit 200</T>
          <T x={58} y={576} size={16}>10.10.44.14  cdn-status.example  TXT  1336 different names, 500 over 150 characters</T>
          <T x={58} y={604} size={16} fill={INK.dim}>exceptions: delivery networks, reputation lookups of security products</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
