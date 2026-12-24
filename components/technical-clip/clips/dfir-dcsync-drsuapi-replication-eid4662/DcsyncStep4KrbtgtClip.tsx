'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, KeyGlyph, Panel, T } from './parts';

/** The account krbtgt as a short queue with two places. Each reset pushes all keys one place on. */

const BEATS = [
  { id: 0, tag: '01', title: 'A forged ticket fits the stolen key', story: 'The false pass fits the red plate, so the door is open.', technical: 'The attacker makes a ticket-granting ticket with the krbtgt key (T1558.001). CORP-DC01 can decrypt it and accepts it.' },
  { id: 1, tag: '02', title: 'Reset 1 moves the key to the second place', story: 'The new plate pushes the red one to the second place. The door stays open.', technical: 'The password history of krbtgt keeps two passwords. The domain controller also tries the one before.' },
  { id: 2, tag: '03', title: 'Ten hours for the regular tickets', story: 'The guard waits, so that honest visitors can get new passes.', technical: 'Ten hours are the default maximum lifetime of a ticket. The change must also reach CORP-DC02.' },
  { id: 3, tag: '04', title: 'Reset 2 pushes the stolen key out', story: 'The red plate falls into the box. The lamp turns red.', technical: 'No stored key fits the forged ticket. Event 4769 shows failure code 0x1F.' },
];

const CAMERAS = [
  { id: 'WHOLE ACCOUNT', transform: 'scale(1)' },
  { id: 'TWO PLACES', transform: 'scale(1.35) translate(0%, 7%)' },
  { id: 'TICKET', transform: 'scale(1.4) translate(0%, -14%)' },
];

const STEP = 290;

export function DcsyncStep4KrbtgtClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.k-old'), { x: 2 * STEP, autoAlpha: 1 });
    gsap.set(q('.k-red'), { x: STEP, autoAlpha: 1 });
    gsap.set(q('.k-one, .k-two'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.ticket'), { x: 0 });
    gsap.set(q('.fit-now, .fit-before, .accepted, .refused, .r1, .r2, .clock, .out'), { autoAlpha: 0 });
    gsap.set(q('.hours'), { attr: { width: 0 } });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.to(q('.ticket'), { x: 330, duration: clipPace.teach }, 'beat0+=0.5');
    tl.to(q('.fit-now'), { autoAlpha: 1, duration: 0.4 }, 'beat0+=2.4');
    tl.to(q('.accepted'), { autoAlpha: 1, duration: 0.4 }, 'beat0+=2.8');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.fit-now, .accepted'), { autoAlpha: 0, duration: 0.3 }, 'beat1');
    tl.to(q('.k-one, .r1'), { autoAlpha: 1, duration: 0.4 }, 'beat1+=0.2');
    tl.to(q('.k-one'), { x: STEP, duration: clipPace.teach }, 'beat1+=0.8');
    tl.to(q('.k-red'), { x: 2 * STEP, duration: clipPace.teach }, 'beat1+=0.8');
    tl.to(q('.k-old'), { x: 3 * STEP, duration: clipPace.teach }, 'beat1+=0.8');
    tl.to(q('.k-old'), { autoAlpha: 0, duration: 0.4 }, 'beat1+=2.6');
    tl.to(q('.fit-before'), { autoAlpha: 1, duration: 0.4 }, 'beat1+=3');
    tl.to(q('.accepted'), { autoAlpha: 1, duration: 0.4 }, 'beat1+=3.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.clock'), { autoAlpha: 1, duration: 0.4 }, 'beat2+=0.1');
    tl.to(q('.hours'), { attr: { width: 270 }, duration: 2.6, ease: 'none' }, 'beat2+=0.5');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.fit-before, .accepted'), { autoAlpha: 0, duration: 0.3 }, 'beat3');
    tl.to(q('.k-two, .r2'), { autoAlpha: 1, duration: 0.4 }, 'beat3+=0.2');
    tl.to(q('.k-two'), { x: STEP, duration: clipPace.teach }, 'beat3+=0.8');
    tl.to(q('.k-one'), { x: 2 * STEP, duration: clipPace.teach }, 'beat3+=0.8');
    tl.to(q('.k-red'), { x: 3 * STEP, duration: clipPace.teach }, 'beat3+=0.8');
    tl.to(q('.out'), { autoAlpha: 1, duration: 0.4 }, 'beat3+=2.7');
    tl.to(q('.refused'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=3.2');
    tl.to(q('.ticket'), { x: 230, duration: 0.7 }, 'beat3+=3.2');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  const key = (cls: string, label: string, color: string) => (
    <g className={cls}>
      <Panel x={54} y={176} w={232} h={92} stroke={color} />
      <g transform="translate(76 212)"><KeyGlyph color={color} /></g>
      <T x={160} y={218} fontWeight={700} fill={color}>{label.split('|')[0]}</T>
      <T x={76} y={252} size={16} fill={INK.dim}>{label.split('|')[1]}</T>
    </g>
  );

  return (
    <AnimeClipStage testId="technical-clip-dcsync-step4" stageLabel="STEP #4" mitreId="T1558.001" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="Two password resets push the stolen krbtgt key out of the password history">
        <FilmBackdrop prefix="dcs4" />
        <T x={330} y={52} size={20} fontWeight={700} fill={INK.sky}>krbtgt on CORP-DC01</T>
        <T x={330} y={78} fill={INK.dim}>the account remembers two passwords</T>
        <Panel x={330} y={100} w={570} h={190} stroke={INK.sky} fill="#0b1626" width={3} />
        <line x1={615} y1={112} x2={615} y2={278} stroke={INK.line} strokeWidth={2} strokeDasharray="6 7" />
        <T x={460} y={142} textAnchor="middle" fontWeight={700}>current</T>
        <T x={750} y={142} textAnchor="middle" fontWeight={700}>before</T>
        <T x={170} y={142} textAnchor="middle" fill={INK.dim}>new password</T>
        <T x={1040} y={142} textAnchor="middle" fill={INK.dim}>forgotten</T>
        {key('k-old', 'older key|not known outside', INK.dim)}
        {key('k-red', 'stolen|by DCSync', INK.red)}
        {key('k-one', 'new 1|reset at 06:55:20', INK.green)}
        {key('k-two', 'new 2|reset at 17:29:58', INK.green)}
        <T className="r1" x={54} y={308} size={16} fill={INK.green}>event 4724, first</T>
        <T className="r2" x={54} y={332} size={16} fill={INK.green}>event 4724, second</T>
        <T className="out" x={1040} y={308} textAnchor="middle" fill={INK.red}>no longer accepted</T>

        <g className="clock">
          <T x={330} y={338} fill={INK.amber}>wait more than 10 hours</T>
          <rect x={330} y={352} width={270} height={14} rx={7} fill="#1e293b" />
          <rect className="hours" x={330} y={352} width={270} height={14} rx={7} fill={INK.amber} />
          <T x={616} y={366} size={16} fill={INK.dim}>10 h 34 min</T>
        </g>

        <g className="ticket">
          <Panel x={54} y={410} w={250} h={96} stroke={INK.red} fill="#2b0d16" />
          <T x={74} y={442} fontWeight={700} fill={INK.red}>forged ticket</T>
          <T x={74} y={468} size={16}>any account, made</T>
          <T x={74} y={490} size={16}>with the stolen key</T>
        </g>
        <path className="fit-now" d="M510 406 V278" stroke={INK.red} strokeWidth={4} fill="none" markerEnd="url(#dcs4-arrow-rose)" />
        <path className="fit-before" d="M640 440 H750 V278" stroke={INK.red} strokeWidth={4} fill="none" markerEnd="url(#dcs4-arrow-rose)" />
        <T className="accepted" x={780} y={446} size={19} fontWeight={700} fill={INK.red}>one key fits: accepted</T>
        <g className="refused">
          <T x={600} y={450} size={19} fontWeight={700} fill={INK.green}>no key fits: refused</T>
          <Panel x={54} y={540} w={1090} h={64} stroke={INK.green} fill="#07231a" />
          <T x={74} y={579}>Event 4769 on CORP-DC01, failure code 0x1F, from 10.20.14.88</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
