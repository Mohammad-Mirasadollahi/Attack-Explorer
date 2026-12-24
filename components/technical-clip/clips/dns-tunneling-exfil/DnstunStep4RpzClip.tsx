'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { BLOCKED_NAME } from '@/modules/scenarios/dns-tunneling-exfil/samples';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** The same refusal with two orders of work. Only the second one keeps the data inside. */

const BEATS = [
  { id: 0, tag: '01', title: 'Two entries name the domain', story: 'The address goes on the list of refused addresses.', technical: 'CNAME . means NXDOMAIN. One entry is for the domain, one for every name below it.' },
  { id: 1, tag: '02', title: 'Default: ask first, refuse afterwards', story: 'The messenger carries the card out and only then looks at the list.', technical: 'By default BIND finishes the outside question before it applies the policy. The data in the name still reaches the attacker.' },
  { id: 2, tag: '03', title: 'Better: refuse first', story: 'Now the list is read at the counter, and the card stays in the house.', technical: 'With qname-wait-recurse no the entry for the name takes effect before any question goes out.' },
  { id: 3, tag: '04', title: 'No way around the resolver', story: 'The side door is closed as well.', technical: 'FW-EDGE-01 drops port 53 and port 853 from every computer except DNS-INT-01.' },
];
const CAMERAS = [
  { id: 'BOTH ORDERS', transform: 'scale(1)' },
  { id: 'ENTRIES', transform: 'scale(1.35) translate(10%, 14%)' },
  { id: 'FIREWALL', transform: 'scale(1.35) translate(-2%, -14%)' },
];

export function DnstunStep4RpzClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.z1, .z2, .p1, .p2, .p3, .leak, .nx1, .nx2, .stay, .deny'), { autoAlpha: 0 });
    gsap.set(q('.p1, .p2, .p3'), { x: 0 });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.to(q('.z1'), { autoAlpha: 1, duration: 0.7 }, 'beat0+=0.5');
    tl.to(q('.z2'), { autoAlpha: 1, duration: 0.7 }, 'beat0+=1.6');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.p1'), { autoAlpha: 1, duration: 0.3 }, 'beat1+=0.2');
    tl.to(q('.p1'), { x: 330, duration: clipPace.travel }, 'beat1+=0.6');
    tl.to(q('.p1'), { x: 780, duration: clipPace.teach }, 'beat1+=2');
    tl.to(q('.leak'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=3.9');
    tl.to(q('.nx1'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=4.7');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.p2'), { autoAlpha: 1, duration: 0.3 }, 'beat2+=0.2');
    tl.to(q('.p2'), { x: 330, duration: clipPace.travel }, 'beat2+=0.6');
    tl.to(q('.nx2'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=2.1');
    tl.to(q('.stay'), { autoAlpha: 1, duration: 0.6 }, 'beat2+=2.9');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.p3'), { autoAlpha: 1, duration: 0.3 }, 'beat3+=0.2');
    tl.to(q('.p3'), { x: 330, duration: clipPace.travel }, 'beat3+=0.6');
    tl.to(q('.deny'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=2');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  const lane = (y: number, head: string, mid: string, sub: string, color: string) => (
    <g>
      <T x={40} y={y - 14} fill={color} fontWeight={700}>{head}</T>
      <rect x={400} y={y} width={300} height={74} rx={10} fill={INK.panel} stroke={color} strokeWidth={2.4} />
      <T x={550} y={y - 12} textAnchor="middle" size={16} fill={INK.dim}>{`${mid} · ${sub}`}</T>
      <line x1={214} y1={y + 37} x2={392} y2={y + 37} stroke={INK.line} strokeWidth={2} strokeDasharray="5 7" />
      <line x1={708} y1={y + 37} x2={846} y2={y + 37} stroke={INK.line} strokeWidth={2} strokeDasharray="5 7" />
    </g>
  );
  const card = (name: string, y: number) => (
    <g className={name}>
      <rect x={74} y={y + 17} width={132} height={40} rx={8} fill="#4c0f1f" stroke={INK.red} strokeWidth={2.2} />
      <T x={140} y={y + 43} textAnchor="middle" size={16}>{`${BLOCKED_NAME.slice(0, 8)}…`}</T>
    </g>
  );
  return (
    <AnimeClipStage testId="technical-clip-dnstun-step4" stageLabel="STEP #4" mitreId="T1071.004" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="A policy zone that is applied after the outside question leaks data, applied before it the data stays inside">
        <FilmBackdrop prefix="dt4" />
        <Panel x={40} y={24} w={700} h={112} title="zone rpz.corp.example" stroke={INK.amber}>
          <g className="z1"><T x={56} y={88}>cdn-status.example    CNAME  .</T></g>
          <g className="z2"><T x={56} y={116}>*.cdn-status.example  CNAME  .</T></g>
        </Panel>
        <T x={770} y={84} fill={INK.dim}>CNAME . = this name does</T>
        <T x={770} y={110} fill={INK.dim}>not exist (NXDOMAIN)</T>
        <rect x={860} y={160} width={300} height={430} rx={12} fill="#2b0d16" stroke={INK.line} strokeWidth={2} />
        <T x={1010} y={192} textAnchor="middle" size={16} fill={INK.dim}>internet · 198.51.100.77</T>

        {lane(214, 'default', 'DNS-INT-01', 'asks first', INK.red)}
        {lane(364, 'qname-wait-recurse no', 'DNS-INT-01', 'rule first', INK.green)}
        {lane(514, 'direct question', 'FW-EDGE-01', 'port 53, 853', INK.sky)}
        {card('p1', 214)}
        {card('p2', 364)}
        {card('p3', 514)}
        <g className="leak"><T x={1010} y={306} textAnchor="middle" fill={INK.red} fontWeight={700}>data has left</T></g>
        <g className="nx1"><T x={40} y={312} size={16} fill={INK.dim}>NXDOMAIN comes too late</T></g>
        <g className="nx2"><T x={40} y={462} size={16} fill={INK.green}>NXDOMAIN at once</T></g>
        <g className="stay"><T x={1010} y={407} textAnchor="middle" fill={INK.green} fontWeight={700}>nothing arrives</T></g>
        <g className="deny">
          <T x={40} y={612} size={16} fill={INK.sky}>DNS-DENY SRC=10.10.44.14 DST=198.51.100.77 PROTO=UDP DPT=53</T>
          <T x={1010} y={557} textAnchor="middle" fill={INK.green} fontWeight={700}>nothing arrives</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
