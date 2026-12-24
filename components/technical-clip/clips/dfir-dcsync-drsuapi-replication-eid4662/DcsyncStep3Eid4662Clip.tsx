'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** Two event records slide together at their common number and become one line, which is compared with the expected callers. */

const BEATS = [
  { id: 0, tag: '01', title: 'Event 4662 shows who used the rights', story: 'The first half card shows a figure and two marks.', technical: 'svc_dirsync used extended rights (mask 0x100) on the domain object. Two events, one GUID each.' },
  { id: 1, tag: '02', title: 'It has no field for the address', story: 'The place is missing on this half.', technical: 'The fields of event 4662 end without any network information. The Logon ID is the way on.' },
  { id: 2, tag: '03', title: 'Event 4624 has the same number', story: 'The second half fits. The half rings become one ring.', technical: 'Join on CORP-DC01 and Logon ID 0x5d2a91. Event 4624 adds 10.20.14.88, port 50412.' },
  { id: 3, tag: '04', title: 'The address is not an expected caller', story: 'The marker stands at an ordinary desk and not at a branch house.', technical: 'Only 10.20.10.10 and 10.20.10.11 are domain controllers. The request came from a workstation.' },
];

const CAMERAS = [
  { id: 'BOTH EVENTS', transform: 'scale(1)' },
  { id: 'LOGON ID', transform: 'scale(1.4) translate(0%, 8%)' },
  { id: 'RESULT', transform: 'scale(1.35) translate(0%, -13%)' },
];

const LEFT = [['Computer', 'CORP-DC01'], ['Account', 'svc_dirsync'], ['Access mask', '0x100'], ['Properties', '1131f6aa-… / 1131f6ad-…'], ['Address', '(no such field)']] as const;
const RIGHT = [['Computer', 'CORP-DC01'], ['Logon type', '3 (network)'], ['Address', '10.20.14.88'], ['Port', '50412']] as const;

export function DcsyncStep3Eid4662Clip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.l-row, .right, .joined, .callers, .alarm, .gap, .ring, .differs'), { autoAlpha: 0 });
    gsap.set(q('.right'), { x: 90 });
    gsap.set(q('.left'), { x: -20 });
    gsap.set(q('.probe'), { autoAlpha: 0 });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    [0, 1, 2, 3].forEach((i) => tl.to(q(`.l-row-${i}`), { autoAlpha: 1, duration: 0.45 }, 0.4 + i * 0.7));
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.l-row-4'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=0.2');
    tl.to(q('.gap'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=0.7');
    tl.to(q('.id-left'), { attr: { stroke: INK.sky }, duration: 0.5 }, 'beat1+=1.6');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.right'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=0.2');
    tl.to(q('.right'), { x: 0, duration: clipPace.teach }, 'beat2+=0.8');
    tl.to(q('.left'), { x: 0, duration: clipPace.teach }, 'beat2+=0.8');
    tl.to(q('.ring'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=2.6');
    tl.to(q('.joined'), { autoAlpha: 1, duration: 0.6 }, 'beat2+=3.1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.callers'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=0.2');
    tl.to(q('.probe'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=0.8');
    [0, 1].forEach((i) => tl.to(q(`.differs-${i}`), { autoAlpha: 1, duration: 0.5 }, `beat3+=${1.6 + i * clipPace.repeat}`));
    tl.to(q('.alarm'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=4');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-dcsync-step3" stageLabel="STEP #3" mitreId="T1003.006" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="Event 4662 and event 4624 are joined by the Logon ID and show the address of the caller">
        <FilmBackdrop prefix="dcs3" />
        <g className="left">
          <Panel x={60} y={60} w={526} h={300} stroke={INK.amber} />
          <T x={80} y={94} size={20} fontWeight={700} fill={INK.amber}>Event 4662</T>
          <T x={566} y={94} textAnchor="end" fill={INK.dim}>who and what</T>
          {LEFT.map(([k, v], i) => (
            <g key={k} className={`l-row l-row-${i}`}>
              <T x={80} y={134 + i * 32} fill={INK.dim}>{k}</T>
              <T x={230} y={134 + i * 32} fill={i === 4 ? INK.red : INK.text}>{v}</T>
            </g>
          ))}
          <Panel className="id-left" x={346} y={300} w={230} h={44} />
          <T x={461} y={328} textAnchor="middle" fontWeight={700}>Logon ID 0x5d2a91</T>
          <rect className="gap" x={222} y={241} width={180} height={28} rx={5} fill="none" stroke={INK.red} strokeWidth={2.4} />
        </g>
        <g className="right">
          <Panel x={614} y={60} w={526} h={300} stroke={INK.sky} />
          <T x={634} y={94} size={20} fontWeight={700} fill={INK.sky}>Event 4624</T>
          <T x={1120} y={94} textAnchor="end" fill={INK.dim}>from where</T>
          {RIGHT.map(([k, v], i) => (
            <g key={k}>
              <T x={634} y={134 + i * 32} fill={INK.dim}>{k}</T>
              <T x={784} y={134 + i * 32}>{v}</T>
            </g>
          ))}
          <Panel x={624} y={300} w={230} h={44} stroke={INK.sky} />
          <T x={739} y={328} textAnchor="middle" fontWeight={700}>Logon ID 0x5d2a91</T>
        </g>
        <rect className="ring" x={338} y={292} width={524} height={60} rx={14} fill="none" stroke={INK.green} strokeWidth={4} />
        <g className="joined">
          <Panel x={60} y={384} w={1080} h={58} stroke={INK.green} fill="#07231a" />
          <T x={600} y={420} size={19} textAnchor="middle" fontWeight={700}>svc_dirsync used both rights from 10.20.14.88</T>
        </g>
        <g className="callers">
          <T x={60} y={484} fill={INK.dim}>who may ask?</T>
          {[['CORP-DC01', '10.20.10.10'], ['CORP-DC02', '10.20.10.11']].map(([n, a], i) => (
            <g key={n}>
              <Panel x={326 + i * 266} y={504} w={240} h={66} stroke={INK.green} />
              <T x={446 + i * 266} y={531} textAnchor="middle" fontWeight={700}>{n}</T>
              <T x={446 + i * 266} y={556} textAnchor="middle" fill={INK.dim}>{a}</T>
              <T className={`differs differs-${i}`} x={446 + i * 266} y={596} textAnchor="middle" fill={INK.red}>≠ caller</T>
            </g>
          ))}
        </g>
        <g className="probe">
          <Panel x={60} y={504} w={240} h={66} stroke={INK.red} fill="#2b0d16" />
          <T x={180} y={531} textAnchor="middle" fontWeight={700}>caller</T>
          <T x={180} y={556} textAnchor="middle">10.20.14.88</T>
        </g>
        <g className="alarm">
          <T x={860} y={532} size={19} fontWeight={700} fill={INK.red}>not on the list</T>
          <T x={860} y={558} fill={INK.text}>it is a workstation</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
