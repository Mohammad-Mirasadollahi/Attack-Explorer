'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** A search window runs over three rows of memory. Two rows contain the interface UUID, the third one contains readable text. */

const UUID = '35 42 51 E3 06 4B D1 11 AB 04 00 C0 4F C2 DC D2'.split(' ');
const TEXT = '48 00 61 00 73 00 68 00 20 00 4E 00 54 00 4C 00'.split(' ');

const BEATS = [
  { id: 0, tag: '01', title: 'Search for the 16 bytes of the interface', story: 'The examiner takes a template with holes for the pins.', technical: 'The UUID e3514235-4b06-11d1-ab04-00c04fc2dcd2 names drsuapi. In memory its first three parts have the lowest byte first.' },
  { id: 1, tag: '02', title: 'A hit on the domain controller is normal', story: 'The template fits the case of the key office, as expected.', technical: 'lsass.exe, PID 712, offers this interface to other domain controllers.' },
  { id: 2, tag: '03', title: 'A hit on a workstation is a clue', story: 'It also fits the case from the desk. That alone proves nothing.', technical: 'mimikatz.exe, PID 7312, contains the UUID in order to call the interface. Normal tools can contain it too.' },
  { id: 3, tag: '04', title: 'The console text names the copied account', story: 'Under the small lid lies the red copy of the key.', technical: 'conhost.exe, PID 6920, still holds the screen text with the account and the key, while the window is open.' },
];

const CAMERAS = [
  { id: 'THREE MEMORIES', transform: 'scale(1)' },
  { id: 'BYTES', transform: 'scale(1.35) translate(-8%, 4%)' },
  { id: 'CONSOLE', transform: 'scale(1.35) translate(-8%, -13%)' },
];

const CELL = 40;
const X0 = 520;
const ROWS = [
  { y: 176, name: 'lsass.exe, PID 712', host: 'CORP-DC01', at: '0x00007FFB3C2A6E40', bytes: UUID, color: INK.green },
  { y: 300, name: 'mimikatz.exe, PID 7312', host: 'WKS-ADMIN-07', at: '0x00007FF6A1D84C10', bytes: UUID, color: INK.amber },
  { y: 424, name: 'conhost.exe, PID 6920', host: 'WKS-ADMIN-07', at: '0x000001E4B7C31A80', bytes: TEXT, color: INK.red },
] as const;

export function DcsyncMemoryAclDiffClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.result, .letters, .screen'), { autoAlpha: 0 });
    gsap.set(q('.window'), { y: 0, autoAlpha: 1 });
    gsap.set(q('.byte'), { attr: { fill: INK.dim } });
    const light = (row: number, at: string, color: string) => tl.to(q(`.byte-${row}`), { attr: { fill: color }, duration: 0.25, stagger: 0.05 }, at);

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.fromTo(q('.pattern'), { autoAlpha: 0.2 }, { autoAlpha: 1, duration: 0.25, stagger: 0.09 }, 'beat0+=0.4');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.window'), { y: 92, duration: clipPace.travel }, 'beat1+=0.1');
    light(0, 'beat1+=1.3', INK.green);
    tl.to(q('.result-0'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=2.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.window'), { y: 216, duration: clipPace.travel }, 'beat2+=0.1');
    light(1, 'beat2+=1.3', INK.amber);
    tl.to(q('.result-1'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=2.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.window'), { autoAlpha: 0, duration: 0.4 }, 'beat3');
    light(2, 'beat3+=0.4', INK.red);
    tl.to(q('.letters'), { autoAlpha: 1, duration: 0.3, stagger: 0.12 }, 'beat3+=1.3');
    tl.to(q('.result-2'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=2.5');
    tl.to(q('.screen'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-dcsync-memory" stageLabel="MEMORY" mitreId="T1003.006" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="The bytes of the drsuapi interface are found in two processes, and the console text names the copied account">
        <FilmBackdrop prefix="dcsm" />
        <T x={40} y={70} size={19} fontWeight={700} fill={INK.sky}>search pattern: UUID of drsuapi</T>
        <T x={40} y={98} size={16} fill={INK.dim}>e3514235-4b06-11d1-ab04-00c04fc2dcd2</T>
        {UUID.map((b, i) => <T key={i} className="pattern" x={X0 + i * CELL + CELL / 2} y={108} textAnchor="middle" fill={INK.sky} fontWeight={700}>{b}</T>)}
        <rect className="window" x={X0 - 4} y={84} width={CELL * 16 + 8} height={36} rx={8} fill="none" stroke={INK.sky} strokeWidth={3} />

        {ROWS.map((r, k) => (
          <g key={r.name}>
            <T x={40} y={r.y} fontWeight={700}>{r.name}</T>
            <T x={40} y={r.y + 26} size={16} fill={INK.dim}>{r.host}</T>
            <T x={300} y={r.y + 26} size={16} fill={INK.dim}>{r.at}</T>
            <rect x={X0 - 4} y={r.y} width={CELL * 16 + 8} height={36} rx={8} fill={INK.panel} stroke={INK.line} strokeWidth={1.6} />
            {r.bytes.map((b, i) => <T key={i} className={`byte byte-${k}`} x={X0 + i * CELL + CELL / 2} y={r.y + 24} textAnchor="middle">{b}</T>)}
          </g>
        ))}
        <T className="result result-0" x={X0} y={246} fill={INK.green}>expected: this server offers the interface</T>
        <T className="result result-1" x={X0} y={370} fill={INK.amber}>a clue: ask which program this is, and why it is here</T>
        {[...'Hash NTL'].map((c, i) => <T key={i} className="letters" x={X0 + (i * 2 + 1) * CELL} y={488} size={20} textAnchor="middle" fontWeight={700} fill={INK.red}>{c}</T>)}
        <T className="result result-2" x={40} y={488} fill={INK.red}>two bytes per letter</T>
        <g className="screen">
          <Panel x={40} y={524} w={1124} h={82} stroke={INK.red} fill="#2b0d16" />
          <T x={60} y={556}>SAM Username : krbtgt</T>
          <T x={60} y={584}>Hash NTLM: (value left out here)</T>
          <T x={1144} y={584} textAnchor="end" fill={INK.dim}>only on the workstation</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
