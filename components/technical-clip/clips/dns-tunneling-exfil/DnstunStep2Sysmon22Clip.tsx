'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** Two programs ask the same resolver. Only one of them passes the place where event 22 is recorded. */

const BEATS = [
  { id: 0, tag: '01', title: 'A normal program asks Windows', story: 'The ordinary way leads past a desk where every question is counted.', technical: 'OUTLOOK.EXE calls DnsQuery in dnsapi.dll. Sysmon receives the name from there and writes event 22.' },
  { id: 1, tag: '02', title: 'The tunnel client builds its own packet', story: 'The other program knows the way and walks past the desk.', technical: 'dnscat2.exe calls sendto() on its own UDP socket. DnsQuery is not used, so event 22 has no entry.' },
  { id: 2, tag: '03', title: 'Event 3 sees the connection', story: 'A second guard notes who left and through which door, but not the question.', technical: 'Event 3 names PID 6120 and UDP port 53. It does not contain the name. It is disabled by default.' },
  { id: 3, tag: '04', title: 'The network log has both names', story: 'At the tray both cards can be counted.', technical: 'Zeek dns.log lists both questions. A name without event 22 comes from a program with its own DNS code.' },
];
const CAMERAS = [
  { id: 'BOTH WAYS', transform: 'scale(1)' },
  { id: 'WINDOWS', transform: 'scale(1.4) translate(8%, 12%)' },
  { id: 'LOGS', transform: 'scale(1.35) translate(2%, -13%)' },
];

export function DnstunStep2Sysmon22Clip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.ok, .bad, .e22, .none, .e3, .z1, .z2, .tap'), { autoAlpha: 0 });
    gsap.set(q('.ok'), { x: 0 });
    gsap.set(q('.bad'), { x: 0 });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.to(q('.ok'), { autoAlpha: 1, duration: 0.4 }, 'beat0+=0.3');
    tl.to(q('.ok'), { x: 370, duration: clipPace.travel }, 'beat0+=0.8');
    tl.to(q('.tap'), { autoAlpha: 1, duration: 0.5 }, 'beat0+=2.1');
    tl.to(q('.e22'), { autoAlpha: 1, duration: 0.6 }, 'beat0+=2.6');
    tl.to(q('.ok'), { x: 770, duration: clipPace.travel }, 'beat0+=3.5');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.bad'), { autoAlpha: 1, duration: 0.4 }, 'beat1+=0.2');
    tl.to(q('.bad'), { x: 770, duration: clipPace.teach + 0.6 }, 'beat1+=0.7');
    tl.to(q('.none'), { autoAlpha: 1, duration: 0.6 }, 'beat1+=3.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.e3'), { autoAlpha: 1, duration: 0.7 }, 'beat2+=0.4');
    tl.to({}, { duration: clipPace.teach + clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.z1'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=0.3');
    tl.to(q('.z2'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=1.3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-dnstun-step2" stageLabel="STEP #2" mitreId="T1071.004" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="OUTLOOK.EXE passes the Windows DNS functions and event 22, dnscat2.exe goes past them to the same resolver">
        <FilmBackdrop prefix="dt2" />
        <T x={40} y={42} fill={INK.sky} fontWeight={700}>WKSTN-FIN-14</T>
        <Panel x={40} y={64} w={220} h={84} title="OUTLOOK.EXE" sub="PID 7764" stroke={INK.green} />
        <Panel x={40} y={262} w={220} h={84} title="dnscat2.exe" sub="PID 6120" stroke={INK.red} />
        <Panel x={420} y={64} w={300} h={84} title="dnsapi.dll" sub="DnsQuery functions" stroke={INK.sky} />
        <rect x={960} y={64} width={200} height={282} rx={10} fill="#0b2540" stroke={INK.amber} strokeWidth={2.4} />
        <T x={1060} y={98} textAnchor="middle" fontWeight={700}>DNS-INT-01</T>
        <T x={1060} y={124} textAnchor="middle" size={16} fill={INK.dim}>10.10.2.53:53</T>
        <line x1={264} y1={184} x2={950} y2={184} stroke={INK.line} strokeWidth={2} strokeDasharray="5 8" />
        <line x1={264} y1={304} x2={950} y2={304} stroke={INK.line} strokeWidth={2} strokeDasharray="5 8" />
        <T x={420} y={262} size={16} fill={INK.dim}>own packet, sendto(), no Windows DNS function</T>

        <g className="ok">
          <rect x={74} y={164} width={176} height={40} rx={8} fill="#0b3b24" stroke={INK.green} strokeWidth={2.2} />
          <T x={162} y={190} textAnchor="middle" size={16}>mail.corp…</T>
        </g>
        <g className="bad">
          <rect x={74} y={364} width={176} height={40} rx={8} fill="#4c0f1f" stroke={INK.red} strokeWidth={2.2} transform="translate(0 -80)" />
          <T x={162} y={310} textAnchor="middle" size={16}>1d52037c1e…</T>
        </g>
        <g className="tap">
          <line x1={680} y1={150} x2={680} y2={222} stroke={INK.sky} strokeWidth={3} strokeDasharray="4 5" />
          <T x={696} y={222} size={16} fill={INK.sky}>copy to Sysmon</T>
        </g>

        <Panel x={40} y={400} w={540} h={112} title="Sysmon event 22 (DNS query)" stroke={INK.sky}>
          <g className="e22"><T x={56} y={462} size={16} fill={INK.green}>7764 OUTLOOK.EXE  mail.corp.example</T></g>
          <g className="none"><T x={56} y={492} size={16} fill={INK.red}>no entry for PID 6120</T></g>
        </Panel>
        <Panel x={620} y={400} w={540} h={112} title="Sysmon event 3 (network connection)" stroke={INK.sky}>
          <g className="e3">
            <T x={636} y={462} size={16} fill={INK.red}>6120 dnscat2.exe  udp → 10.10.2.53:53</T>
            <T x={636} y={492} size={16} fill={INK.dim}>process and port, but no name</T>
          </g>
        </Panel>
        <Panel x={40} y={528} w={1120} h={96} title="Zeek dns.log (in front of the resolver)" stroke={INK.amber}>
          <g className="z1"><T x={56} y={584} size={16} fill={INK.green}>10.10.44.14  A    mail.corp.example</T></g>
          <g className="z2"><T x={56} y={610} size={16} fill={INK.red}>10.10.44.14  TXT  1d52037c1e00000000352d6c864f72082ed72aab….cdn-status.example</T></g>
        </Panel>
      </svg>
    </AnimeClipStage>
  );
}
