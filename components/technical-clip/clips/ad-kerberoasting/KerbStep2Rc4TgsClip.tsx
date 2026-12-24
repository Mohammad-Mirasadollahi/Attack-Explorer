'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** The domain controller builds a ticket out of two parts and locks one of them with the key of the service account. */

const BEATS = [
  { id: 0, tag: '01', title: 'The user asks for a service', story: 'The visitor shows a valid card and names a room.', technical: 'The request names MSSQLSvc/FIN-SQL01.corp.local:1433 and contains the sign-in ticket of j.miller.' },
  { id: 1, tag: '02', title: 'One question is asked, another is not', story: 'The desk checks the card. It does not check whether the visitor may enter the room.', technical: 'CORP-DC01 checks the user. The right to use the database is checked by the service itself.' },
  { id: 2, tag: '03', title: 'The service key locks the ticket', story: 'The padlock of the room closes the box.', technical: 'No own setting at svc_sql_prod: 0x27 applies. The ticket uses RC4 (0x17), the session key AES (0x12).' },
  { id: 3, tag: '04', title: 'The ticket leaves, one log line stays', story: 'The box goes away with the visitor. The desk only writes one line in its book.', technical: 'Event 4769: ServiceName svc_sql_prod, TicketEncryptionType 0x17, IpAddress 10.20.14.44.' },
];

const CAMERAS = [
  { id: 'WHOLE WAY', transform: 'scale(1)' },
  { id: 'CHECKS', transform: 'scale(1.35) translate(-12%, 9%)' },
  { id: 'TICKET', transform: 'scale(1.35) translate(-10%, -9%)' },
];

export function KerbStep2Rc4TgsClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.request'), { x: 0, autoAlpha: 1 });
    gsap.set(q('.yes, .no, .cover, .shut, .event, .saved, .decoy'), { autoAlpha: 0 });
    gsap.set(q('.ticket'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.plain'), { autoAlpha: 1 });
    gsap.set(q('.service-key'), { x: 0, y: 0, autoAlpha: 1 });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.to(q('.request'), { x: 496, duration: clipPace.travel }, 'beat0+=0.8');
    tl.to({}, { duration: clipPace.hold + 0.8 });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.yes'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=0.5');
    tl.to(q('.no'), { autoAlpha: 1, duration: 0.5 }, 'beat1+=1.8');
    tl.to({}, { duration: clipPace.teach });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.ticket'), { autoAlpha: 1, duration: 0.5 }, 'beat2');
    tl.to(q('.service-key'), { x: -92, y: 118, duration: clipPace.travel }, 'beat2+=0.9');
    tl.to(q('.cover'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=2.1');
    tl.to(q('.plain'), { autoAlpha: 0, duration: 0.3 }, 'beat2+=2.2');
    tl.set(q('.service-key'), { autoAlpha: 0 }, 'beat2+=2.6');
    tl.to(q('.shut'), { autoAlpha: 1, duration: 0.4 }, 'beat2+=2.6');
    tl.to({}, { duration: clipPace.teach });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.ticket'), { x: -500, duration: clipPace.travel + 0.4 }, 'beat3');
    tl.to(q('.event'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=1.8');
    tl.to(q('.saved'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=2.6');
    tl.to(q('.decoy'), { autoAlpha: 1, duration: 0.5 }, 'beat3+=3.4');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-kerb-step2" stageLabel="STEP #2" mitreId="T1558.003" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="CORP-DC01 issues a service ticket whose protected part is encrypted with the RC4 key of svc_sql_prod">
        <FilmBackdrop prefix="kb2" />
        <Panel at={[40, 60, 400, 470]} colour={INK.orange}>
          <T x={20} y={36} fill={INK.orange} fontWeight={700}>WKS-OPS-12</T>
          <T x={20} y={62} fill={INK.dim}>user j.miller</T>
          <T className="saved" x={20} y={444} fill={INK.red}>roast.txt: $krb5tgs$23$*…</T>
        </Panel>
        <Panel at={[540, 60, 620, 470]} colour={INK.sky}>
          <T x={20} y={36} fill={INK.sky} fontWeight={700}>CORP-DC01</T>
          <T x={20} y={62} fill={INK.dim}>knows the keys of all accounts</T>
          <T x={310} y={112}>Is the user valid?</T>
          <T className="yes" x={510} y={112} fill={INK.green} fontWeight={700}>yes</T>
          <T x={310} y={146}>May he use it?</T>
          <T className="no" x={510} y={146} fill={INK.red} fontWeight={700}>not asked</T>
        </Panel>
        <g className="request">
          <rect x={60} y={150} width={280} height={80} rx={10} fill="#0c2a3d" stroke={INK.sky} strokeWidth={2.4} />
          <T x={74} y={182}>ticket for MSSQLSvc/</T>
          <T x={74} y={210}>FIN-SQL01…:1433</T>
        </g>
        <g className="ticket">
          <rect x={562} y={300} width={374} height={176} rx={12} fill="#16203a" stroke={INK.text} strokeWidth={2.4} />
          <T x={580} y={328} fontWeight={700}>service ticket</T>
          <T x={920} y={328} textAnchor="end" size={15.5} fill={INK.dim}>svc_sql_prod</T>
          <rect x={578} y={344} width={342} height={114} rx={8} fill="#1e293b" stroke={INK.line} strokeWidth={1.8} />
          <g className="plain">
          <T x={594} y={374} size={15.5}>name j.miller</T>
          <T x={594} y={400} size={15.5}>groups</T>
          <T x={594} y={426} size={15.5}>session key</T>
          </g>
          <rect className="cover" x={578} y={344} width={342} height={114} rx={8} fill="#7c2d12" stroke={INK.orange} strokeWidth={3} />
          <g className="shut">
            <T x={749} y={392} textAnchor="middle" fontWeight={700}>encrypted, type 0x17</T>
            <T x={749} y={424} textAnchor="middle" size={15.5}>key of svc_sql_prod (RC4)</T>
          </g>
        </g>
        <g className="service-key">
          <rect x={860} y={236} width={282} height={44} rx={8} fill="#7c2d12" stroke={INK.orange} strokeWidth={2.4} />
          <T x={1001} y={264} textAnchor="middle" fontWeight={700}>key of svc_sql_prod</T>
        </g>
        <g className="event">
          <rect x={952} y={300} width={196} height={176} rx={10} fill="#07231a" stroke={INK.green} strokeWidth={2.2} />
          <T x={966} y={330} fill={INK.green} fontWeight={700}>Event 4769</T>
          <T x={966} y={364} size={15.5}>svc_sql_prod</T>
          <T x={966} y={392} size={15.5}>type 0x17</T>
          <T x={966} y={420} size={15.5}>10.20.14.44</T>
        </g>
        <T className="decoy" x={600} y={572} textAnchor="middle" fill={INK.dim}>The same request with the decoy svc_backup_adm raises an alarm at once.</T>
      </svg>
    </AnimeClipStage>
  );
}
