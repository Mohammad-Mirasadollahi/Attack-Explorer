'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';

const FONT = 'ui-monospace, monospace';

const BEATS = [
  {
    id: 0,
    tag: '01',
    title: 'Signed rundll32.exe (PID 5412) loads C:\\Windows\\System32\\comsvcs.dll using ordinal #24',
    story: 'Instead of smuggling outside tools, the insider wheels the bank’s own certified brass vault photographer cart down the floor rails.',
    technical: 'Command: rundll32.exe C:\\Windows\\System32\\comsvcs.dll, #24 684 C:\\Windows\\Temp\\debug.dmp full (bypasses "MiniDump" string filters).',
  },
  {
    id: 1,
    tag: '02',
    title: 'comsvcs.dll calls RtlAdjustPrivilege and twists open OpenProcess(0x1010, FALSE, 684)',
    story: 'Right in front of the circular steel vault door, the photographer widens the brass iris ring for deep X-ray viewing permission.',
    technical: '0x1010 = PROCESS_QUERY_LIMITED_INFORMATION (0x1000) | PROCESS_VM_READ (0x0010), triggering Sysmon Event ID 10 immediately.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Because RunAsPPL is disabled (PPL = 0), the crimson X-ray cone floods lsass.exe credential memory',
    story: 'With no armored blast shield covering Vault #684, the crimson X-ray beam cuts straight through all six golden safety-deposit boxes.',
    technical: 'Exposes lsasrv.dll!LogonSessionList @ 0x00007FF7A8100000 and msv1_0.dll / kerberos.dll @ 0x00007FFAD4200000.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Hunt for rundll32.exe loading comsvcs.dll (#24) AND Sysmon EID 10 GrantedAccess 0x1010 on lsass.exe',
    story: 'Even when preset dial #24 hides the word "MiniDump", the vault guard booth still logs the wide-open X-ray aperture.',
    technical: 'Combine Sysmon EID 1 (comsvcs + #24 or MiniDump) with EID 10 (TargetImage=lsass.exe, GrantedAccess=0x1010).',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CART #24', transform: 'scale(1.25) translate(110px, -16px)' },
  { id: '0x1010 LENS', transform: 'scale(1.28) translate(10px, -18px)' },
  { id: 'VAULT #684', transform: 'scale(1.24) translate(-110px, -18px)' },
];

export function LsassStep2ComsvcsOpenProcessClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.ls2-cart'), { x: -95 });
    tl.set(q('.ls2-iris'), { scale: 0.72, transformOrigin: 'center center' });
    tl.set(q('.ls2-cone'), { opacity: 0, scaleX: 0.25, transformOrigin: 'left center' });
    tl.set(q('.ls2-drawers'), { opacity: 0.42 });
    tl.set(q('.ls2-booth-alert'), { opacity: 0.28 });
    tl.set(q('.ls2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ls2-cart'), { x: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ls2-iris'), { scale: 1.24, duration: 0.6, ease: 'back.out(1.7)' }, 'b1');
    tl.to(q('.ls2-booth-alert'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.ls2-cone'), { opacity: 1, scaleX: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b2');
    tl.to(q('.ls2-drawers'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b2+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.ls2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lsass-step2"
      stageLabel="STEP #2"
      mitreId="T1218.011"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Certified brass vault photographer cart rolling on floor tracks, opening 0x1010 X-ray aperture, and penetrating lsass.exe PID 684 safe-deposit vault"
      >
        <defs>
          <linearGradient id="ls2-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141E30" />
            <stop offset="75%" stopColor="#1E2B42" />
            <stop offset="100%" stopColor="#0D1422" />
          </linearGradient>
          <linearGradient id="ls2-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="ls2-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="ls2-xray" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#E11D48" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FB7185" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="ls2" />

        {/* Armored Bank Vault Hall Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#ls2-wall)" stroke="#334155" strokeWidth="1.8" />
        {/* Marble Floor & Brass Floor Trolley Track */}
        <rect x="26" y="416" width="1148" height="66" rx="4" fill="#232E42" />
        <line x1="60" y1="422" x2="710" y2="422" stroke="#D9A54C" strokeWidth="4" />
        <line x1="60" y1="432" x2="710" y2="432" stroke="#926626" strokeWidth="2.5" />

        {/* Header */}
        <text x="28" y="30" fill="#E2E8F0" fontSize="12" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          SIGNED LOLBIN PROXY · rundll32.exe (PID 5412) + comsvcs.dll, #24 -&gt; OpenProcess(0x1010)
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#FB7185" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SYSMON EID 10 · 0x1010
        </text>

        {/* Top-Center Overhead Sysmon Guard Sensor Strip */}
        <g transform="translate(362, 62)">
          <g className="ls2-booth-alert">
            <rect x="0" y="0" width="352" height="48" rx="8" fill="#2E1065" stroke="#A855F7" strokeWidth="1.8" />
            <circle cx="24" cy="24" r="9" fill="#C084FC" />
            <text x="44" y="21" fill="#F3E8FF" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              GUARD BOOTH WITNESS · SYSMON EID 10
            </text>
            <text x="44" y="38" fill="#E9D5FF" fontSize="9.6" fontFamily={FONT}>
              GrantedAccess: 0x1010 (QUERY_LIMITED | VM_READ)
            </text>
          </g>
        </g>

        {/* LEFT-CENTER: Rolling Certified Brass Vault Photographer Cart */}
        <g transform="translate(152, 134)">
          <g className="ls2-cart">
            {/* Command Line Floating Banner Above Cart */}
            <rect x="-32" y="-12" width="336" height="44" rx="7" fill="#1C140A" stroke="#F59E0B" strokeWidth="1.6" />
            <text x="136" y="7" textAnchor="middle" fill="#FEF08A" fontSize="10.5" fontWeight="800" fontFamily={FONT}>
              rundll32.exe (PID 5412 · Microsoft-Signed)
            </text>
            <text x="136" y="23" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontFamily={FONT}>
              comsvcs.dll, #24 684 C:\Windows\Temp\debug.dmp full
            </text>

            {/* Overhead Crimson X-Ray Flash Dish */}
            <line x1="156" y1="68" x2="156" y2="96" stroke="#D9A54C" strokeWidth="5" />
            <path d="M 138 50 L 176 58 L 176 80 L 138 88 Z" fill="url(#ls2-brass)" stroke="#FEF08A" strokeWidth="1.2" />
            <circle cx="176" cy="69" r="9" fill="#FB7185" />

            {/* Camera Mahogany Rear Body & Brass Trim */}
            <rect x="66" y="96" width="96" height="82" rx="6" fill="#5C2D16" stroke="url(#ls2-brass)" strokeWidth="3.5" />
            {/* Stamped Ordinal #24 Dial */}
            <circle cx="114" cy="136" r="20" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.4" />
            <text x="114" y="140" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="800" fontFamily={FONT}>
              #24
            </text>
            {/* Pleated Dark Bellows */}
            <polygon points="162,104 220,112 220,162 162,170" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <line x1="178" y1="106" x2="178" y2="168" stroke="#0F172A" strokeWidth="3" />
            <line x1="194" y1="108" x2="194" y2="166" stroke="#0F172A" strokeWidth="3" />
            <line x1="210" y1="110" x2="210" y2="164" stroke="#0F172A" strokeWidth="3" />

            {/* Extendable Brass Lens Barrel */}
            <rect x="220" y="114" width="52" height="46" rx="4" fill="url(#ls2-brass)" stroke="#78350F" strokeWidth="1.6" />

            {/* Animated Expanding 0x1010 Brass/Crimson Aperture Iris */}
            <g transform="translate(278, 137)">
              <g className="ls2-iris">
                <circle cx="0" cy="0" r="24" fill="#450A0A" stroke="#F43F5E" strokeWidth="4" />
                <circle cx="0" cy="0" r="13" fill="#FB7185" />
              </g>
            </g>
            <rect x="226" y="170" width="98" height="22" rx="4" fill="#450A0A" stroke="#FB7185" strokeWidth="1.2" />
            <text x="275" y="185" textAnchor="middle" fill="#FEF08A" fontSize="9.8" fontWeight="800" fontFamily={FONT}>
              IRIS 0x1010
            </text>

            {/* Brass Tripod Legs */}
            <line x1="146" y1="178" x2="96" y2="246" stroke="url(#ls2-brass)" strokeWidth="7" strokeLinecap="round" />
            <line x1="146" y1="178" x2="146" y2="246" stroke="url(#ls2-brass)" strokeWidth="8" strokeLinecap="round" />
            <line x1="146" y1="178" x2="200" y2="246" stroke="url(#ls2-brass)" strokeWidth="7" strokeLinecap="round" />

            {/* Rolling Trolley Deck, Rear Push Handle & Caster Wheels */}
            <path d="M 52 246 L 24 190 L 42 190" fill="none" stroke="#D9A54C" strokeWidth="5" strokeLinecap="round" />
            <rect x="48" y="244" width="198" height="20" rx="5" fill="#5C2D16" stroke="#D9A54C" strokeWidth="2.5" />
            <circle cx="80" cy="276" r="14" fill="#1E293B" stroke="#D9A54C" strokeWidth="3.5" />
            <circle cx="214" cy="276" r="14" fill="#1E293B" stroke="#D9A54C" strokeWidth="3.5" />

            {/* RtlAdjustPrivilege Note */}
            <rect x="52" y="206" width="190" height="26" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="147" y="223" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700" fontFamily={FONT}>
              RtlAdjustPrivilege(SeDebug)
            </text>
          </g>
        </g>

        {/* CENTER CRIMSON X-RAY CONE PENETRATING VAULT #684 */}
        <g transform="translate(432, 271)">
          <g className="ls2-cone">
            <polygon points="0,-16 320,-138 320,138 0,16" fill="url(#ls2-xray)" />
            <line x1="0" y1="0" x2="320" y2="0" stroke="#FDA4AF" strokeWidth="2.5" strokeDasharray="10 6" />
            <line x1="0" y1="-8" x2="320" y2="-82" stroke="#F43F5E" strokeWidth="1.4" opacity="0.65" />
            <line x1="0" y1="8" x2="320" y2="82" stroke="#F43F5E" strokeWidth="1.4" opacity="0.65" />
            <rect x="46" y="-22" width="198" height="44" rx="7" fill="#450A0A" stroke="#FB7185" strokeWidth="1.8" />
            <text x="145" y="-4" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="800" fontFamily={FONT}>
              OpenProcess(0x1010)
            </text>
            <text x="145" y="13" textAnchor="middle" fill="#FDA4AF" fontSize="9.5" fontFamily={FONT}>
              HANDLE GRANTED · PPL = 0
            </text>
          </g>
        </g>

        {/* RIGHT ZONE: Cutaway Circular Steel Safe-Deposit Vault (#684 lsass.exe) */}
        <g transform="translate(744, 96)">
          {/* Outer Armored Steel Vault Housing */}
          <rect x="0" y="0" width="398" height="320" rx="14" fill="url(#ls2-steel)" stroke="#94A3B8" strokeWidth="3" />
          {/* Vault Top Plaque */}
          <rect x="20" y="14" width="358" height="42" rx="6" fill="#0B1324" stroke="#F59E0B" strokeWidth="1.6" />
          <text x="199" y="33" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="800" fontFamily={FONT}>
            VAULT #684 · lsass.exe (SYSTEM · PPL = 0)
          </text>
          <text x="199" y="49" textAnchor="middle" fill="#FDA4AF" fontSize="9.6" fontFamily={FONT}>
            NO BLAST SHIELD · PRIVATE HEAP EXPOSED
          </text>

          {/* Cutaway Recessed Chamber with 6 Glowing Golden Safety-Deposit Drawers */}
          <rect x="24" y="68" width="276" height="232" rx="8" fill="#0B1220" stroke="#F59E0B" strokeWidth="2" />
          <g className="ls2-drawers">
            {[
              { x: 36, y: 80, title: 'lsasrv.dll', sub: 'LogonSessionList' },
              { x: 168, y: 80, title: '0x7FF7A8100000', sub: '128 KB (RW-)' },
              { x: 36, y: 152, title: 'msv1_0.dll', sub: 'NTLM Hashes' },
              { x: 168, y: 152, title: 'kerberos.dll', sub: '0x7FFAD4200000' },
              { x: 36, y: 224, title: 'wdigest / tspkg', sub: 'Session Creds' },
              { x: 168, y: 224, title: 'dpapi Keys', sub: 'LSA Master Key' },
            ].map((box, idx) => (
              <g key={idx} transform={`translate(${box.x}, ${box.y})`}>
                <rect x="0" y="0" width="120" height="60" rx="6" fill="#451A03" stroke="#FBBF24" strokeWidth="2" />
                <rect x="44" y="44" width="32" height="5" rx="2" fill="#FDE68A" />
                <text x="60" y="21" textAnchor="middle" fill="#FEF08A" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
                  {box.title}
                </text>
                <text x="60" y="37" textAnchor="middle" fill="#FDA4AF" fontSize="9" fontFamily={FONT}>
                  {box.sub}
                </text>
              </g>
            ))}
          </g>

          {/* Swung-Open Circular Steel Vault Door Edge & Brass Locking Wheel (Right Side) */}
          <rect x="312" y="72" width="70" height="224" rx="10" fill="#475569" stroke="#CBD5E1" strokeWidth="2.4" />
          <circle cx="347" cy="184" r="24" fill="none" stroke="url(#ls2-brass)" strokeWidth="5" />
          <line x1="347" y1="160" x2="347" y2="208" stroke="#FDE68A" strokeWidth="3" />
          <line x1="323" y1="184" x2="371" y2="184" stroke="#FDE68A" strokeWidth="3" />
          <circle cx="347" cy="184" r="6" fill="#FDE68A" />
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(42, 508)">
          <g className="ls2-bar">
            <rect x="0" y="0" width="1116" height="92" rx="12" fill="#1C1028" stroke="#F43F5E" strokeWidth="2.2" />
            <rect x="18" y="18" width="168" height="56" rx="8" fill="#450A0A" stroke="#FB7185" strokeWidth="1.6" />
            <text x="102" y="42" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="800" fontFamily={FONT}>
              LOLBIN #24
            </text>
            <text x="102" y="61" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily={FONT}>
              T1218.011
            </text>
            <text x="208" y="41" fill="#F8FAFC" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              EVASION TRUTH: Calling comsvcs.dll by ordinal #24 hides &quot;MiniDump&quot; in EID 1, but NEVER hides EID 10 0x1010
            </text>
            <text x="208" y="67" fill="#FDE68A" fontSize="11.4" fontFamily={FONT}>
              Alert on rundll32.exe targeting lsass.exe with 0x1010 / 0x1FFFFF regardless of command-line obfuscation
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
