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
  { id: 'B5 SHELL', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'HOST & K8S', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'YARA/OSQ', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function ArtexStep3WebshellPivotClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.a3-b5'), { y: 18, opacity: 0.25 });
    tl.set(q('.a3-arr1'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.a3-host'), { scale: 0.86, opacity: 0, transformOrigin: '155px 96px' });
    tl.set(q('.a3-k8s'), { y: 16, opacity: 0.2 });
    tl.set(q('.a3-arr2'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.a3-det'), { y: 14, opacity: 0.2 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.a3-b5'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.a3-arr1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b1');
    tl.to(q('.a3-host'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.4)' }, 'b1+=0.15');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.a3-k8s'), { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.a3-arr2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b3');
    tl.to(q('.a3-det'), { y: 0, opacity: 1, stagger: 0.2, duration: 0.75, ease: 'power2.out' }, 'b3+=0.2');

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
        <FilmBackdrop prefix="a3" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#7e22ce" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#a855f7" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            WEB-APP-04 &amp; DEVOPS FLEET (10.30.14.22) · WEBSHELLS, ARTX5V STAGING &amp; CI/CD / K8S PIVOT
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="700">
            RULES B5 &amp; B7–B10 · YARA + OSQUERY
          </text>
        </g>

        {/* COLUMN 1: RULE B5 */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · RULE B5 · WEBSHELL DROP
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(20, 66)">
            <g className="a3-b5">
              <rect width="278" height="174" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="2" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
                PREFIXED PHP WEBSHELL
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                SQL: INTO OUTFILE / LOAD DATA
              </text>
              <text x="14" y="78" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                File: ^zzartx\d+\.php$ / ^artx[_-]
              </text>
              <text x="14" y="100" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                Key: ?k=x9f3c2b7e · ### ARTX-AGENT
              </text>
              <text x="14" y="124" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                Accounts: qa_* / ArtexProbe
              </text>
              <text x="14" y="148" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Runner: sink-* GitHub registration
              </text>
            </g>
          </g>

          <rect x="20" y="262" width="278" height="136" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="288" fill="#fbbf24" fontFamily={FONT} fontSize="11" fontWeight="700">
            OPERATOR WORKSPACE FOOTPRINT
          </text>
          <text x="32" y="314" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            Dirs: .claude/ .codex/ .qwen/
          </text>
          <text x="32" y="336" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            Prompt File: CLAUDE.md
          </text>
          <text x="32" y="358" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
            Ports: 8787 / 8790 / 8890 / 5435
          </text>
        </g>

        <path className="a3-arr1" d="M 358 296 L 418 296" stroke="#a855f7" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: SOPHOS HOST & B7-B10 */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · HOST STAGING &amp; B7–B10 PIVOT
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="a3-host">
              <rect width="310" height="152" rx="10" fill="#23190d" stroke="#f59e0b" strokeWidth="2" />
              <text x="14" y="28" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                SOPHOS WINDOWS ARTIFACTS
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                Path: C:\ProgramData\artx5v\
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Temp: C:\Windows\Temp\artx*
              </text>
              <text x="14" y="98" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Naming: i&lt;intentID&gt;_&lt;purpose&gt;.&lt;ext&gt;
              </text>
              <text x="14" y="122" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Strings: MARKER123 / ARTX123
              </text>
            </g>
          </g>

          <g transform="translate(18, 240)">
            <g className="a3-k8s">
              <rect width="310" height="158" rx="8" fill="#17142b" stroke="#a855f7" strokeWidth="1.5" />
              <text x="14" y="28" fill="#d8b4fe" fontFamily={FONT} fontSize="11" fontWeight="800">
                RULES B7–B10 · DEVOPS &amp; CLOUD
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                B7: Barracuda CI/CD Secret Encode
              </text>
              <text x="14" y="76" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                B8: K8s hostPath &amp; nsenter Escape
              </text>
              <text x="14" y="98" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                B9: Bitrise GCP Workload Pivot
              </text>
              <text x="14" y="120" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                B10: 91APP GitLab-to-DB Exfil
              </text>
            </g>
          </g>
        </g>

        <path className="a3-arr2" d="M 772 296 L 830 296" stroke="#10b981" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: YARA & OSQUERY */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · YARA + OSQUERY + K8S PSA
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="a3-det">
              <rect width="294" height="152" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                YARA + OSQUERY HOST HUNT
              </text>
              <text x="14" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                YARA: ### ARTX-AGENT / MARKER123
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                osquery: ports 8787/8790/8890/5435
              </text>
              <text x="14" y="98" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                Join with .claude/.codex folders
              </text>
              <text x="14" y="122" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Catches both victim &amp; operator hosts
              </text>
            </g>
          </g>

          <g transform="translate(18, 238)">
            <g className="a3-det">
              <rect width="294" height="160" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="14" y="28" fill="#7dd3fc" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                INFRASTRUCTURE LOCKDOWN
              </text>
              <text x="14" y="56" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Revoke SQL FILE / OUTFILE rights
              </text>
              <text x="14" y="80" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                2. Audit rogue sink-* CI runners
              </text>
              <text x="14" y="104" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                3. Block K8s hostPath via PSA
              </text>
              <text x="14" y="128" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Alert nsenter &amp; qa_* creations
              </text>
            </g>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · SOPHOS X-OPS, BARRACUDA, BITRISE &amp; MMD-072-2026
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Pairing webroot/artx5v YARA rules with osquery port+workspace checks and K8s hostPath admission blocks stops cross-plane ARTEX pivots.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
