'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { DATA_NAME, DOMAIN } from '@/modules/scenarios/dns-tunneling-exfil/samples';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, T } from './parts';

/** One packet of 103 bytes becomes 206 characters, is cut into four labels and gets the domain at its end. */

const LABELS = DATA_NAME.slice(0, -DOMAIN.length - 1).split('.');
const TOTAL = DATA_NAME.length;
const PX = 9;
const X0 = 150;

const BEATS = [
  { id: 0, tag: '01', title: 'A packet holds 103 bytes', story: 'Most of the space is for the secret, a little is for its label and seal.', technical: '13 readable bytes: header 5, signature 6, counter 2. Then 90 encrypted bytes: 4 with sequence numbers and 86 of data.' },
  { id: 1, tag: '02', title: 'Each byte becomes two characters', story: 'The secret is written in a plain alphabet that every address may contain.', technical: 'Hexadecimal text uses 0 to 9 and a to f. 103 bytes become 206 characters.' },
  { id: 2, tag: '03', title: 'The text is cut into labels', story: 'No part of an address may be too long, so the text is cut into four pieces.', technical: 'dnscat2 sets a dot after 60 characters. RFC 1035 allows 63 octets per label.' },
  { id: 3, tag: '04', title: 'The domain at the end leads to the attacker', story: 'The last part of the address decides who receives the question.', technical: `The name has ${TOTAL} characters. The limit for a whole name is 255 octets.` },
];
const CAMERAS = [
  { id: 'WHOLE NAME', transform: 'scale(1)' },
  { id: 'PACKET', transform: 'scale(1.35) translate(8%, 14%)' },
  { id: 'LABELS', transform: 'scale(1.3) translate(6%, -10%)' },
];

export function DnstunStep1ChunkClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.hex, .limit, .domain, .meter, .pair'), { autoAlpha: 0 });
    gsap.set(q('.label'), { autoAlpha: 0, y: -60 });
    gsap.set(q('.fill'), { attr: { width: 0 } });
    gsap.set(q('.lock'), { autoAlpha: 0 });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.from(q('.data'), { attr: { width: 0 }, duration: clipPace.teach }, 'beat0+=0.4');
    tl.to(q('.lock'), { autoAlpha: 1, duration: 0.6 }, 'beat0+=2.6');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    [0, 1, 2, 3, 4].forEach((i) => tl.to(q(`.pair-${i}`), { autoAlpha: 1, duration: 0.45 }, `beat1+=${0.3 + i * 0.5}`));
    tl.to(q('.hex'), { autoAlpha: 1, duration: 0.7 }, 'beat1+=3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.limit'), { autoAlpha: 1, duration: 0.6 }, 'beat2+=0.2');
    LABELS.forEach((_, i) => tl.to(q(`.label-${i}`), { autoAlpha: 1, y: 0, duration: clipPace.repeat }, `beat2+=${0.8 + i * 0.95}`));
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.domain'), { autoAlpha: 1, duration: 0.7 }, 'beat3+=0.3');
    tl.to(q('.meter'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=1.2');
    tl.to(q('.fill'), { attr: { width: (TOTAL / 255) * 765 }, duration: clipPace.teach }, 'beat3+=1.6');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  const pairs = LABELS[0].slice(0, 10).match(/../g) ?? [];
  return (
    <AnimeClipStage testId="technical-clip-dnstun-step1" stageLabel="STEP #1" mitreId="T1132.001" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="A packet of 103 bytes becomes four hexadecimal labels in front of cdn-status.example">
        <FilmBackdrop prefix="dt1" />
        <T x={40} y={44} fill={INK.sky} fontWeight={700}>dnscat2.exe, PID 6120</T>
        <T x={1160} y={44} textAnchor="end" fill={INK.dim}>1 packet = 103 bytes</T>

        <rect x={40} y={70} width={96} height={54} rx={6} fill="#1e3a5f" stroke={INK.sky} strokeWidth={2} />
        <T x={88} y={103} textAnchor="middle" size={16}>header 5</T>
        <rect x={142} y={70} width={150} height={54} rx={6} fill="#3b2a08" stroke={INK.amber} strokeWidth={2} />
        <T x={217} y={103} textAnchor="middle" size={16}>sign + count 8</T>
        <rect x={298} y={70} width={90} height={54} rx={6} fill="#3a1220" stroke={INK.red} strokeWidth={2} />
        <T x={343} y={103} textAnchor="middle" size={16}>order 4</T>
        <rect className="data" x={394} y={70} width={766} height={54} rx={6} fill="#3a1220" stroke={INK.red} strokeWidth={2} />
        <T x={410} y={103}>data 86: command header 8, invoice;supplier;iban;amount…</T>
        <g className="lock">
          <T x={40} y={150} size={16} fill={INK.amber}>13 bytes readable</T>
          <T x={298} y={150} size={16} fill={INK.red}>encrypted with the session key before it is written as text</T>
        </g>

        <T x={40} y={196} size={16} fill={INK.dim}>first 5 bytes</T>
        {pairs.map((p, i) => (
          <g key={i} className={`pair pair-${i}`}>
            <rect x={200 + i * 74} y={170} width={62} height={38} rx={6} fill="#241b47" stroke={INK.violet} strokeWidth={1.8} />
            <T x={231 + i * 74} y={196} size={19} textAnchor="middle" fontWeight={700} fill={INK.violet}>{p}</T>
          </g>
        ))}
        <g className="hex"><T x={600} y={196} fill={INK.violet}>103 bytes × 2 = 206 characters</T></g>

        <g className="limit">
          <line x1={X0 + 63 * PX} y1={236} x2={X0 + 63 * PX} y2={478} stroke={INK.amber} strokeWidth={2.4} strokeDasharray="7 6" />
          <T x={X0 + 63 * PX + 12} y={250} size={16} fill={INK.amber}>limit 63 per label</T>
        </g>
        {LABELS.map((l, i) => (
          <g key={i} className={`label label-${i}`}>
            <T x={40} y={291 + i * 54} size={16} fill={INK.dim}>{`label ${i + 1}`}</T>
            <rect x={X0} y={264 + i * 54} width={l.length * PX} height={42} rx={6} fill="#241b47" stroke={INK.violet} strokeWidth={2} />
            <T x={X0 + 12} y={291 + i * 54} size={16}>{l.length > 40 ? `${l.slice(0, 24)} … ${l.slice(-22)}` : l.slice(0, 22)}</T>
            <T x={i === 3 ? X0 + 26 * PX + 14 : X0 + 63 * PX + 16} y={291 + i * 54} size={17} fill={INK.violet} fontWeight={700}>{`${l.length} characters`}</T>
          </g>
        ))}
        <g className="domain">
          <rect x={790} y={426} width={250} height={42} rx={6} fill="#4c0f1f" stroke={INK.red} strokeWidth={2.4} />
          <T x={915} y={453} textAnchor="middle" fontWeight={700}>.{DOMAIN}</T>
          <T x={790} y={496} size={16} fill={INK.red}>name server 198.51.100.77</T>
        </g>
        <g className="meter">
          <T x={40} y={546} size={16} fill={INK.dim}>whole name</T>
          <rect x={X0} y={524} width={765} height={32} rx={6} fill="#0b1220" stroke={INK.line} strokeWidth={2} />
          <rect className="fill" x={X0} y={524} width={0} height={32} rx={6} fill="#be123c" />
          <T x={X0 + 14} y={546} fontWeight={700}>{`${TOTAL} characters`}</T>
          <T x={930} y={546} fill={INK.amber}>limit 255 octets</T>
          <T x={X0} y={594} fill={INK.dim}>One question carries 86 bytes of data.</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
