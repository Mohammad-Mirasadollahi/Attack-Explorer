'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { CDN_NAME, DATA_NAME, DATA_PLAIN, FILE_START, dataPart, entropy } from '@/modules/scenarios/dns-tunneling-exfil/samples';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';
import { INK, Panel, T } from './parts';

/** Left the memory of the client, right the recorded name. The bars are calculated from the texts that are shown. */

const HEX = dataPart(DATA_NAME);
const ROWS = [
  { name: 'file in memory', value: entropy(FILE_START), color: INK.green },
  { name: 'tunnel labels', value: entropy(HEX), color: INK.red },
  { name: 'delivery network', value: entropy(CDN_NAME), color: INK.sky },
] as const;
const SCALE = 120;
const f = (n: number) => n.toFixed(2);

const BEATS = [
  { id: 0, tag: '01', title: 'The recorded name cannot be read', story: 'The caught card shows only bars.', technical: 'Only the first 13 bytes are readable: header, signature and counter. The rest needs the key.' },
  { id: 1, tag: '02', title: 'The memory holds the plain file', story: 'In the box of the helper lies the whole drawing.', technical: 'outgoing_buffer in PID 6120 keeps the file until the session ends, also the pieces that were already sent.' },
  { id: 2, tag: '03', title: 'Entropy alone is a weak sign', story: 'The even look of the bars proves little. Other honest cards look the same.', technical: `Hexadecimal text can never exceed 4 bits per character. Here it is ${f(ROWS[1].value)}, and an ordinary name reaches ${f(ROWS[2].value)}.` },
  { id: 3, tag: '04', title: 'The key joins both sides', story: 'The violet glass turns the bars back into the drawing.', technical: 'my_write_key from encryptor_t and the readable counter decrypt the packet. The result is the same as in memory: 8 bytes of command header, then the file.' },
];
const CAMERAS = [
  { id: 'BOTH SIDES', transform: 'scale(1)' },
  { id: 'MEMORY', transform: 'scale(1.4) translate(14%, 13%)' },
  { id: 'BARS', transform: 'scale(1.4) translate(8%, -12%)' },
];
/** Bytes that are no visible characters appear as dots, as in every memory viewer. */
const printable = (s: string) => s.replace(/[^ -~]/g, '.');
/** The 16 bytes of one line of a memory view. */
const dump = (from: number) => {
  const part = DATA_PLAIN.slice(from, from + 16);
  return { hex: [...part].map((c) => c.charCodeAt(0).toString(16).padStart(2, '0').toUpperCase()).join(' '), text: printable(part) };
};

export function DnstunMemoryEntropyDiffClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    gsap.set(q('.row, .bars, .key, .plain'), { autoAlpha: 0 });
    gsap.set(q('.cipher'), { autoAlpha: 1 });
    gsap.set(q('.bar'), { attr: { width: 0 } });

    tl.addLabel('beat0', 0).call(() => setBeat(0), [], 'beat0');
    tl.from(q('.cipher'), { autoAlpha: 0, duration: clipPace.teach }, 'beat0+=0.4');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    [0, 1, 2, 3].forEach((i) => tl.to(q(`.row-${i}`), { autoAlpha: 1, duration: 0.5 }, `beat1+=${0.3 + i * 0.6}`));
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.bars'), { autoAlpha: 1, duration: 0.4 }, 'beat2+=0.2');
    ROWS.forEach((r, i) => tl.to(q(`.bar-${i}`), { attr: { width: r.value * SCALE }, duration: clipPace.repeat }, `beat2+=${0.7 + i * 1.1}`));
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.key'), { autoAlpha: 1, duration: 0.6 }, 'beat3+=0.3');
    tl.to(q('.cipher'), { autoAlpha: 0, duration: 0.6 }, 'beat3+=1.6');
    tl.to(q('.plain'), { autoAlpha: 1, duration: 0.7 }, 'beat3+=2.2');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage testId="technical-clip-dnstun-memory" stageLabel="MEMORY" mitreId="T1041" beats={BEATS} cameras={CAMERAS} build={build}>
      <svg viewBox="0 0 1200 640" className="block h-full w-full" role="img" aria-label="Plain file text in the memory of PID 6120 beside the encrypted DNS name, with their entropy">
        <FilmBackdrop prefix="dtm" />
        <Panel x={30} y={28} w={690} h={210} title="memory of dnscat2.exe, PID 6120" sub="outgoing_buffer, from 0x000000000295A040" stroke={INK.green}>
          {[0, 1, 2, 3].map((i) => {
            const d = dump(i * 16);
            return (
              <g key={i} className={`row row-${i}`}>
                <T x={46} y={124 + i * 31} size={16}>{d.hex}</T>
                <T x={536} y={124 + i * 31} size={16} fill={INK.green}>{d.text}</T>
              </g>
            );
          })}
        </Panel>
        <Panel x={750} y={28} w={420} h={210} title="recorded name (Zeek dns.log)" sub="206 characters, first 128 shown" stroke={INK.red}>
          <g className="cipher">
            {[0, 1, 2, 3].map((i) => <T key={i} x={766} y={124 + i * 31} size={16} fill={INK.red}>{HEX.slice(i * 32, i * 32 + 32)}</T>)}
          </g>
          <g className="plain">
            {[0, 1, 2, 3].map((i) => <T key={i} x={766} y={124 + i * 31} size={16} fill={INK.green}>{printable(DATA_PLAIN.slice(i * 22, i * 22 + 22))}</T>)}
          </g>
        </Panel>

        <g className="bars">
          <T x={30} y={290} fontWeight={700}>entropy in bits per character</T>
          {ROWS.map((r, i) => (
            <g key={r.name}>
              <T x={30} y={340 + i * 48} size={16} fill={INK.dim}>{r.name}</T>
              <rect className={`bar bar-${i}`} x={210} y={318 + i * 48} width={0} height={32} rx={5} fill={r.color} fillOpacity={0.55} />
              <T x={224} y={340 + i * 48} fontWeight={700}>{f(r.value)}</T>
            </g>
          ))}
          <line x1={210 + 4 * SCALE} y1={306} x2={210 + 4 * SCALE} y2={456} stroke={INK.amber} strokeWidth={2.4} strokeDasharray="7 6" />
          <T x={840} y={340} size={16} fill={INK.amber}>dashed line: 4.00, the most</T>
          <T x={840} y={364} size={16} fill={INK.amber}>that hex text can reach</T>
          <T x={840} y={412} size={16} fill={INK.dim}>better signs: length,</T>
          <T x={840} y={436} size={16} fill={INK.dim}>number of different names</T>
        </g>

        <g className="key">
          <rect x={30} y={490} width={1140} height={112} rx={10} fill="#1d1440" stroke={INK.violet} strokeWidth={2.4} />
          <T x={48} y={522} fontWeight={700} fill={INK.violet}>encryptor_t.my_write_key (32 bytes, the first 16 shown, invented)</T>
          <T x={48} y={552}>B1 4E 07 9C D2 65 3A F8 11 C9 7E 50 A4 2B E6 83</T>
          <T x={48} y={582} size={16} fill={INK.dim}>key + counter from the packet → the recorded name becomes readable</T>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
