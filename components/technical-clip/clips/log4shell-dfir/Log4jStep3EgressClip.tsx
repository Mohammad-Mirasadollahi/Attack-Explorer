'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, T } from './parts';

/** Three arrows cross the border between inside and outside: question, answer, download. */

const BEATS = [
  {
    id: 0,
    tag: '01',
    title: 'The question leaves the company',
    story: 'The server inside asks a stranger outside for an object. Nobody outside had to break in.',
    technical: 'PID 4418 opens the LDAP connection itself and searches for the object a on port 1389.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The answer names a file and the place where it lies',
    story: 'The answer is not the object. It is a note that says what to fetch and where.',
    technical: 'LDAP answer: class name Job, javaCodeBase http://198.51.100.42:8888/',
  },
  {
    id: 2,
    tag: '03',
    title: 'Java fetches the file and loads it into its own process',
    story: 'The server fetches the foreign part and builds it into itself.',
    technical: 'GET /Job.class with User-Agent Java/1.8.0_181. From 8u191 on, Java refuses this by default.',
  },
  {
    id: 3,
    tag: '04',
    title: 'The loaded code starts a shell',
    story: 'The foreign part opens a command line with the rights of the service. The host log writes it down.',
    technical: 'execve("/bin/sh", "-c", "id"): PID 5102, parent 4418, UID 1001. No password was needed.',
  },
];

const CAMERAS = [
  { id: 'BOTH SIDES', transform: 'scale(1)' },
  { id: 'BORDER', transform: 'scale(1.35) translate(-3%, 12%)' },
  { id: 'INSIDE', transform: 'scale(1.35) translate(13%, -10%)' },
];

const ROWS = { ask: 112, answer: 196, get: 300, file: 356 } as const;

function Crossing({ name, y, left, colour, marker, children }: { name: string; y: number; left: boolean; colour: string; marker: string; children: string }) {
  return (
    <g>
      <line className={`path ${name}`} x1={left ? 846 : 384} y1={y} x2={left ? 384 : 846} y2={y} stroke={colour} strokeWidth={4} markerEnd={`url(#l4s3-arrow-${marker})`} />
      <T className={`word ${name}-word`} x={left ? 830 : 400} y={y - 12} textAnchor={left ? 'end' : 'start'}>{children}</T>
    </g>
  );
}

export function Log4jStep3EgressClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.path'), { autoAlpha: 0 });
    gsap.set(q('.ask, .get'), { attr: { x2: 392 } });
    gsap.set(q('.answer, .file'), { attr: { x2: 838 } });
    gsap.set(q('.word, .answer-card, .shell, .audit, .slot-note'), { autoAlpha: 0 });
    gsap.set(q('.job'), { x: 0, y: 0, autoAlpha: 1 });
    gsap.set(q('.shell'), { y: -60 });
    gsap.set(q('.port-lit'), { autoAlpha: 0 });

    const cross = (name: string, at: string, dur: number = clipPace.travel) => {
      const end = name === 'ask' || name === 'get' ? 846 : 384;
      tl.set(q(`.${name}`), { autoAlpha: 1 }, at);
      tl.to(q(`.${name}-word`), { autoAlpha: 1, duration: 0.4 }, at);
      tl.to(q(`.${name}`), { attr: { x2: end }, duration: dur }, at);
    };

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    cross('ask', 'beat0+=0.5', clipPace.teach);
    tl.to(q('.port-1389'), { autoAlpha: 1, duration: 0.4 }, 'beat0+=2.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    cross('answer', 'beat1+=0.1', clipPace.teach);
    tl.to(q('.answer-card'), { autoAlpha: 1, duration: 0.6 }, 'beat1+=1.8');
    tl.to({}, { duration: clipPace.hold + 0.6 });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    cross('get', 'beat2+=0.1');
    tl.to(q('.port-8888'), { autoAlpha: 1, duration: 0.4 }, 'beat2+=1.2');
    cross('file', 'beat2+=1.7', clipPace.teach);
    tl.to(q('.job'), { x: -792, duration: clipPace.teach }, 'beat2+=1.8');
    tl.to(q('.job'), { y: 34, duration: 0.7 }, 'beat2+=3.6');
    tl.to(q('.slot-note'), { autoAlpha: 1, duration: 0.4 }, 'beat2+=4.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.shell'), { autoAlpha: 1, y: 0, duration: clipPace.teach }, 'beat3');
    tl.to(q('.audit'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=2.1');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-log4j-step3" stageLabel="STEP #3" mitreId="T1059.004" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="LDAP question, answer and class download cross the company border, then java starts a shell">
        <FilmBackdrop prefix="l4s3" />
        <line x1={616} y1={30} x2={616} y2={440} stroke={INK.dim} strokeWidth={3} strokeDasharray="8 8" />
        <T x={602} y={48} textAnchor="end" fill={INK.sky} fontWeight={700}>COMPANY</T>
        <T x={630} y={48} fill={INK.red} fontWeight={700}>INTERNET</T>

        <rect x={40} y={70} width={336} height={376} rx={16} fill={INK.panel} stroke={INK.sky} strokeWidth={2.6} />
        <T x={60} y={102} fill={INK.sky} fontWeight={700}>java PID 4418</T>
        <T x={60} y={128} fill={INK.dim}>10.20.40.22, Java 8u181</T>
        <rect x={60} y={364} width={296} height={66} rx={10} fill="none" stroke={INK.line} strokeWidth={2} strokeDasharray="7 6" />
        <T className="slot-note" x={214} y={404} size={16} fill={INK.red} fontWeight={700}>now runs here</T>

        <rect x={856} y={70} width={304} height={162} rx={16} fill="#2b0d16" stroke={INK.line} strokeWidth={2} />
        <rect className="port-lit port-1389" x={856} y={70} width={304} height={162} rx={16} fill="none" stroke={INK.red} strokeWidth={3} />
        <T x={876} y={104} fill={INK.red} fontWeight={700}>198.51.100.42</T>
        <T x={876} y={132}>LDAP server</T>
        <T x={876} y={158} fill={INK.dim}>port 1389</T>
        <rect x={856} y={262} width={304} height={184} rx={16} fill="#2b0d16" stroke={INK.line} strokeWidth={2} />
        <rect className="port-lit port-8888" x={856} y={262} width={304} height={184} rx={16} fill="none" stroke={INK.red} strokeWidth={3} />
        <T x={1010} y={294}>HTTP server</T>
        <T x={1010} y={320} fill={INK.dim}>port 8888</T>

        <Crossing name="ask" y={ROWS.ask} left={false} colour={INK.sky} marker="cyan">object a?</Crossing>
        <Crossing name="answer" y={ROWS.answer} left colour={INK.red} marker="rose">class Job</Crossing>
        <Crossing name="get" y={ROWS.get} left={false} colour={INK.sky} marker="cyan">GET /Job.class</Crossing>
        <Crossing name="file" y={ROWS.file} left colour={INK.red} marker="rose">200, 1274 bytes</Crossing>

        <g className="answer-card">
          <rect x={60} y={150} width={296} height={104} rx={10} fill="#2b0d16" stroke={INK.red} strokeWidth={2} />
          <T x={74} y={178} size={16} fill={INK.dim}>javaCodeBase</T>
          <T x={74} y={202} size={16}>http://198.51.100.42:8888/</T>
          <T x={74} y={234} size={16}>{'class name  '}<tspan fill={INK.red} fontWeight={700}>Job</tspan></T>
        </g>
        <g className="job">
          <rect x={870} y={342} width={118} height={42} rx={8} fill="#7f1d2d" stroke={INK.red} strokeWidth={2.4} />
          <T x={929} y={369} textAnchor="middle" size={16} fontWeight={700}>Job.class</T>
        </g>

        <g className="shell">
          <line x1={208} y1={448} x2={208} y2={484} stroke={INK.red} strokeWidth={4} markerEnd="url(#l4s3-arrow-rose)" />
          <rect x={40} y={490} width={336} height={92} rx={12} fill="#2b0d16" stroke={INK.red} strokeWidth={3} />
          <T x={60} y={526} fontWeight={700}>/bin/sh -c id</T>
          <T x={60} y={556} fill={INK.dim}>PID 5102, UID 1001</T>
        </g>
        <g className="audit">
          <rect x={430} y={490} width={730} height={92} rx={12} fill="#07231a" stroke={INK.green} strokeWidth={2} />
          <T x={450} y={522} size={16} fill={INK.green} fontWeight={700}>auditd on APP-JVM-01</T>
          <T x={450} y={554} size={16}>{'type=SYSCALL syscall=59 '}<tspan fill={INK.amber} fontWeight={700}>ppid=4418</tspan>{' pid=5102 uid=1001 comm="sh"'}</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
