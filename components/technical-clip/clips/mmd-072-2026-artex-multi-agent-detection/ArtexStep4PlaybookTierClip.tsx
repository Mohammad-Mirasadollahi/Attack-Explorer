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
    title: 'Gates G1–G4: Intake -> Source Validation (V1–V4) -> Class A–F -> Hold Generic T4 Noise',
    story: 'Lone generic envelopes settle quietly into amber observation trays without ringing false alarms.',
    technical: 'MMD-072-2026 validates provenance (V1–V4), classifies A–F, and puts generic T4 keywords in HOLD/enrich only.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Gates G5–G7: Tier T3 LLM/OAST egress + Tier T2 behaviors auto-escalate to confirmed T1',
    story: 'When rooftop courier flashes arrive alongside floor intrusions, all eight arches link into one crimson lock.',
    technical: 'Escalation law: T4 + T1/T2 promotes severity; T3 (xcai.pro, artex.lol, *.oast.me, webhook.site) + T2 (B1–B10) -> T1.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Gate G6 & G8: 7-Format Routing + 90-Day IP Alert Decay & 1-Year Retro-Hunt Window',
    story: 'Seven inspection lines receive tailored checklists while expired route cards rotate off automatically.',
    technical: 'Routes rules to Zeek, Sentinel KQL (k01–k08), Sigma, Suricata 7/Snort 3, osquery, YARA, and STIX 2.1 with 90d IP decay.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Confirmed Tier T1 Containment: Isolate host, revoke SP secrets & purge webshells',
    story: 'Crimson lockdown shutters seal the dispatch floor and revoke forged master badges before data leaves.',
    technical: 'Automated SOC response revokes compromised Service Principal 2028 secrets, isolates artx5v hosts, and blocks OAST egress.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'GATES G1-G4', transform: 'scale(1.22) translate(105px, -8px)' },
  { id: 'T3+T2->T1', transform: 'scale(1.22) translate(0px, -8px)' },
  { id: '7 FORMATS', transform: 'scale(1.22) translate(-105px, -8px)' },
];

const PIPELINE_GATES = [
  { code: 'G1', label: 'Intake', x: 0, fill: '#1c1917', stroke: '#f59e0b', text: '#fde68a', cls: 'a4-pipe-14' },
  { code: 'G2', label: 'V1–V4', x: 142, fill: '#1c1917', stroke: '#f59e0b', text: '#fde68a', cls: 'a4-pipe-14' },
  { code: 'G3', label: 'Cls A–F', x: 284, fill: '#1c1917', stroke: '#f59e0b', text: '#fde68a', cls: 'a4-pipe-14' },
  { code: 'G4', label: 'T4 HOLD', x: 426, fill: '#271a0c', stroke: '#f59e0b', text: '#fbbf24', cls: 'a4-pipe-14' },
  { code: 'G5', label: 'T1–T4', x: 568, fill: '#25101a', stroke: '#f43f5e', text: '#fda4af', cls: 'a4-pipe-57' },
  { code: 'G6', label: '7-FMT', x: 710, fill: '#0f241d', stroke: '#10b981', text: '#6ee7b7', cls: 'a4-pipe-68' },
  { code: 'G7', label: 'T3+T2->T1', x: 852, fill: '#2e101c', stroke: '#f43f5e', text: '#fb7185', cls: 'a4-pipe-57' },
  { code: 'G8', label: '90d / 1y', x: 994, fill: '#0f241d', stroke: '#10b981', text: '#6ee7b7', cls: 'a4-pipe-68' },
];

export function ArtexStep4PlaybookTierClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline();

    tl.set(q('.a4-g14'), { opacity: 0.45, y: 8 });
    tl.set(q('.a4-esc'), { opacity: 0.35 });
    tl.set(q('.a4-ttl'), { opacity: 0.35 });
    tl.set(q('.a4-pack'), { opacity: 0.35 });
    tl.set(q('.a4-lock'), { opacity: 0.3 });
    tl.set(q('.a4-pipe-14'), { opacity: 0.45 });
    tl.set(q('.a4-pipe-57'), { opacity: 0.3 });
    tl.set(q('.a4-pipe-68'), { opacity: 0.3 });
    tl.set(q('.a4-arr1'), { strokeDasharray: 90, strokeDashoffset: 90, opacity: 0 });
    tl.set(q('.a4-arr-down'), { strokeDasharray: 40, strokeDashoffset: 40, opacity: 0 });
    tl.set(q('.a4-arr2'), { strokeDasharray: 90, strokeDashoffset: 90, opacity: 0 });
    tl.set(q('.a4-orb1'), { x: 0, opacity: 0 });
    tl.set(q('.a4-orb-down'), { y: 0, opacity: 0 });
    tl.set(q('.a4-orb2'), { x: 0, opacity: 0 });
    tl.set(q('.a4-env-drop'), { y: -10, opacity: 0.7 });
    tl.set(q('.a4-tr0, .a4-tr1, .a4-tr2, .a4-tr3'), { opacity: 0.25 });

    // Beat 0: Gates G1-G4 Intake & T4 HOLD
    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.a4-g14, .a4-pipe-14'), { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 'beat0');
    tl.to(q('.a4-env-drop'), { y: 0, opacity: 1, duration: 0.55, ease: 'bounce.out' }, 'beat0+=0.15');
    tl.to(q('.a4-tr0'), { opacity: 1, duration: 0.3 }, 'beat0');
    tl.to(q('.a4-arr1'), { strokeDashoffset: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, 'beat0+=0.25');
    tl.fromTo(
      q('.a4-orb1'),
      { x: 0, opacity: 1 },
      { x: 52, opacity: 1, duration: 0.85, ease: 'power1.inOut', repeat: 1 },
      'beat0+=0.35'
    );

    // Beat 1: Gates G5-G7 Escalation Law (T3 + T2 -> T1)
    tl.to(q('.a4-esc, .a4-pipe-57'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, `+=${clipPace.hold * 0.55}`);
    tl.to(q('.a4-tr1'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.a4-arr-down'), { strokeDashoffset: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, 'beat1+=0.15');
    tl.fromTo(
      q('.a4-orb-down'),
      { y: 0, opacity: 1 },
      { y: 16, opacity: 1, duration: 0.65, ease: 'power1.inOut', repeat: 1 },
      'beat1+=0.2'
    );

    // Beat 2: Gate G6 7-Format Routing & Gate G8 90d/1y TTL
    tl.to(q('.a4-ttl, .a4-pack, .a4-pipe-68'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, `+=${clipPace.hold * 0.5}`);
    tl.to(q('.a4-tr2'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.a4-arr2'), { strokeDashoffset: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, 'beat2+=0.15');
    tl.fromTo(
      q('.a4-orb2'),
      { x: 0, opacity: 1 },
      { x: 50, opacity: 1, duration: 0.85, ease: 'power1.inOut', repeat: 1 },
      'beat2+=0.25'
    );

    // Beat 3: Confirmed Tier T1 Containment
    tl.to(q('.a4-lock'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, `+=${clipPace.hold * 0.45}`);
    tl.to(q('.a4-tr3'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-artex-step4"
      stageLabel="STEP 04 · MMD-072-2026 8-GATE PLAYBOOK & 7-FORMAT ENFORCEMENT"
      mitreId="T1071.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 4 MMD-072-2026 8-gate playbook and T1 to T4 escalation blueprint">
        <defs>
          <marker id="a4-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
          <marker id="a4-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
          <marker id="a4-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
        </defs>

        <FilmBackdrop prefix="a4" />

        {/* TOP HEADER */}
        <g transform="translate(28, 14)">
          <rect width="1144" height="38" rx="8" fill="#0d182b" stroke="#047857" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="38" rx="4" fill="#10b981" />
          <text x="20" y="24" fill="#f8fafc" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            MMD-072-2026 PACK v1.1.7 (TLP:CLEAR · DRL 1.1) · 8-GATE ENGINEERING PIPELINE
          </text>
          <text x="1124" y="24" textAnchor="end" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="700">
            G1–G8 · T3 + T2 -&gt; T1 LOCK
          </text>
        </g>

        {/* HORIZONTAL 8-GATE VISUAL PIPELINE BAR (G1..G8) */}
        <g transform="translate(38, 60)">
          {PIPELINE_GATES.map((gate, idx) => (
            <g key={gate.code} transform={`translate(${gate.x}, 0)`}>
              <g className={gate.cls}>
                <rect width="128" height="32" rx="6" fill={gate.fill} stroke={gate.stroke} strokeWidth="1.4" />
                <text x="10" y="20" fill={gate.text} fontFamily={FONT} fontSize="10.5" fontWeight="800">
                  {gate.code}
                </text>
                <text x="34" y="20" fill="#e2e8f0" fontFamily={FONT} fontSize="9.5" fontWeight="600">
                  {gate.label}
                </text>
              </g>
              {idx < PIPELINE_GATES.length - 1 ? (
                <path d="M 130 16 L 140 16" stroke="#64748b" strokeWidth="1.6" />
              ) : null}
            </g>
          ))}
        </g>

        {/* COLUMN 1: GATES G1-G4 HYGIENE & T3 EGRESS */}
        <g transform="translate(32, 104)">
          <rect width="324" height="382" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="324" height="34" rx="12" fill="#23190d" />
          <text x="16" y="22" fill="#fbbf24" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            01 · GATES G1–G4 · HYGIENE &amp; T3
          </text>

          {/* G1-G4 Card with Amber T4 Holding Tray Icon */}
          <g transform="translate(14, 44)">
            <g className="a4-g14">
              <rect width="296" height="174" rx="10" fill="#1c1409" stroke="#f59e0b" strokeWidth="1.8" />
              {/* Amber T4 Holding Bin + Dropping "claude" Envelope Icon */}
              <g transform="translate(226, 14)">
                <g className="a4-env-drop">
                  <rect x="10" y="4" width="36" height="22" rx="2" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
                  <path d="M 10 6 L 28 17 L 46 6" fill="none" stroke="#b45309" strokeWidth="1.1" />
                  <text x="28" y="23" textAnchor="middle" fill="#78350f" fontFamily={FONT} fontSize="6.5" fontWeight="800">
                    claude
                  </text>
                </g>
                <path d="M 4 24 L 8 50 L 48 50 L 52 24" fill="#451a03" fillOpacity="0.85" stroke="#f59e0b" strokeWidth="1.6" />
                <text x="28" y="42" textAnchor="middle" fill="#fde68a" fontFamily={FONT} fontSize="7.5" fontWeight="800">
                  T4 HOLD
                </text>
              </g>

              <text x="14" y="26" fill="#fde68a" fontFamily={FONT} fontSize="11" fontWeight="800">
                INTAKE &amp; NOISE HOLD
              </text>
              <text x="14" y="50" fill="#e2e8f0" fontFamily={FONT} fontSize="10">
                G1: Intake Normalization
              </text>
              <text x="14" y="72" fill="#e2e8f0" fontFamily={FONT} fontSize="10">
                G2: Source Validation (V1–V4)
              </text>
              <text x="14" y="94" fill="#fbbf24" fontFamily={FONT} fontSize="10">
                G3: Indicator Class (A–F)
              </text>
              <text x="14" y="118" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                G4: Exclusions &amp; HOLD Queue
              </text>
              <text x="14" y="146" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                T4 generic strings never page alone
              </text>
            </g>
          </g>

          {/* Tier T3 LLM & OAST Egress Card */}
          <g transform="translate(14, 230)">
            <g className="cutaway-guts">
              <rect width="296" height="138" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
              {/* Rooftop Parabolic Dish Mini-Icon */}
              <g transform="translate(242, 14)">
                <path d="M 6 34 C 6 12, 26 4, 38 14" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
                <line x1="20" y1="22" x2="36" y2="10" stroke="#7dd3fc" strokeWidth="1.4" />
                <circle cx="37" cy="9" r="2.5" fill="#38bdf8" />
                <path d="M 26 2 A 16 16 0 0 1 42 18" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 2" />
                <line x1="16" y1="28" x2="16" y2="44" stroke="#94a3b8" strokeWidth="2" />
                <line x1="8" y1="44" x2="24" y2="44" stroke="#94a3b8" strokeWidth="2" />
              </g>
              <text x="14" y="25" fill="#7dd3fc" fontFamily={FONT} fontSize="11" fontWeight="800">
                TIER T3 LLM &amp; OAST EGRESS
              </text>
              <text x="14" y="50" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                LLM: xcai.pro / artex.lol
              </text>
              <text x="14" y="72" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                OAST: webhook.site / *.oast.me
              </text>
              <text x="14" y="94" fill="#cbd5e1" fontFamily={FONT} fontSize="10">
                DNS: *.dnslog.cn (Zeek DNS/SNI)
              </text>
              <text x="14" y="120" fill="#38bdf8" fontFamily={FONT} fontSize="9.5" fontWeight="700">
                Enrichment solo · Escalates w/ T2
              </text>
            </g>
          </g>
        </g>

        {/* DIRECTIONAL ARROW 1 (Col 1 -> Col 2) + FORWARD ORB */}
        <path
          className="a4-arr1"
          d="M 358 294 L 416 294"
          stroke="#38bdf8"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          markerEnd="url(#a4-arrow-sky)"
        />
        <g transform="translate(362, 294)">
          <circle className="a4-orb1" cx="0" cy="0" r="6" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" />
        </g>

        {/* COLUMN 2: GATES G5-G7 ESCALATION LAW & GATE G8 TTL */}
        <g transform="translate(422, 104)">
          <rect width="356" height="382" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="356" height="34" rx="12" fill="#2a1220" />
          <text x="16" y="22" fill="#fb7185" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            02 · GATES G5–G8 · ESCALATION &amp; TTL
          </text>

          {/* Escalation Law Card + T3 + T2 -> T1 Logic Gate */}
          <g transform="translate(14, 44)">
            <g className="a4-esc">
              <rect width="328" height="178" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="1.8" />
              <text x="14" y="25" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="800">
                G5/G7 CO-OCCURRENCE ESCALATION LAW
              </text>

              {/* Visual T3 + T2 -> T1 Logic Diagram */}
              <g transform="translate(14, 38)">
                <rect x="0" y="0" width="76" height="26" rx="5" fill="#0c2838" stroke="#38bdf8" strokeWidth="1.4" />
                <text x="38" y="17" textAnchor="middle" fill="#7dd3fc" fontFamily={FONT} fontSize="10" fontWeight="800">
                  T3 EGRESS
                </text>
                <text x="89" y="18" textAnchor="middle" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="800">
                  +
                </text>
                <rect x="102" y="0" width="82" height="26" rx="5" fill="#271a0c" stroke="#f59e0b" strokeWidth="1.4" />
                <text x="143" y="17" textAnchor="middle" fill="#fde68a" fontFamily={FONT} fontSize="10" fontWeight="800">
                  T2 B1–B10
                </text>
                <line x1="188" y1="13" x2="208" y2="13" stroke="#f43f5e" strokeWidth="2.2" />
                <polygon points="208,9 216,13 208,17" fill="#f43f5e" />
                <rect x="218" y="0" width="82" height="26" rx="5" fill="#4c0519" stroke="#f43f5e" strokeWidth="1.6" />
                <text x="259" y="17" textAnchor="middle" fill="#fda4af" fontFamily={FONT} fontSize="10" fontWeight="800">
                  TIER T1
                </text>
              </g>

              <text x="14" y="88" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                • T4 alone -&gt; HOLD / Enrich Only
              </text>
              <text x="14" y="110" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                • T4 + T1/T2 -&gt; Higher Severity
              </text>
              <text x="14" y="132" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="800">
                • T3 + T2 (B1–B10) -&gt; TIER T1 LOCK
              </text>
              <text x="14" y="158" fill="#cbd5e1" fontFamily={FONT} fontSize="9.5">
                Multi-sensor chain beats renamed markers
              </text>
            </g>
          </g>

          {/* Internal Downward Directional Arrow */}
          <path
            className="a4-arr-down"
            d="M 178 224 L 178 248"
            stroke="#f59e0b"
            strokeWidth="2.8"
            fill="none"
            markerEnd="url(#a4-arrow-amber)"
          />
          <g transform="translate(178, 226)">
            <circle className="a4-orb-down" cx="0" cy="0" r="4.5" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" />
          </g>

          {/* Gate G8 Lifetime & FP Policy Card with Visual Decay Bar */}
          <g transform="translate(14, 254)">
            <g className="a4-ttl">
              <rect width="328" height="114" rx="9" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
              <text x="14" y="23" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="800">
                GATE G8 · LIFETIME &amp; FP HYGIENE
              </text>
              {/* 90-Day Alert vs 1-Year Retro-Hunt Visual Decay Bar */}
              <g transform="translate(14, 34)">
                <rect x="0" y="0" width="118" height="20" rx="4" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeWidth="1.2" />
                <text x="59" y="13.5" textAnchor="middle" fill="#6ee7b7" fontFamily={FONT} fontSize="8.5" fontWeight="800">
                  0–90d IP ALERT
                </text>
                <rect x="122" y="0" width="178" height="20" rx="4" fill="#38bdf8" fillOpacity="0.16" stroke="#38bdf8" strokeWidth="1.2" />
                <text x="211" y="13.5" textAnchor="middle" fill="#7dd3fc" fontFamily={FONT} fontSize="8.5" fontWeight="700">
                  91–365d RETRO-HUNT ONLY
                </text>
              </g>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10">
                • Continuous FP Regression Suite
              </text>
              <text x="14" y="98" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Auto-ages ephemeral cloud IPs to stop alert rot
              </text>
            </g>
          </g>
        </g>

        {/* DIRECTIONAL ARROW 2 (Col 2 -> Col 3) + FORWARD ORB */}
        <path
          className="a4-arr2"
          d="M 782 294 L 838 294"
          stroke="#10b981"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          markerEnd="url(#a4-arrow-emerald)"
        />
        <g transform="translate(786, 294)">
          <circle className="a4-orb2" cx="0" cy="0" r="6" fill="#6ee7b7" stroke="#10b981" strokeWidth="2" />
        </g>

        {/* COLUMN 3: 7-FORMAT DEFENSE PACK & TIER T1 LOCK */}
        <g transform="translate(844, 104)">
          <rect width="324" height="382" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="324" height="34" rx="12" fill="#0f2922" />
          <text x="16" y="22" fill="#34d399" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            03 · 7-FORMAT PACK &amp; T1 LOCK
          </text>

          {/* Gate G6 7-Format Sensor Grid */}
          <g transform="translate(14, 44)">
            <g className="a4-pack">
              <rect width="296" height="184" rx="9" fill="#12241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="24" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="800">
                GATE G6 · 7-FORMAT SENSOR PACK
              </text>

              <g transform="translate(14, 36)">
                <rect x="0" y="0" width="130" height="24" rx="4" fill="#0b1814" stroke="#10b981" strokeWidth="1.1" />
                <text x="8" y="15.5" fill="#e2e8f0" fontFamily={FONT} fontSize="9.5">1. Zeek SumStats</text>

                <rect x="138" y="0" width="130" height="24" rx="4" fill="#0b1814" stroke="#10b981" strokeWidth="1.1" />
                <text x="146" y="15.5" fill="#e2e8f0" fontFamily={FONT} fontSize="9.5">2. KQL k01–k08</text>

                <rect x="0" y="30" width="130" height="24" rx="4" fill="#0b1814" stroke="#10b981" strokeWidth="1.1" />
                <text x="8" y="45.5" fill="#e2e8f0" fontFamily={FONT} fontSize="9.5">3. Sigma B1–B10</text>

                <rect x="138" y="30" width="130" height="24" rx="4" fill="#0b1814" stroke="#10b981" strokeWidth="1.1" />
                <text x="146" y="45.5" fill="#e2e8f0" fontFamily={FONT} fontSize="9.5">4. Suricata / Snort</text>

                <rect x="0" y="60" width="130" height="24" rx="4" fill="#0b1814" stroke="#f59e0b" strokeWidth="1.1" />
                <text x="8" y="75.5" fill="#fde68a" fontFamily={FONT} fontSize="9.5">5. osquery Ports</text>

                <rect x="138" y="60" width="130" height="24" rx="4" fill="#0b1814" stroke="#f59e0b" strokeWidth="1.1" />
                <text x="146" y="75.5" fill="#fde68a" fontFamily={FONT} fontSize="9.5">6. YARA artx5v</text>

                <rect x="0" y="90" width="268" height="24" rx="4" fill="#0c1f2b" stroke="#38bdf8" strokeWidth="1.1" />
                <text x="134" y="105.5" textAnchor="middle" fill="#7dd3fc" fontFamily={FONT} fontSize="9.5" fontWeight="700">
                  7. STIX 2.1 Bundle · TLP:CLEAR · DRL 1.1
                </text>
              </g>
            </g>
          </g>

          {/* Tier T1 Incident Containment Card */}
          <g transform="translate(14, 240)">
            <g className="a4-lock">
              <rect width="296" height="128" rx="9" fill="#211019" stroke="#f43f5e" strokeWidth="1.8" />
              {/* Crimson Lockdown Shield Icon */}
              <g transform="translate(248, 12)">
                <path d="M 16 2 L 30 8 L 30 22 C 30 32 16 39 16 39 C 16 39 2 32 2 22 L 2 8 Z" fill="#4c0519" stroke="#f43f5e" strokeWidth="1.6" />
                <text x="16" y="25" textAnchor="middle" fill="#fda4af" fontFamily={FONT} fontSize="9.5" fontWeight="800">
                  T1
                </text>
              </g>
              <text x="14" y="25" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="800">
                TIER T1 CONTAINMENT
              </text>
              <text x="14" y="52" fill="#f8fafc" fontFamily={FONT} fontSize="10">
                1. Revoke SP role &amp; 2028 secrets
              </text>
              <text x="14" y="74" fill="#f8fafc" fontFamily={FONT} fontSize="10">
                2. Isolate artx5v / zzartx hosts
              </text>
              <text x="14" y="96" fill="#6ee7b7" fontFamily={FONT} fontSize="10" fontWeight="700">
                3. Block xcai.pro &amp; OAST egress
              </text>
              <text x="14" y="116" fill="#94a3b8" fontFamily={FONT} fontSize="9">
                Stops autonomous exfil at machine speed
              </text>
            </g>
          </g>
        </g>

        {/* LIVE 4-LINE TELEMETRY TRACE BAR */}
        <g transform="translate(32, 498)">
          <rect width="1136" height="122" rx="10" fill="#09101d" stroke="#1e293b" strokeWidth="1.5" />
          <text x="18" y="24" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="800" className="clip-label">
            MMD-072-2026 8-GATE SOC ENGINE · CORRELATION &amp; CONTAINMENT TRACE
          </text>
          <text className="a4-tr0" x="18" y="48" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
            &gt; [G1-G4] Intake-&gt;V1-V4-&gt;Class F | T4_HOLD: &quot;claude&quot; / CLAUDE.md -&gt; Enrich Only (0 SOC Pages)
          </text>
          <text className="a4-tr1" x="18" y="69" fill="#fda4af" fontFamily={FONT} fontSize="10.5">
            &gt; [G5-G7] Correlate T3 (xcai.pro / *.oast.me) + T2 (B1-B6 chain) -&gt; AUTO-ESCALATE TO TIER T1
          </text>
          <text className="a4-tr2" x="18" y="90" fill="#7dd3fc" fontFamily={FONT} fontSize="10.5">
            &gt; [G6+G8] Routed 7 Formats (Zeek/KQL/Sigma/Suricata/osquery/YARA/STIX) | IP TTL: 90d Alert / 1y Hunt
          </text>
          <text className="a4-tr3" x="18" y="111" fill="#6ee7b7" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            &gt; [T1 LOCK] Revoked SP Global Admin + 2028 secrets, isolated WEB-APP-04 &amp; blocked OAST egress
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
