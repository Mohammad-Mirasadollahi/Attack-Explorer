'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, KeyGlyph, Panel, T } from './parts';

/** One RPC connection. A question goes to the right, two rights are checked, and a copy of the key comes back. */

const BEATS = [
  { id: 0, tag: '01', title: 'A workstation asks like a domain controller', story: 'The order card rides on the belt into the key office.', technical: 'mimikatz.exe sends DRSGetNCChanges, operation 3 of drsuapi, to 10.20.10.10 port 49668.' },
  { id: 1, tag: '02', title: 'The server checks two rights', story: 'The clerk looks only for the two gold marks.', technical: 'Get-Changes and Get-Changes-All are present for svc_dirsync. The kind of computer is not checked.' },
  { id: 2, tag: '03', title: 'The secret is read and copied', story: 'The master stamp leaves a print and goes back to its place.', technical: 'lsass.exe reads the password data of krbtgt. The file ntds.dit is not copied, and no new process starts.' },
  { id: 3, tag: '04', title: 'The copy leaves, one log line stays', story: 'The belt brings the tile out to the stranger.', technical: 'The answer is encrypted. Zeek still records the operation and the source address 10.20.14.88.' },
];

const CAMERAS = [
  { id: 'BOTH COMPUTERS', transform: 'scale(1)' },
  { id: 'RIGHTS CHECK', transform: 'scale(1.45) translate(-15%, 6%)' },
  { id: 'NETWORK', transform: 'scale(1.4) translate(0%, 8%)' },
];

export function DcsyncStep2DrsrClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.ask'), { x: 0, y: 0, autoAlpha: 1 });
    gsap.set(q('.yes, .zeek, .got, .no-change'), { autoAlpha: 0 });
    gsap.set(q('.copy'), { x: 0, y: 0, autoAlpha: 0 });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.to(q('.ask'), { x: 410, duration: clipPace.teach + 0.5, ease: 'none' }, 'beat0+=0.7');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.check'), { attr: { stroke: INK.amber }, duration: 0.4 }, 'beat1+=0.2');
    tl.to(q('.yes-0'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=0.9');
    tl.to(q('.yes-1'), { autoAlpha: 1, duration: 0.5 }, `beat1+=${0.9 + clipPace.repeat}`);
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.ask'), { autoAlpha: 0, duration: 0.4 }, 'beat2');
    tl.to(q('.store'), { attr: { stroke: INK.amber }, duration: 0.4 }, 'beat2+=0.3');
    tl.set(q('.copy'), { autoAlpha: 1 }, 'beat2+=0.8');
    tl.to(q('.copy'), { x: -150, duration: clipPace.teach }, 'beat2+=0.8');
    tl.to(q('.no-change'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=2.6');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.copy'), { x: -330, y: -165, duration: clipPace.travel }, 'beat3+=0.1');
    tl.to(q('.copy'), { x: -800, duration: clipPace.teach, ease: 'none' }, 'beat3+=1.3');
    tl.to(q('.copy'), { x: -900, y: 25, duration: clipPace.travel }, '>');
    tl.to(q('.got'), { autoAlpha: 1, duration: 0.5 }, '>');
    tl.to(q('.zeek'), { autoAlpha: 1, duration: 0.6 }, '>+=0.2');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-dcsync-step2" stageLabel="STEP #2" mitreId="T1003.006" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="A replication request goes from the workstation to the domain controller, and a copy of the krbtgt key comes back">
        <FilmBackdrop prefix="dcs2" />
        <Panel x={40} y={90} w={300} h={390} stroke={INK.red} />
        <T x={60} y={126} size={19} fontWeight={700} fill={INK.red}>WKS-ADMIN-07</T>
        <T x={60} y={152} fill={INK.dim}>10.20.14.88</T>
        <T x={60} y={196}>mimikatz.exe, 7312</T>
        <T x={60} y={222} fill={INK.dim}>as CORP\svc_dirsync</T>

        <Panel x={760} y={90} w={400} h={390} stroke={INK.sky} />
        <T x={780} y={126} size={19} fontWeight={700} fill={INK.sky}>CORP-DC01</T>
        <T x={1140} y={126} textAnchor="end" fill={INK.dim}>10.20.10.10</T>
        <T x={780} y={152} fill={INK.dim}>lsass.exe, PID 712</T>

        <line x1={344} y1={250} x2={756} y2={250} stroke={INK.line} strokeWidth={34} />
        <line x1={344} y1={250} x2={756} y2={250} stroke="#0b1220" strokeWidth={26} />
        <T x={550} y={216} textAnchor="middle" fill={INK.dim}>RPC, drsuapi, encrypted</T>
        <T x={362} y={300} size={16} fill={INK.dim}>port 50412</T>
        <T x={738} y={300} size={16} textAnchor="end" fill={INK.dim}>port 49668</T>

        <g className="ask">
          <Panel x={346} y={230} w={166} h={40} stroke={INK.red} fill="#3b0f1b" />
          <T x={429} y={256} size={16} textAnchor="middle" fontWeight={700}>op 3: krbtgt?</T>
        </g>

        <Panel className="check" x={930} y={176} w={212} h={128} />
        <T x={944} y={202} size={16} fill={INK.dim}>svc_dirsync has</T>
        {['Get-Changes', 'Get-Changes-All'].map((r, i) => (
          <g key={r}>
            <T x={968} y={238 + i * 38} size={16}>{r}</T>
            <circle cx={952} cy={232 + i * 38} r={8} fill="none" stroke={INK.line} strokeWidth={2} />
            <circle className={`yes yes-${i}`} cx={952} cy={232 + i * 38} r={8} fill={INK.green} />
          </g>
        ))}

        <Panel className="store" x={930} y={330} w={212} h={92} />
        <T x={944} y={356} size={16} fill={INK.dim}>directory: krbtgt</T>
        <g transform="translate(990 392)"><KeyGlyph color={INK.amber} /></g>
        <g className="copy"><g transform="translate(990 392)"><KeyGlyph color={INK.red} /></g></g>
        <T className="no-change" x={780} y={458} size={16} fill={INK.green}>ntds.dit not copied, no new process</T>

        <g className="got">
          <T x={60} y={330} fontWeight={700} fill={INK.red}>krbtgt key received</T>
          <T x={60} y={356} fill={INK.dim}>RID 502</T>
        </g>
        <g className="zeek">
          <Panel x={40} y={516} w={1120} h={88} stroke={INK.green} fill="#07231a" />
          <T x={60} y={548} fill={INK.green} fontWeight={700}>Zeek dce_rpc.log</T>
          <T x={60} y={580}>10.20.14.88:50412 → 10.20.10.10:49668  drsuapi  DRSGetNCChanges</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
