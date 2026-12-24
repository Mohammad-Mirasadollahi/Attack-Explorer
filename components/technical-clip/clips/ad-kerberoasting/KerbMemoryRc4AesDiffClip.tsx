'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, T } from './parts';

/** Two rows of bytes, one frame that goes over both, and two bars that show what one byte means for the attacker. */

const RC4 = ['A0', '03', '02', '01', '17', 'A1', '03', '02', '01', '05', 'A2', '82', '04', '12', '04', '82'];
const AES = ['A0', '03', '02', '01', '12', 'A1', '03', '02', '01', '01', 'A2', '82', '04', '2A', '04', '82'];
const CELL = 60;
const LEFT = 140;

const BEATS = [
  { id: 0, tag: '01', title: 'The same place in two tickets', story: 'Two boxes from the same desk stand side by side.', technical: 'EncryptedData of the ticket for svc_sql_prod (PID 4188) and for gmsa_sql01$ (PID 5324).' },
  { id: 1, tag: '02', title: 'The fifth byte names the lock', story: 'One small mark tells which kind of padlock it is.', technical: 'A0 03 02 01 is the field etype. 17 means RC4, 12 means AES-256. The later bytes are the key version and the length.' },
  { id: 2, tag: '03', title: 'AES makes a guess slower', story: 'A better padlock costs more time for each key.', technical: 'RTX 4090: 3,478.0 MH/s in mode 13100 and 2.5629 MH/s in mode 19700, about 1,357 times slower.' },
  { id: 3, tag: '04', title: 'The password decides', story: 'A key with very many teeth is not found by trying.', technical: 'With AES the weak password would still fall after about six days. A long random password does not fall.' },
];

const CAMERAS = [
  { id: 'ALL', transform: 'scale(1)' },
  { id: 'BYTES', transform: 'scale(1.35) translate(10%, 12%)' },
  { id: 'SPEED', transform: 'scale(1.3) translate(4%, -11%)' },
];

export function KerbMemoryRc4AesDiffClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.frame'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.lit, .meaning, .speed, .time'), { autoAlpha: 0 });
    gsap.set(q('.bar-rc4, .bar-aes'), { attr: { width: 0 } });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.to(q('.frame'), { autoAlpha: 1, duration: 0.5 }, 'beat0+=1');
    tl.to({}, { duration: clipPace.teach });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.frame'), { x: 4 * CELL, duration: clipPace.travel }, 'beat1');
    tl.to(q('.lit'), { autoAlpha: 1, duration: 0.4 }, 'beat1+=1.4');
    tl.to(q('.meaning'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=1.8');
    tl.to({}, { duration: clipPace.teach });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.speed'), { autoAlpha: 1, duration: 0.4 }, 'beat2');
    tl.to(q('.bar-rc4'), { attr: { width: 640 }, duration: clipPace.teach }, 'beat2+=0.4');
    tl.to(q('.bar-aes'), { attr: { width: 3 }, duration: clipPace.teach }, 'beat2+=0.4');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.time'), { autoAlpha: 1, duration: 0.6, stagger: 0.8 }, 'beat3+=0.4');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  const row = (bytes: string[], y: number, name: string, colour: string) => (
    <g>
      {bytes.map((b, i) => (
        <g key={i}>
          <rect x={LEFT + i * CELL + 2} y={y} width={CELL - 4} height={46} rx={6} fill="#1e293b" stroke={INK.line} strokeWidth={1.6} />
          {i === 4 ? <rect className="lit" x={LEFT + i * CELL + 2} y={y} width={CELL - 4} height={46} rx={6} fill={colour} fillOpacity={0.4} stroke={colour} strokeWidth={3} /> : null}
          <T x={LEFT + i * CELL + CELL / 2} y={y + 31} size={19} textAnchor="middle" fontWeight={i === 4 ? 700 : 400}>{b}</T>
        </g>
      ))}
      <T x={LEFT} y={y - 14} fill={colour} fontWeight={700}>{name}</T>
    </g>
  );

  return (
    <AnimeClipStage testId="technical-clip-kerb-memory" stageLabel="MEMORY" mitreId="T1558.003" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="The byte 17 or 12 in a service ticket shows RC4 or AES">
        <FilmBackdrop prefix="kbm" />
        {row(RC4, 70, 'svc_sql_prod, Rubeus.exe PID 4188', INK.orange)}
        {row(AES, 176, 'gmsa_sql01$, powershell.exe PID 5324', INK.green)}
        {[66, 172].map((y) => <rect key={y} className="frame" x={LEFT - 2} y={y} width={CELL + 4} height={54} rx={10} fill="none" stroke={INK.sky} strokeWidth={3.4} />)}
        <g className="meaning">
          <T x={LEFT + 5 * CELL} y={258} fill={INK.orange}>17 = RC4</T>
          <T x={LEFT + 7 * CELL} y={258} fill={INK.green}>12 = AES-256</T>
        </g>
        <T x={60} y={320} fill={INK.dim}>guesses per second, one RTX 4090</T>
        <T x={60} y={366} fill={INK.orange}>RC4</T>
        <rect x={140} y={346} width={640} height={30} rx={6} fill="#1e293b" />
        <rect className="bar-rc4" x={140} y={346} width={640} height={30} rx={6} fill={INK.orange} />
        <T className="speed" x={800} y={367}>3,478,000,000</T>
        <T x={60} y={416} fill={INK.green}>AES</T>
        <rect x={140} y={396} width={640} height={30} rx={6} fill="#1e293b" />
        <rect className="bar-aes" x={140} y={396} width={3} height={30} fill={INK.green} />
        <T className="speed" x={800} y={417}>2,562,900</T>
        <g className="time">
          <rect x={60} y={462} width={520} height={110} rx={12} fill="#3b1420" stroke={INK.red} strokeWidth={2.4} />
          <T x={80} y={494} fontWeight={700}>Winter2024!SQL</T>
          <T x={80} y={524}>RC4: less than 7 minutes</T>
          <T x={80} y={552}>AES: the same list, about 6 days</T>
        </g>
        <g className="time">
          <rect x={620} y={462} width={520} height={110} rx={12} fill="#07231a" stroke={INK.green} strokeWidth={2.4} />
          <T x={640} y={494} fontWeight={700}>password made by Windows</T>
          <T x={640} y={524}>long and random, new every 30 days</T>
          <T x={640} y={552}>not in any list, too long to guess</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
