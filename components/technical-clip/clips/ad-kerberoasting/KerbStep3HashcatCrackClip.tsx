'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** Guesses run through one line of three machines. The company side of the picture stays empty. */

const GUESSES = [
  { word: 'Summer2024!', ok: false },
  { word: 'Winter2024!', ok: false },
  { word: 'Winter2024!SQL', ok: true },
] as const;

const BEATS = [
  { id: 0, tag: '01', title: 'The saved ticket is the test', story: 'The locked box stands in a private workshop. It is all that is needed.', technical: 'roast.txt contains a checksum and the encrypted part of the ticket in the format of hashcat mode 13100.' },
  { id: 1, tag: '02', title: 'A guess becomes a key', story: 'A key is cut from the first idea and does not fit.', technical: 'RC4 key = MD4 of the password in UTF-16, without salt. The decrypted data gives a wrong checksum.' },
  { id: 2, tag: '03', title: 'The next guess, millions of times', story: 'Key after key is tried. Nobody counts the failures.', technical: 'One RTX 4090 tests 3,478 million guesses per second in mode 13100. No packet goes to CORP-DC01.' },
  { id: 3, tag: '04', title: 'One guess gives the right checksum', story: 'One key turns, and the padlock is open.', technical: 'Winter2024!SQL is the password of svc_sql_prod. The company still has no log line about it.' },
];

const CAMERAS = [
  { id: 'BOTH SIDES', transform: 'scale(1)' },
  { id: 'GUESSES', transform: 'scale(1.35) translate(12%, 4%)' },
  { id: 'COMPANY', transform: 'scale(1.35) translate(-13%, 0%)' },
];

export function KerbStep3HashcatCrackClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.guess'), { x: 0, y: 0, autoAlpha: 0 });
    gsap.set(q('.verdict, .count, .found, .file-lit'), { autoAlpha: 0 });
    gsap.set(q('.machine'), { attr: { stroke: INK.line } });
    const run = (i: number, at: string) => {
      const g = q(`.guess-${i}`);
      tl.to(g, { autoAlpha: 1, duration: 0.3 }, at);
      tl.to(g, { y: 118, duration: clipPace.repeat }, `${at}+=0.5`);
      tl.to(q('.machine-key'), { attr: { stroke: INK.orange }, duration: 0.3 }, `${at}+=1.3`);
      tl.to(g, { y: 236, duration: clipPace.repeat }, `${at}+=1.9`);
      tl.to(q('.machine-key'), { attr: { stroke: INK.line }, duration: 0.3 }, `${at}+=2.4`);
      tl.to(q(`.verdict-${i}`), { autoAlpha: 1, duration: 0.3 }, `${at}+=3`);
    };

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.to(q('.file-lit'), { autoAlpha: 1, duration: 0.6 }, 'beat0+=0.8');
    tl.to({}, { duration: clipPace.teach });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    run(0, 'beat1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.set(q('.guess-0, .verdict-0'), { autoAlpha: 0 }, 'beat2');
    run(1, 'beat2');
    tl.to(q('.count'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.set(q('.guess-1, .verdict-1'), { autoAlpha: 0 }, 'beat3');
    run(2, 'beat3');
    tl.to(q('.found'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=3.4');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-kerb-step3" stageLabel="STEP #3" mitreId="T1110.002" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="Password guesses are tested offline against the saved ticket until one fits">
        <FilmBackdrop prefix="kb3" />
        <Panel at={[40, 44, 720, 540]} colour={INK.red}>
          <T x={20} y={34} fill={INK.red} fontWeight={700}>computer of the attacker</T>
          <T x={700} y={34} textAnchor="end" fill={INK.dim}>hashcat -m 13100</T>
        </Panel>
        <T x={70} y={140} fill={INK.dim}>1  guess</T>
        <rect className="machine machine-key" x={250} y={222} width={270} height={68} rx={10} fill="#1a2440" stroke={INK.line} strokeWidth={2.6} />
        <T x={70} y={250} fill={INK.dim}>2  make key</T>
        <T x={70} y={274} size={15.5} fill={INK.dim}>MD4, no salt</T>
        <rect className="machine" x={250} y={340} width={270} height={68} rx={10} fill="#1a2440" stroke={INK.line} strokeWidth={2.6} />
        <T x={70} y={368} fill={INK.dim}>3  open ticket</T>
        <T x={70} y={392} size={15.5} fill={INK.dim}>check checksum</T>
        <path d="M385 164 V216 M385 292 V334" stroke={INK.line} strokeWidth={2.4} />
        {GUESSES.map((g, i) => (
          <g key={g.word}>
            <g className={`guess guess-${i}`}>
              <rect x={266} y={114} width={238} height={48} rx={8} fill={g.ok ? '#7c2d12' : '#1e293b'} stroke={g.ok ? INK.orange : INK.sky} strokeWidth={2.4} />
              <T x={385} y={145} textAnchor="middle" fontWeight={700}>{g.word}</T>
            </g>
            <T className={`verdict verdict-${i}`} x={544} y={381} fill={g.ok ? INK.green : INK.red} fontWeight={700}>{g.ok ? 'checksum fits' : 'wrong checksum'}</T>
          </g>
        ))}
        <rect x={60} y={446} width={680} height={56} rx={9} fill="#1e293b" stroke={INK.line} strokeWidth={2} />
        <rect className="file-lit" x={60} y={446} width={680} height={56} rx={9} fill="none" stroke={INK.orange} strokeWidth={3} />
        <T x={76} y={480} size={15.5}>roast.txt  $krb5tgs$23$*svc_sql_prod$corp.local$MSSQLSvc/…</T>
        <T className="count" x={76} y={548} fill={INK.sky}>3,478 million guesses per second</T>
        <T className="found" x={724} y={548} textAnchor="end" fill={INK.orange} fontWeight={700}>password found</T>

        <line x1={790} y1={60} x2={790} y2={580} stroke={INK.dim} strokeWidth={2} strokeDasharray="7 8" />
        <Panel at={[820, 44, 340, 540]} colour={INK.sky}>
          <T x={20} y={34} fill={INK.sky} fontWeight={700}>company</T>
          <T x={20} y={88}>CORP-DC01</T>
          <T x={20} y={150} fill={INK.dim}>failed logon, 4625</T>
          <T x={318} y={150} textAnchor="end" fontWeight={700}>0</T>
          <T x={20} y={196} fill={INK.dim}>locked accounts</T>
          <T x={318} y={196} textAnchor="end" fontWeight={700}>0</T>
          <T x={20} y={242} fill={INK.dim}>packets received</T>
          <T x={318} y={242} textAnchor="end" fontWeight={700}>0</T>
          <T x={20} y={330} size={15.5} fill={INK.dim}>The last trace is event</T>
          <T x={20} y={354} size={15.5} fill={INK.dim}>4769 of step 2.</T>
        </Panel>
      </svg>
    </AnimeClipStage>
  );
}
