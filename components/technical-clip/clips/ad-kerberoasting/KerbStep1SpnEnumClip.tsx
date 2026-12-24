'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** A question goes to the directory, a reading line passes every account, and two rows come back. */

const ROWS = [
  { name: 'a.novak', type: 'user', spn: '' },
  { name: 'svc_sql_prod', type: 'user', spn: 'MSSQLSvc/FIN-SQL01…:1433' },
  { name: 'j.miller', type: 'user', spn: '' },
  { name: 'FIN-SQL01$', type: 'computer', spn: 'HOST/FIN-SQL01' },
  { name: 'svc_backup_adm', type: 'user', spn: 'backup/BKP-02…' },
  { name: 'm.ortiz', type: 'user', spn: '' },
] as const;
const ROW = 50;
const FIRST = 172;
const HITS = [1, 4];

const BEATS = [
  { id: 0, tag: '01', title: 'An ordinary user asks a question', story: 'Everybody in the house may ask who works for a service.', technical: 'Rubeus.exe, PID 4188, sends an LDAP search to port 389 of CORP-DC01. The session of j.miller is enough.' },
  { id: 1, tag: '02', title: 'The directory tests every account', story: 'Card after card is read. Only a card with both features counts.', technical: 'samAccountType=805306368 means user account. servicePrincipalName=* means that a service name exists.' },
  { id: 2, tag: '03', title: 'Computers do not match', story: 'A machine has service names too, but nobody can guess its long password.', technical: 'FIN-SQL01$ has another account type. Windows gives computers long random passwords.' },
  { id: 3, tag: '04', title: 'Two accounts come back', story: 'Two names are left. The answer does not say that one of them is a trap.', technical: 'Result: svc_sql_prod and svc_backup_adm. The second one is the decoy of the defenders.' },
];

const CAMERAS = [
  { id: 'BOTH SIDES', transform: 'scale(1)' },
  { id: 'QUESTION', transform: 'scale(1.35) translate(12%, 6%)' },
  { id: 'ACCOUNTS', transform: 'scale(1.3) translate(-11%, 0%)' },
];

export function KerbStep1SpnEnumClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.ask, .reply'), { attr: { x2: 442 } });
    gsap.set(q('.reply'), { attr: { x2: 548 } });
    gsap.set(q('.ask, .reply, .reader, .hit, .miss, .back, .result'), { autoAlpha: 0 });
    gsap.set(q('.reader'), { y: 0 });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.set(q('.ask'), { autoAlpha: 1 }, 'beat0+=0.8');
    tl.to(q('.ask'), { attr: { x2: 546 }, duration: clipPace.travel }, 'beat0+=0.8');
    tl.to({}, { duration: clipPace.hold + 0.6 });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.reader'), { autoAlpha: 1, duration: 0.4 }, 'beat1');
    [1, 2].forEach((r) => tl.to(q('.reader'), { y: r * ROW, duration: 0.7 }, `beat1+=${0.8 + (r - 1) * 1.4}`));
    tl.to(q('.hit-1'), { autoAlpha: 1, duration: 0.4 }, 'beat1+=1.6');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.reader'), { y: 3 * ROW, duration: 0.7 }, 'beat2');
    tl.to(q('.miss'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=0.8');
    tl.to({}, { duration: clipPace.teach });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.reader'), { y: 4 * ROW, duration: 0.7 }, 'beat3');
    tl.to(q('.hit-4'), { autoAlpha: 1, duration: 0.4 }, 'beat3+=0.8');
    tl.to(q('.reader'), { y: 5 * ROW, duration: 0.7 }, 'beat3+=1.5');
    tl.set(q('.reply'), { autoAlpha: 1 }, 'beat3+=2.4');
    tl.to(q('.reply'), { attr: { x2: 446 }, duration: clipPace.travel }, 'beat3+=2.4');
    tl.to(q('.result'), { autoAlpha: 1, duration: 0.6, stagger: 0.5 }, 'beat3+=3.5');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-kerb-step1" stageLabel="STEP #1" mitreId="T1558.003" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="An LDAP search finds two user accounts with a service name">
        <FilmBackdrop prefix="kb1" />
        <Panel at={[40, 60, 390, 250]} colour={INK.orange}>
          <T x={20} y={36} fill={INK.orange} fontWeight={700}>Rubeus.exe, PID 4188</T>
          <T x={20} y={64} fill={INK.dim}>WKS-OPS-12, user j.miller</T>
          <T x={20} y={112} fill={INK.dim}>search filter</T>
          <T x={20} y={144}>(samAccountType=805306368)</T>
          <T x={20} y={174}>(servicePrincipalName=*)</T>
          <T x={20} y={222} size={15.5} fill={INK.dim}>shortened</T>
        </Panel>
        <line className="ask" x1={442} y1={196} x2={546} y2={196} stroke={INK.sky} strokeWidth={4} markerEnd="url(#kb1-arrow-cyan)" />
        <T x={496} y={176} textAnchor="middle" fill={INK.sky}>LDAP 389</T>
        <line className="reply" x1={548} y1={446} x2={446} y2={446} stroke={INK.red} strokeWidth={4} markerEnd="url(#kb1-arrow-rose)" />

        <Panel at={[560, 60, 600, 430]} colour={INK.sky}>
          <T x={20} y={36} fill={INK.sky} fontWeight={700}>CORP-DC01, directory</T>
          <T x={20} y={84} size={15.5} fill={INK.dim}>account</T>
          <T x={210} y={84} size={15.5} fill={INK.dim}>type</T>
          <T x={320} y={84} size={15.5} fill={INK.dim}>service name</T>
        </Panel>
        {ROWS.map((r, i) => (
          <g key={r.name} transform={`translate(572 ${FIRST - 12 + i * ROW})`}>
            <rect width={576} height={ROW - 8} rx={7} fill="#1e293b" stroke={INK.line} strokeWidth={1.4} />
            {HITS.includes(i) ? <rect className={`hit hit-${i}`} width={576} height={ROW - 8} rx={7} fill="#7c2d12" fillOpacity={0.55} stroke={INK.orange} strokeWidth={2.4} /> : null}
            <T x={10} y={27} fontWeight={700}>{r.name}</T>
            <T x={200} y={27}>{r.type}</T>
            <T x={308} y={27}>{r.spn || '-'}</T>
          </g>
        ))}
        <rect className="reader" x={566} y={FIRST - 18} width={588} height={ROW + 4} rx={9} fill="none" stroke={INK.sky} strokeWidth={3.4} />
        <T className="miss" x={572} y={526} fill={INK.dim}>FIN-SQL01$ is a computer, so the first condition is not true</T>

        <Panel at={[40, 380, 390, 130]} colour={INK.red}>
          <T x={20} y={34} fill={INK.red} fontWeight={700}>result</T>
          <T className="result" x={20} y={72}>svc_sql_prod</T>
          <T className="result" x={20} y={104}>svc_backup_adm</T>
        </Panel>
      </svg>
    </AnimeClipStage>
  );
}
