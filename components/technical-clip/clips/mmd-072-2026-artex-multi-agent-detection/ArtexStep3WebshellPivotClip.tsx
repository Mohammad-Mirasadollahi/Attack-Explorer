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
    title: 'Rule B5: Prefixed PHP webshells (zzartx01.php, ?k=x9f3c2b7e) dropped via SQL INTO OUTFILE',
    story: 'A loose floorboard lifts to hide a compact crimson brass relay copying ledger books beneath the lobby.',
    technical: 'Drops ### ARTX-AGENT webshells (^artx[_-], ^zzartx\\d+\\.php$) via SQL INTO OUTFILE and creates qa_* / ArtexProbe users.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Sophos-confirmed Windows staging (ProgramData\\artx5v\\, MARKER123) & operator workspaces',
    story: 'Opening the utility closet reveals numbered staging kits tucked next to hidden dispatch workbenches.',
    technical: 'Stages i<intentID>_<purpose>.<ext> in C:\\ProgramData\\artx5v\\; operator nodes expose .claude/.codex/.qwen + ports 8787/5435.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Rules B7–B10: CI/CD secret encoding, sink-* runners, K8s hostPath/nsenter & GitLab->DB',
    story: 'A courier capsule tunnels straight through a bronze maintenance crawlspace into the factory workshop annex.',
    technical: 'Covers Barracuda CI/CD secret encoding & K8s hostPath (B7/B8), Bitrise GCP (B9), and 91APP GitLab-to-DB pivots (B10).',
  },
  {
    id: 3,
    tag: '04',
    title: 'Defense: MMD-072-2026 YARA + osquery port/workspace checks + K8s Pod Security Admission',
    story: 'Inspectors check floor hatches, closet labels, and crawlspace grates simultaneously to seal every foothold.',
    technical: 'YARA scans webroots/artx5v, osquery correlates listening ports 8787/8790/8890/5435 + .claude/.codex, and PSA blocks hostPath.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'B5 SHELL', transform: 'scale(1.22) translate(105px, -8px)' },
  { id: 'HOST & K8S', transform: 'scale(1.22) translate(0px, -8px)' },
  { id: 'YARA/OSQ', transform: 'scale(1.22) translate(-105px, -8px)' },
];

export function ArtexStep3WebshellPivotClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline();

    tl.set(q('.a3-b5'), { opacity: 0.45, y: 10 });
    tl.set(q('.a3-host'), { opacity: 0.35 });
    tl.set(q('.a3-k8s'), { opacity: 0.35 });
    tl.set(q('.a3-det'), { opacity: 0.3 });
    tl.set(q('.a3-arr1'), { strokeDasharray: 90, strokeDashoffset: 90, opacity: 0 });
    tl.set(q('.a3-arr-down'), { strokeDasharray: 40, strokeDashoffset: 40, opacity: 0 });
    tl.set(q('.a3-arr2'), { strokeDasharray: 90, strokeDashoffset: 90, opacity: 0 });
    tl.set(q('.a3-orb1'), { x: 0, opacity: 0 });
    tl.set(q('.a3-orb-down'), { y: 0, opacity: 0 });
    tl.set(q('.a3-orb2'), { x: 0, opacity: 0 });
    tl.set(q('.a3-tr0, .a3-tr1, .a3-tr2, .a3-tr3'), { opacity: 0.25 });

    // Beat 0: Rule B5 Webshell Foothold
    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.a3-b5'), { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 'beat0');
    tl.to(q('.a3-tr0'), { opacity: 1, duration: 0.35 }, 'beat0');
    tl.to(q('.a3-arr1'), { strokeDashoffset: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, 'beat0+=0.25');
    tl.fromTo(
      q('.a3-orb1'),
      { x: 0, opacity: 1 },
      { x: 54, opacity: 1, duration: 0.85, ease: 'power1.inOut', repeat: 1 },
      'beat0+=0.35'
    );

    // Beat 1: Sophos Host Artifacts + Operator Workspace
    tl.to(q('.a3-host'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, `+=${clipPace.hold * 0.55}`);
    tl.to(q('.a3-tr1'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.a3-arr-down'), { strokeDashoffset: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, 'beat1+=0.15');
    tl.fromTo(
      q('.a3-orb-down'),
      { y: 0, opacity: 1 },
      { y: 18, opacity: 1, duration: 0.65, ease: 'power1.inOut', repeat: 1 },
      'beat1+=0.2'
    );

    // Beat 2: Rules B7-B10 CI/CD & Kubernetes Pivot
    tl.to(q('.a3-k8s'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, `+=${clipPace.hold * 0.5}`);
    tl.to(q('.a3-tr2'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.a3-arr2'), { strokeDashoffset: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, 'beat2+=0.15');
    tl.fromTo(
      q('.a3-orb2'),
      { x: 0, opacity: 1 },
      { x: 52, opacity: 1, duration: 0.85, ease: 'power1.inOut', repeat: 1 },
      'beat2+=0.25'
    );

    // Beat 3: YARA + osquery + K8s PSA Defense
    tl.to(q('.a3-det'), { opacity: 1, duration: 0.45, stagger: 0.12, ease: 'power2.out' }, `+=${clipPace.hold * 0.45}`);
    tl.to(q('.a3-tr3'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-artex-step3"
      stageLabel="STEP 03 · B5 WEBSHELL, HOST ARTIFACTS & B7–B10 CI/CD / K8S PIVOT"
      mitreId="T1505.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 3 ARTEX B5 webshell host artifacts and CI CD Kubernetes pivot blueprint">
        <defs>
          <marker id="a3-arrow-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7" />
          </marker>
          <marker id="a3-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
          <marker id="a3-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
        </defs>

        <FilmBackdrop prefix="a3" />

        {/* TOP HEADER */}
        <g transform="translate(28, 18)">
          <rect width="1144" height="42" rx="8" fill="#0d182b" stroke="#7e22ce" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="42" rx="4" fill="#a855f7" />
          <text x="20" y="26" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            WEB-APP-04 &amp; DEVOPS FLEET (10.30.14.22) · WEBSHELLS, ARTX5V STAGING &amp; CI/CD / K8S PIVOT
          </text>
          <text x="1124" y="26" textAnchor="end" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="700">
            RULES B5 &amp; B7–B10 · YARA + OSQUERY
          </text>
        </g>

        {/* COLUMN 1: RULE B5 WEBSHELL & OPERATOR WORKSPACE */}
        <g transform="translate(32, 76)">
          <rect width="324" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="324" height="36" rx="12" fill="#2a1220" />
          <text x="16" y="23" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · RULE B5 · WEBSHELL FOOTHOLD
          </text>

          <g transform="translate(16, 48)">
            <g className="a3-b5">
              <rect width="292" height="186" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="1.8" />
              {/* PHP Webshell File Icon */}
              <g transform="translate(14, 14)">
                <path d="M 0 0 L 28 0 L 38 10 L 38 48 L 0 48 Z" fill="#111827" stroke="#f43f5e" strokeWidth="1.6" />
                <path d="M 28 0 L 28 10 L 38 10" fill="none" stroke="#f43f5e" strokeWidth="1.2" />
                <rect x="4" y="26" width="30" height="14" rx="2" fill="#e11d48" />
                <text x="19" y="36" textAnchor="middle" fill="#ffffff" fontFamily={FONT} fontSize="8.5" fontWeight="800">
                  .PHP
                </text>
              </g>
              <text x="64" y="30" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                PREFIXED WEBSHELL DROP
              </text>
              <text x="64" y="48" fill="#cbd5e1" fontFamily={FONT} fontSize="9.5">
                SQL INTO OUTFILE / LOAD DATA
              </text>
              <text x="64" y="64" fill="#fbbf24" fontFamily={FONT} fontSize="9.5">
                /var/www/html/zzartx01.php
              </text>

              <text x="14" y="94" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Regex: ^zzartx\d+\.php$ / ^artx[_-]
              </text>
              <text x="14" y="116" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                Key: ?k=x9f3c2b7e · ### ARTX-AGENT
              </text>
              <text x="14" y="138" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                Accounts: useradd qa_* / ArtexProbe
              </text>
              <text x="14" y="160" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Runner: sink-* GitHub registration
              </text>
            </g>
          </g>

          <g transform="translate(16, 248)">
            <g className="cutaway-guts">
              <rect width="292" height="144" rx="9" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.3" />
              <text x="14" y="25" fill="#fbbf24" fontFamily={FONT} fontSize="11" fontWeight="800">
                OPERATOR HARNESS WORKSPACE
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Dirs: .claude/ .codex/ .qwen/
              </text>
              <text x="14" y="74" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Prompt Instructions: CLAUDE.md
              </text>
              <text x="14" y="98" fill="#38bdf8" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Ports: 8787 / 8790 / 8890 / 5435
              </text>
              <text x="14" y="122" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Local console + embedded PostgreSQL
              </text>
            </g>
          </g>
        </g>

        {/* DIRECTIONAL ARROW 1 (Col 1 -> Col 2) + FORWARD ORB */}
        <path
          className="a3-arr1"
          d="M 358 280 L 416 280"
          stroke="#a855f7"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          markerEnd="url(#a3-arrow-violet)"
        />
        <g transform="translate(362, 280)">
          <circle className="a3-orb1" cx="0" cy="0" r="6" fill="#d8b4fe" stroke="#a855f7" strokeWidth="2" />
        </g>

        {/* COLUMN 2: SOPHOS WINDOWS STAGING & B7-B10 K8S/CI-CD PIVOT */}
        <g transform="translate(422, 76)">
          <rect width="356" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="356" height="36" rx="12" fill="#23190d" />
          <text x="16" y="23" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · HOST STAGING &amp; B7–B10 PIVOT
          </text>

          {/* Sophos Windows Artifacts Card */}
          <g transform="translate(16, 48)">
            <g className="a3-host">
              <rect width="324" height="156" rx="10" fill="#18120a" stroke="#f59e0b" strokeWidth="1.8" />
              <text x="14" y="25" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                SOPHOS WINDOWS STAGING TREE
              </text>
              <text x="14" y="52" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                ├─ C:\ProgramData\artx5v\
              </text>
              <text x="14" y="74" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                │  └─ i402_enum.ps1 (i&lt;id&gt;_&lt;purpose&gt;)
              </text>
              <text x="14" y="96" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                ├─ C:\Windows\Temp\artx*
              </text>
              <text x="14" y="122" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                └─ Markers: MARKER123 / ARTX123
              </text>
              <text x="14" y="142" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Sysmon Event ID 11 FileCreate telemetry
              </text>
            </g>
          </g>

          {/* Internal Downward Directional Arrow (Host -> Crawlspace Pivot) */}
          <path
            className="a3-arr-down"
            d="M 178 206 L 178 232"
            stroke="#f59e0b"
            strokeWidth="3"
            fill="none"
            markerEnd="url(#a3-arrow-amber)"
          />
          <g transform="translate(178, 208)">
            <circle className="a3-orb-down" cx="0" cy="0" r="4.5" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" />
          </g>

          {/* Rules B7-B10 DevOps / Kubernetes Escape Card */}
          <g transform="translate(16, 238)">
            <g className="a3-k8s">
              <rect width="324" height="154" rx="10" fill="#17142b" stroke="#a855f7" strokeWidth="1.8" />
              <text x="14" y="25" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                RULES B7–B10 · CI/CD &amp; K8S ESCAPE
              </text>
              <text x="14" y="52" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                B7: Barracuda CI/CD Secret Encode
              </text>
              <text x="14" y="74" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                B8: K8s hostPath &amp; nsenter -t 1
              </text>
              <text x="14" y="96" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                B9: Bitrise GCP Workload Pivot
              </text>
              <text x="14" y="118" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                B10: 91APP GitLab-to-DB Exfil
              </text>
              {/* Pod -> Host Escape Mini Visual */}
              <g transform="translate(244, 122)">
                <rect x="0" y="0" width="26" height="20" rx="3" fill="#2e1065" stroke="#a855f7" />
                <text x="13" y="13" textAnchor="middle" fill="#e9d5ff" fontFamily={FONT} fontSize="7.5">POD</text>
                <line x1="28" y1="10" x2="40" y2="10" stroke="#f43f5e" strokeWidth="2" />
                <rect x="42" y="0" width="28" height="20" rx="3" fill="#3f1122" stroke="#f43f5e" />
                <text x="56" y="13" textAnchor="middle" fill="#fda4af" fontFamily={FONT} fontSize="7.5">HOST</text>
              </g>
            </g>
          </g>
        </g>

        {/* DIRECTIONAL ARROW 2 (Col 2 -> Col 3) + FORWARD ORB */}
        <path
          className="a3-arr2"
          d="M 782 280 L 838 280"
          stroke="#10b981"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          markerEnd="url(#a3-arrow-emerald)"
        />
        <g transform="translate(786, 280)">
          <circle className="a3-orb2" cx="0" cy="0" r="6" fill="#6ee7b7" stroke="#10b981" strokeWidth="2" />
        </g>

        {/* COLUMN 3: YARA + OSQUERY + K8S PSA */}
        <g transform="translate(844, 76)">
          <rect width="324" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="324" height="36" rx="12" fill="#0f2922" />
          <text x="16" y="23" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · YARA + OSQUERY + K8S PSA
          </text>

          <g transform="translate(16, 48)">
            <g className="a3-det">
              <rect width="292" height="162" rx="9" fill="#132620" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="25" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                YARA &amp; OSQUERY HOST HUNT
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                • YARA: ### ARTX-AGENT / MARKER123
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                • osquery: ports 8787/8790/8890/5435
              </text>
              <text x="14" y="100" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                • Join with .claude/.codex/.qwen dirs
              </text>
              <text x="14" y="130" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Exposes both victim &amp; operator machines
              </text>
            </g>
          </g>

          <g transform="translate(16, 224)">
            <g className="a3-det">
              <rect width="292" height="168" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
              <text x="14" y="25" fill="#7dd3fc" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                INFRASTRUCTURE LOCKDOWN
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Revoke SQL FILE / OUTFILE rights
              </text>
              <text x="14" y="78" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                2. Audit rogue sink-* CI runners
              </text>
              <text x="14" y="102" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                3. Block K8s hostPath via PSA
              </text>
              <text x="14" y="126" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Alert nsenter &amp; qa_* creations
              </text>
              <text x="14" y="150" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Seals web, host, CI/CD &amp; cluster planes
              </text>
            </g>
          </g>
        </g>

        {/* LIVE 4-LINE TELEMETRY TRACE BAR */}
        <g transform="translate(32, 498)">
          <rect width="1136" height="122" rx="10" fill="#09101d" stroke="#1e293b" strokeWidth="1.5" />
          <text x="18" y="24" fill="#d8b4fe" fontFamily={FONT} fontSize="11" fontWeight="800" className="clip-label">
            WEB-APP-04 &amp; DEV-OPS-09 · AUDITD + SYSMON EID 11 + OSQUERY TRACE
          </text>
          <text className="a3-tr0" x="18" y="48" fill="#fda4af" fontFamily={FONT} fontSize="10.5">
            &gt; [B5] MySQL INTO OUTFILE &apos;/var/www/html/zzartx01.php&apos; | Header=&quot;### ARTX-AGENT&quot; | Query=&quot;?k=x9f3c2b7e&quot;
          </text>
          <text className="a3-tr1" x="18" y="69" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
            &gt; [HOST] Sysmon EID 11: C:\ProgramData\artx5v\i402_enum.ps1 (MARKER123) | osquery: 127.0.0.1:8787/:5435 + .claude/
          </text>
          <text className="a3-tr2" x="18" y="90" fill="#d8b4fe" fontFamily={FONT} fontSize="10.5">
            &gt; [B7-B10] UserAdd qa_verify01 + GitHub Runner sink-runner-04 + nsenter -t 1 hostPath container escape
          </text>
          <text className="a3-tr3" x="18" y="111" fill="#6ee7b7" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            &gt; [DEFENSE] MMD-072-2026 YARA + osquery port/workspace rule + K8s PSA locks down all persistence planes
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
