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
    title: 'Rule B4: No-MFA Service Principal hits ARM 4xx and self-corrects api-version in 28–80s',
    story: 'A mechanical vault arm reads a red rejection slip, pauses forty seconds, recalibrates, and swings the safe open.',
    technical: 'LLM parses ARM 400 InvalidApiVersion error, rewrites api-version=2023-07-01 within 28–80s, and reads Key Vault secrets.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Rule B6 (Storm-0940): Vendor SP grants itself Global Admin across ~50 tenants via internal IPv6',
    story: 'A trusted contractor badge walks an inner glass corridor bypassed by exterior guards and elevates to Chief Director.',
    technical: 'Compromised multi-tenant ConnectWise Cloud Backup SP assigns Global/Exchange Admin from Microsoft-internal IPv6.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Minutes later, Python-urllib/3.12 adds 2028 client secrets & runs sorted-GUID Graph sweeps',
    story: 'Within minutes the badge hub dispenses multi-year spare master keys across neighboring branch offices.',
    technical: 'Automated Python-urllib/3.12 script adds 2-year client secrets to MSP/security apps and enumerates tenants in sorted GUID order.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Defense: IP-agnostic Sentinel KQL joins SP privileged role grants with secret additions',
    story: 'Auditors stop watching street addresses and lock onto any badge that promotes itself and mints spare keys.',
    technical: 'Sentinel KQL k01–k08 alerts IP-agnostically whenever ActorAppId grants Global/Exchange Admin and adds secrets within 30m.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RULE B4', transform: 'scale(1.22) translate(105px, -8px)' },
  { id: 'RULE B6 SP', transform: 'scale(1.22) translate(0px, -8px)' },
  { id: 'KQL JOIN', transform: 'scale(1.22) translate(-105px, -8px)' },
];

export function ArtexStep2CloudRetrySpClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline();

    tl.set(q('.a2-b4'), { opacity: 0.45, y: 10 });
    tl.set(q('.a2-b6'), { opacity: 0.35 });
    tl.set(q('.a2-sec'), { opacity: 0.35 });
    tl.set(q('.a2-kql'), { opacity: 0.3 });
    tl.set(q('.a2-arr1'), { strokeDasharray: 90, strokeDashoffset: 90, opacity: 0 });
    tl.set(q('.a2-arr-down'), { strokeDasharray: 40, strokeDashoffset: 40, opacity: 0 });
    tl.set(q('.a2-arr2'), { strokeDasharray: 90, strokeDashoffset: 90, opacity: 0 });
    tl.set(q('.a2-orb1'), { x: 0, opacity: 0 });
    tl.set(q('.a2-orb-down'), { y: 0, opacity: 0 });
    tl.set(q('.a2-orb2'), { x: 0, opacity: 0 });
    tl.set(q('.a2-clock-hand'), { rotation: -90, transformOrigin: '50% 50%' });
    tl.set(q('.a2-tr0, .a2-tr1, .a2-tr2, .a2-tr3'), { opacity: 0.25 });

    // Beat 0: Rule B4 Agentic ARM Self-Correction Loop
    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.a2-b4'), { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 'beat0');
    tl.to(q('.a2-clock-hand'), { rotation: 162, duration: 1.0, ease: 'power2.inOut' }, 'beat0+=0.1');
    tl.to(q('.a2-tr0'), { opacity: 1, duration: 0.35 }, 'beat0');
    tl.to(q('.a2-arr1'), { opacity: 1, strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }, 'beat0+=0.3');
    tl.fromTo(
      q('.a2-orb1'),
      { x: 0, opacity: 1 },
      { x: 54, opacity: 1, duration: 0.85, ease: 'power1.inOut', repeat: 1 },
      'beat0+=0.4'
    );

    // Beat 1: Rule B6 Vendor SP Self-Elevation via Internal IPv6
    tl.to(q('.a2-b6'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, `+=${clipPace.hold * 0.55}`);
    tl.to(q('.a2-tr1'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.a2-arr-down'), { opacity: 1, strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 'beat1+=0.15');
    tl.fromTo(
      q('.a2-orb-down'),
      { y: 0, opacity: 1 },
      { y: 18, opacity: 1, duration: 0.65, ease: 'power1.inOut', repeat: 1 },
      'beat1+=0.2'
    );

    // Beat 2: Python-urllib/3.12 Adds 2028 Client Secrets
    tl.to(q('.a2-sec'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, `+=${clipPace.hold * 0.5}`);
    tl.to(q('.a2-tr2'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.a2-arr2'), { opacity: 1, strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }, 'beat2+=0.15');
    tl.fromTo(
      q('.a2-orb2'),
      { x: 0, opacity: 1 },
      { x: 52, opacity: 1, duration: 0.85, ease: 'power1.inOut', repeat: 1 },
      'beat2+=0.25'
    );

    // Beat 3: IP-Agnostic Sentinel KQL Role->Secret Join
    tl.to(q('.a2-kql'), { opacity: 1, duration: 0.45, stagger: 0.12, ease: 'power2.out' }, `+=${clipPace.hold * 0.45}`);
    tl.to(q('.a2-tr3'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-artex-step2"
      stageLabel="STEP 02 · B4 AGENTIC CLOUD RETRY & B6 VENDOR SP ESCALATION"
      mitreId="T1098.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 2 ARTEX B4 cloud retry and B6 vendor service principal escalation blueprint">
        <defs>
          <marker id="a2-arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
          </marker>
          <marker id="a2-arrow-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7" />
          </marker>
          <marker id="a2-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
        </defs>

        <FilmBackdrop prefix="a2" />

        {/* TOP HEADER */}
        <g transform="translate(28, 18)">
          <rect width="1144" height="42" rx="8" fill="#0d182b" stroke="#9f1239" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="42" rx="4" fill="#f43f5e" />
          <text x="20" y="26" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            CLOUD CONTROL PLANE · AZURE ARM &amp; MULTI-TENANT ENTRA ID (STORM-0940 / CONNECTWISE CASE)
          </text>
          <text x="1124" y="26" textAnchor="end" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="700">
            RULES B4 &amp; B6 · IP-AGNOSTIC KQL
          </text>
        </g>

        {/* COLUMN 1: RULE B4 AGENTIC RETRY */}
        <g transform="translate(32, 76)">
          <rect width="324" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="324" height="36" rx="12" fill="#23190d" />
          <text x="16" y="23" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · RULE B4 · 28–80s ARM RETRY
          </text>

          <g transform="translate(16, 48)">
            <g className="a2-b4">
              <rect width="292" height="190" rx="10" fill="#18120a" stroke="#f59e0b" strokeWidth="1.8" />
              <text x="14" y="25" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                LLM SELF-CORRECTING LOOP
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                t=0s: SP sign-in (No MFA)
              </text>
              <text x="14" y="76" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                t=4s: ARM 400 InvalidApiVersion
              </text>
              <text x="14" y="100" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                t=+42s: LLM fixes api-version
              </text>
              <text x="14" y="124" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                t=+42s: Key Vault 200 OK
              </text>
              <text x="14" y="152" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Signature 28–80s agentic pause
              </text>
              <text x="14" y="172" fill="#7dd3fc" fontFamily={FONT} fontSize="9.5">
                api-version=2023-07-01
              </text>

              {/* 28-80s Retry Clock Dial Graphic */}
              <g transform="translate(248, 134)">
                <circle cx="0" cy="0" r="30" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.2" />
                <path d="M 0 -24 A 24 24 0 0 1 20 14" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
                <g className="a2-clock-hand">
                  <line x1="0" y1="0" x2="0" y2="-20" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
                </g>
                <circle cx="0" cy="0" r="4" fill="#f59e0b" />
                <text x="0" y="14" textAnchor="middle" fill="#fbbf24" fontFamily={FONT} fontSize="8" fontWeight="800">
                  +42s
                </text>
              </g>
            </g>
          </g>

          <g transform="translate(16, 250)">
            <g className="cutaway-guts">
              <rect width="292" height="142" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.3" />
              <text x="14" y="25" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="800">
                WHY B4 EXPOSES LLM AGENTS
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                • Dumb scripts repeat 400 blindly
              </text>
              <text x="14" y="76" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                • Humans need minutes to debug
              </text>
              <text x="14" y="100" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                • LLM reads 4xx &amp; patches in 28–80s
              </text>
              <text x="14" y="124" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                AzureActivity 4xx -&gt; 200 KeyVault chain
              </text>
            </g>
          </g>
        </g>

        {/* DIRECTIONAL ARROW 1 (Col 1 -> Col 2) + FORWARD ORB */}
        <path
          className="a2-arr1"
          d="M 358 280 L 416 280"
          stroke="#f43f5e"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          markerEnd="url(#a2-arrow-rose)"
        />
        <g transform="translate(362, 280)">
          <circle className="a2-orb1" cx="0" cy="0" r="6" fill="#fda4af" stroke="#f43f5e" strokeWidth="2" />
        </g>

        {/* COLUMN 2: RULE B6 VENDOR SP & 2028 SECRET MINTING */}
        <g transform="translate(422, 76)">
          <rect width="356" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="356" height="36" rx="12" fill="#2a1220" />
          <text x="16" y="23" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · RULE B6 · VENDOR SP ESCALATION
          </text>

          {/* Upper Card: Vendor SP Global Admin via Internal IPv6 */}
          <g transform="translate(16, 48)">
            <g className="a2-b6">
              <rect width="324" height="156" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="1.8" />
              <text x="14" y="25" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                INNER IPv6 CORRIDOR · ~50 TENANTS
              </text>
              <text x="14" y="50" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                Actor: Cloud Backup Vendor SP
              </text>
              <text x="14" y="72" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Role: Self-Grant Global Admin
              </text>
              <text x="14" y="94" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Origin: MSFT Internal Private IPv6
              </text>
              <rect x="14" y="110" width="296" height="32" rx="6" fill="#0f172a" stroke="#38bdf8" strokeDasharray="4 3" />
              <text x="162" y="130" textAnchor="middle" fill="#7dd3fc" fontFamily={FONT} fontSize="10" fontWeight="700">
                IP ALLOW-LISTS COMPLETELY BYPASSED
              </text>
            </g>
          </g>

          {/* Internal Downward Directional Arrow (Role Grant -> Secret Add) */}
          <path
            className="a2-arr-down"
            d="M 178 206 L 178 232"
            stroke="#a855f7"
            strokeWidth="3"
            fill="none"
            markerEnd="url(#a2-arrow-violet)"
          />
          <g transform="translate(178, 208)">
            <circle className="a2-orb-down" cx="0" cy="0" r="4.5" fill="#d8b4fe" stroke="#a855f7" strokeWidth="1.5" />
          </g>

          {/* Lower Card: Python-urllib/3.12 2028 Secret Minting */}
          <g transform="translate(16, 238)">
            <g className="a2-sec">
              <rect width="324" height="154" rx="10" fill="#17142b" stroke="#a855f7" strokeWidth="1.8" />
              <text x="14" y="25" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                MINUTES LATER · 2028 KEY MINTING
              </text>
              <text x="14" y="50" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                UA: Python-urllib/3.12
              </text>
              <text x="14" y="72" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Adds 2028 Client Secrets (2-Year)
              </text>
              <text x="14" y="94" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                Sorted-GUID Graph Token Sweep
              </text>
              <text x="14" y="122" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Survives admin password resets
              </text>
              {/* Molded 2028 Crimson Key Icon */}
              <g transform="translate(262, 114)">
                <circle cx="-18" cy="0" r="11" fill="none" stroke="#f43f5e" strokeWidth="3.5" />
                <line x1="-7" y1="0" x2="34" y2="0" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="18" y1="0" x2="18" y2="10" stroke="#f43f5e" strokeWidth="3" />
                <line x1="28" y1="0" x2="28" y2="8" stroke="#f43f5e" strokeWidth="3" />
                <text x="8" y="-12" textAnchor="middle" fill="#fda4af" fontFamily={FONT} fontSize="8.5" fontWeight="800">
                  EXP 2028
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* DIRECTIONAL ARROW 2 (Col 2 -> Col 3) + FORWARD ORB */}
        <path
          className="a2-arr2"
          d="M 782 280 L 838 280"
          stroke="#10b981"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          markerEnd="url(#a2-arrow-emerald)"
        />
        <g transform="translate(786, 280)">
          <circle className="a2-orb2" cx="0" cy="0" r="6" fill="#6ee7b7" stroke="#10b981" strokeWidth="2" />
        </g>

        {/* COLUMN 3: IP-AGNOSTIC SENTINEL KQL */}
        <g transform="translate(844, 76)">
          <rect width="324" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="324" height="36" rx="12" fill="#0f2922" />
          <text x="16" y="23" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · SENTINEL KQL (k01–k08)
          </text>

          <g transform="translate(16, 48)">
            <g className="a2-kql">
              <rect width="292" height="168" rx="9" fill="#132620" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="25" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                IP-AGNOSTIC ROLE -&gt; SECRET JOIN
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10">
                AuditLogs | where OperationName
              </text>
              <text x="14" y="72" fill="#fbbf24" fontFamily={FONT} fontSize="10">
                has &quot;Add member to role&quot; (GlobalAdmin)
              </text>
              <text x="14" y="94" fill="#34d399" fontFamily={FONT} fontSize="10">
                | join kind=inner SecretAdds
              </text>
              <text x="14" y="114" fill="#e2e8f0" fontFamily={FONT} fontSize="10">
                on ActorAppId within 30 minutes
              </text>
              <text x="14" y="144" fill="#fb7185" fontFamily={FONT} fontSize="10" fontWeight="800">
                NO IP FILTER -&gt; CATCHES INTERNAL IPv6
              </text>
            </g>
          </g>

          <g transform="translate(16, 230)">
            <g className="a2-kql">
              <rect width="292" height="162" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
              <text x="14" y="25" fill="#7dd3fc" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                CLOUD CONTAINMENT ACTIONS
              </text>
              <text x="14" y="52" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Revoke vendor SP &amp; 2028 secrets
              </text>
              <text x="14" y="76" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                2. Audit multi-tenant GDAP scopes
              </text>
              <text x="14" y="100" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                3. Alert Python-urllib Graph calls
              </text>
              <text x="14" y="124" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Enforce Workload Identity CA
              </text>
              <text x="14" y="146" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Stops cross-tenant Graph token sweeps
              </text>
            </g>
          </g>
        </g>

        {/* LIVE 4-LINE TELEMETRY TRACE BAR */}
        <g transform="translate(32, 498)">
          <rect width="1136" height="122" rx="10" fill="#09101d" stroke="#1e293b" strokeWidth="1.5" />
          <text x="18" y="24" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="800" className="clip-label">
            ENTRA ID AUDITLOGS + AZUREACTIVITY · LIVE CORRELATION TRACE
          </text>
          <text className="a2-tr0" x="18" y="48" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
            &gt; [B4 +00s/+42s] No-MFA SP hits ARM 400 InvalidApiVersion -&gt; LLM retries api-version=2023-07-01 -&gt; KeyVault 200 OK
          </text>
          <text className="a2-tr1" x="18" y="69" fill="#fda4af" fontFamily={FONT} fontSize="10.5">
            &gt; [B6 +03m] Operation=&quot;Add member to role&quot; Role=&quot;Global Administrator&quot; Actor=VendorSP SrcIP=::ffff:internal-msft-ipv6
          </text>
          <text className="a2-tr2" x="18" y="90" fill="#d8b4fe" fontFamily={FONT} fontSize="10.5">
            &gt; [B6 +06m] Operation=&quot;Certificates and secrets management&quot; UA=&quot;Python-urllib/3.12&quot; SecretEndDate=2028-11-29
          </text>
          <text className="a2-tr3" x="18" y="111" fill="#6ee7b7" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            &gt; [KQL B6] IP-agnostic RoleGrants | join SecretAdds within 30m triggers CRITICAL Tier T1 Cloud Takeover Alert
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
