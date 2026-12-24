# Roadmap to 500 New Scenarios in Quality-Gated Batches (`ROADMAP-500`)

> **Document ID**: `ROADMAP-500`  
> **Scope**: Order, batch size, quality gates and stop rules for rebuilding 10 live scenarios and adding 500 new ones under `/modules/scenarios/**`, with their 3D scenes, 2D clips and whiteboards.  
> **Related Standards**: [`MOD-17`](../standards/17-bespoke-studio-redesign-pipeline-and-clean-slate-standard.md), [`MOD-18`](../standards/18-per-section-standalone-3d-diorama-and-engine-standard.md), [`MOD-09`](../standards/09-threejs-anime-visual-and-choreography-standard.md) · **Queue data**: [`roadmap-500.json`](./roadmap-500.json) · **Enforced By**: `/scripts/roadmap.mjs`, `/lib/roadmap-500.test.ts`

---

## 1. Purpose

Batches decide what is worked on next and when to stop. They do not mean that ten scenarios are written in one go: each scenario is still researched, designed, built and reviewed on its own.

The gates exist because quality has already dropped once in this repository. Five scenarios were produced together as "Batch #2" (Kerberoasting, Zerologon, DCSync, Log4Shell, DNS Tunneling). Measured on 2026-12-22:

- Their blueprints are 2–4 KB. The first four rebuilds have 17–24 KB.
- Their step scenes are near copies of each other. Log4Shell step 2 and Kerberoasting step 3 share 74% of their code structure and show the same three gears under a hood.
- 39 of the 49 step and memory scenes in the ten rebuilt scenarios exceed the 0.50 similarity limit used below. All five AMSI scenes stay under 0.40, so the limit is reachable.
- Every unit test passed while this was true.

```
 pick batch ──► per scenario, one at a time ───────────────► batch review ──► next batch
                sources ► blueprint ► build ► blind review        │
                   ▲                              │               │ too many failures
                   └────────── fix ◄── fail ──────┘               └──► STOP, fix the cause
```

---

## 2. Phases

| Phase | Batches | Content | Scenarios |
| :--- | :--- | :--- | ---: |
| Foundation | `B00` | Models, motion, capture tools, automatic registration | 0 |
| Pilot | `B01` | Log4Shell rebuilt to the new visual target | 1 |
| Live rebuilds | `B02`–`B03` | Four weakest scenarios rebuilt, five others raised | 9 |
| Existing queue | `B04`–`B24` | 44 flagship entries first, then the other 133 in sidebar order | 177 |
| New topics | `B22`–`B54` | 323 topics that are not in the old queue | 323 |

The two last phases overlap in `B22`–`B24` because a batch may not repeat a mechanism family. `process-hollowing` stays untouched, as `MOD-17` requires. Fourteen reserve topics replace queue entries that turn out to be duplicates.

Batch size grows only after the process has proved itself: 1, then 4 and 5, then 5 and 5, then 10.

---

## 3. Work Loop and Gates

At most four scenarios of a batch are in progress at once, each with its own author working in a separate copy of the project (`scripts/author-workspace.mjs`). Authors follow [`AUTHOR-GUIDE.md`](./AUTHOR-GUIDE.md). One integrator takes over their files one by one. An author never reviews their own scenario.

| Gate | When | Pass condition | Evidence in the quality record |
| :--- | :--- | :--- | :--- |
| **1. Sources** | Before the blueprint | At least 3 primary sources opened and read. CVE and technique IDs checked against CISA KEV or cve.org and the current MITRE release. | `sources`, `A5`, `C1` |
| **2. Blueprint** | Before any code | One page: the story and, for every section, place, people, props, what each phase changes and its cause. It names the finished scenarios in the same family and says what is physically different. | Blueprint file |
| **3. Similarity** | After the build | Every step scene scores below 0.50 against all other scenarios. | `A4` |
| **4. Silent review** | After the build, for the visual sample | A reviewer who has not seen the title gets frames with all text hidden and describes what happens. The description matches the mechanism. | `D1`, `D3` |
| **5. Pick-the-attack** | After the build, for the visual sample | The same reviewer picks the right mechanism out of five, four of them close relatives. | `D2` |
| **6. Frames** | After the build | Every section captured at 5 points and all 4 cameras at 1440×900. Nothing clips, floats, hides the subject or overlaps the HUD card. | `B1` to `B13`, `D4` |
| **7. Tests** | Before merge | Unit tests, lint and type check pass. No console errors. The site build runs once per batch. | `A1`, `B13` |

Every scenario goes through these gates right after it is built. Any defect must be repaired and inspected again before the scenario can be `DONE`. The inspection stations, repair procedure and records are defined in [`QUALITY-CONTROL.md`](./QUALITY-CONTROL.md). Each scenario has one quality record in `/docs/roadmap/qc/`.

Similarity compares code structure, so it catches copied scenes but cannot prove that a scene looks good. Gates 4 to 6 judge the picture.

The record also shows whether the first full round passed. That drives the stop rule in section 6.

---

### Fast Track Since `B02`

The user decided on 2026-12-23 to trade some variety and visual checking for speed. Scenes are built in ready-made places (`/components/three/kit/sets/`) that several scenarios share, and the blind review covers every place once plus a sample of each batch ([`QC-500`](./QUALITY-CONTROL.md) section 3). Facts, sources, similarity and all automatic checks stay mandatory for every scenario. The pilot `log4shell-dfir` stays as it is with 8 open defects and carries the status `KEPT`.

---

## 4. Foundation Exit Conditions (`B00`)

1. **Automatic registration**: a new scenario touches only its own folders. Today it also needs edits or regeneration in about 20 shared files, which blocks parallel work.
2. **Model kit**: real-scale people with a walking skeleton, vehicles, doors, racks, desks, tools and containers. Each model is built here or has a licence that allows redistribution, recorded next to the file. The kit holds parts, never finished rooms or scenes.
3. **Motion kit**: weight, anticipation, follow-through, foot contact and hand contact. Objects move because something moves them.
4. **Capture tool**: one command that renders every section at the points gate 6 needs, with and without text.
5. **Frame checks**: automatic detection of a hidden subject and of signs or labels under the HUD card.
6. **Technique IDs**: live scenarios moved off IDs that MITRE has retired. `T1562` and its sub-techniques no longer exist in ATT&CK 20.1.
7. **Hosting headroom**: build size, Worker startup time and static file count measured and projected to 511 scenarios. The Cloudflare Free plan allows 64 MiB uncompressed, 1 second of startup and 20,000 static files.
8. **Quality control**: every command in section 9 of [`QUALITY-CONTROL.md`](./QUALITY-CONTROL.md) works, all planted defects are found, and today's Log4Shell and Kerberoasting scenes are refused. This includes items 4 and 5 above.

---

## 5. Visual Target

The default is stylised realism inside `MOD-09`: toon shading and ink lines stay, while shapes, proportions, light and motion become realistic. Full photorealism would need a change to `MOD-09` and is not planned unless the user asks for it at the pilot.

| ❌ Seen in the live scenes | ✅ Required |
| :--- | :--- |
| A box with a text plate stands for a server, a van or a vault. | The object is recognisable with the text removed. |
| Props slide or rotate with nothing touching them. | A hand, arm, motor or gravity causes each movement. |
| All ten rebuilt scenarios use one shared room shell: back wall, four pillars, sign. | Each step has a place of its own that fits the action. |
| Only two of the eleven live scenarios build a person (`process-hollowing` and `amsi-reflective-dll`). | People appear where a person acts, and they walk, reach and look. |
| Signs sit under the top-left story card or are cut off at the top edge. | The subject is unobstructed from all four cameras. |
| Three spinning gears stand for "processing". | The movement is the mechanism: what is swapped, copied, forged or fooled is visible. |

---

## 6. Stop Rules and User Checkpoints

- **Stop inside a batch** when more than 20% of it fails its first review. The cause is written into `rootCause` of that batch and fixed in the kit, the standard or the process before the next scenario starts.
- **Replace a topic** when no distinct mechanism can be found for it. It becomes `MERGED` and a reserve topic takes its place. Ten queue entries are already marked with an overlap check.
- **Compare with the past** at the end of each batch: two finished scenarios from earlier batches are reviewed again next to the new ones. If the new ones are weaker, the batch stays open.
- **Do not shrink the work** to keep pace. A batch may take longer, but a gate is never skipped beyond the fast track above.

The user is asked once, after the pilot, because it sets the look for everything else. After that the work continues from batch to batch without individual blueprint approvals. Each finished batch leaves a report in `/docs/roadmap/batches/<batch>.md` with frames, failures, fixes and measured time. The user can stop, reorder or reject at any point.

---

## 7. Source Quality Warning

The old queue is a list of topics, not verified research. 49 of its rows carry the same two unrelated CVE numbers (`CVE-2023-36884`, `CVE-2024-21412`) as filler, and 20 rows cite the retired `T1562` family. The queue file here uses current technique IDs, but each `CVEs / Refs` entry must be checked at gate 1 before it reaches a page.

For the 323 new topics and the 14 reserve topics, all 124 CVE references were confirmed in CISA KEV or cve.org, and all technique IDs in ATT&CK 20.1 or ATLAS, on 2026-12-22. Their primary sources have not been read yet. That is gate 1 work.

---

## 8. Commands

```bash
node scripts/roadmap.mjs next                 # current batch and what each item must show
node scripts/roadmap.mjs set <id> BLUEPRINT   # PENDING, BLUEPRINT, BUILDING, REVIEW, FIXING, DONE, MERGED, KEPT
node scripts/roadmap.mjs similarity <id>      # gate 3 for one scenario
node scripts/roadmap.mjs check                # queue integrity and evidence for finished items
```

`check` refuses a `DONE` item without evidence, a batch that starts before the previous one is closed, and a closed batch without a report.

---

## 9. Batches

<!-- BATCHES:BEGIN generated by scripts/roadmap.mjs render -->

### B00 — Foundation (DONE)

Shared foundation. No scenario is written in this batch; section 4 of the roadmap lists its exit conditions.

### B01 — Pilot: Log4Shell rebuilt to the new visual target (0/1)

The user looks at this one before B02 starts. It sets the look for everything after it.

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #047 `log4shell-dfir` | `NETWORK_WEB` | T1190, CVE-2021-44228 | Log4Shell JNDI Injection to Reverse Shell (DFIR Log Trace) | `KEPT` |

### B02 — Rebuild the four weakest live scenarios (0/4)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #031 `ad-kerberoasting` | `ACTIVE_DIRECTORY` | T1558.003 | Active Directory Kerberoasting & Pass-the-Hash Lateral Movement | `BUILDING` |
| #037 `zerologon-netlogon-cve-2020-1472` | `ACTIVE_DIRECTORY` | T1210, CVE-2020-1472 | Secura, CISA & CrowdStrike — Active Directory "Zerologon": Netlogon AES-CFB8 All-Zero IV Takeover | `REVIEW` |
| #039 `dfir-dcsync-drsuapi-replication-eid4662` | `ACTIVE_DIRECTORY` | T1003.006 | Microsoft Security Auditing & CISA DFIR — Active Directory DCSync DRSUAPI Replication (EventID 4662) | `REVIEW` |
| #048 `dns-tunneling-exfil` | `NETWORK_WEB` | T1071.004 | DNS Tunneling C2 & High-Entropy Subdomain Data Exfiltration | `REVIEW` |

### B03 — Raise the other five live scenarios (0/5)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #020 `dfir-lsass-minidump-comsvcs-sysmon-eid10` | `MALWARE` | T1134 | Microsoft Sysinternals & Splunk SURGe DFIR — LSASS MiniDump via comsvcs.dll & Sysmon EventID 10 | `PENDING` |
| #016 `xz-utils-cve-2024-3094-backdoor` | `MALWARE` | T1195.002, CVE-2024-3094 | Andres Freund, Red Hat & Kaspersky — XZ Utils (liblzma) IFUNC sshd Supply Chain Backdoor | `PENDING` |
| #004 `3cx-desktopapp-supply-chain-lazarus` | `MALWARE` | T1195.002, CVE-2023-29059 | CrowdStrike, Kaspersky & Mandiant — Lazarus (SmoothOperator): 3CXDesktopApp Supply Chain & Gopuram | `PENDING` |
| #003 `ransomware-shadow-wipe` | `MALWARE` | T1486 | LockBit Ransomware Behavioral Analysis: VSS Wipe & Fast Encryption | `PENDING` |
| #002 `amsi-reflective-dll` | `MALWARE` | T1685 | Fileless AMSI Memory Bypass & Reflective DLL Injection | `PENDING` |

### B04 — Existing queue, flagship (0/5)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #030 `pikered-clr-profiler-trusted-binary-loader-chain` | `MALWARE` | T1553.005 | PikeRed Research & MITRE T1574.012 — Abusing the .NET CLR Profiler: VHDX MotW Bypass & Trusted-Binary Loader Chain (KeePass.exe -> clr.dll) | `PENDING` |
| #032 `ms-midnight-blizzard-oauth` | `ACTIVE_DIRECTORY` | T1098.003 | Microsoft Threat Intel — Midnight Blizzard (APT29): OAuth App Persistence & EWS Exfiltration | `PENDING` |
| #033 `ms-volt-typhoon-lotl` | `ACTIVE_DIRECTORY` | T1003.003 | Microsoft & CISA — Volt Typhoon: Living-off-the-Land ntdsutil IFM & netsh Portproxy | `PENDING` |
| #035 `printnightmare-spooler-cve-2021-34527` | `ACTIVE_DIRECTORY` | T1210, CVE-2021-34527 | Microsoft, Rapid7 & Elastic — Windows "PrintNightmare": RpcAddPrinterDriverEx Remote SYSTEM RCE | `PENDING` |
| #053 `cl0p-moveit-transfer-cve-2023-34362` | `NETWORK_WEB` | T1190, CVE-2023-34362 | Mandiant, Huntress & CISA — CL0P (FIN11): MOVEit Transfer SQLi, ISAPI Deserialization & LEMURLOOT | `PENDING` |

### B05 — Existing queue, flagship (0/5)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #038 `dfir-adcs-esc1-petitpotam-certificate-enrollment-eid4886` | `ACTIVE_DIRECTORY` | T1649 | SpecterOps, Microsoft ADV210003 & CISA DFIR — AD CS ESC1 SubjectAltName Spoofing & PKINIT Forensics (EID 4886 / 4768) | `PENDING` |
| #041 `dfir-golden-ticket-krbtgt-eid4768-4769-lifetime-anomaly` | `ACTIVE_DIRECTORY` | T1558.001 | Microsoft Defender for Identity, CERT-FR & MITRE DFIR — Kerberos Golden Ticket Forgery Forensics (EID 4768 / 4769) | `PENDING` |
| #058 `openssh-regreSSHion-cve-2024-6387` | `NETWORK_WEB` | T1190, CVE-2024-6387 | Qualys TRU & CISA — OpenSSH "regreSSHion": SIGALRM Async-Signal-Unsafe syslog() Heap RCE | `PENDING` |
| #060 `proxyshell-exchange-cve-2021-34473` | `NETWORK_WEB` | T1190, CVE-2021-34473 | DEVCORE, Mandiant & CISA — Microsoft Exchange "ProxyShell": Autodiscover SSRF to MailboxExport Webshell | `PENDING` |
| #062 `splunk-citrix-bleed-session-hijack` | `NETWORK_WEB` | T1190, CVE-2023-4966 | Splunk STRT, Mandiant & CISA — Citrix Bleed: NetScaler OOB Memory Leak & NSC_AAAC Hijack | `PENDING` |

### B06 — Existing queue, flagship (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #066 `unit42-panos-midnight-eclipse` | `NETWORK_WEB` | T1190, CVE-2024-3400 | Unit 42 — Operation MidnightEclipse: PAN-OS GlobalProtect RCE & UPSTYLE Backdoor | `PENDING` |
| #067 `unit42-star-blizzard-evilginx-aitm` | `NETWORK_WEB` | T1539 | Microsoft, Unit 42 & CISA — Star Blizzard / Storm-0539: Evilginx AiTM Cookie Theft | `PENDING` |
| #077 `aws-cognito-iam-passrole-privesc` | `CLOUD_SAAS` | T1098.001 | Rhino Security Labs, Datadog & AWS — IAM PassRole + Lambda CreateFunction Privilege Escalation & CloudTrail StopLogging | `PENDING` |
| #078 `aws-imdsv1-ssrf-capitalone-style` | `CLOUD_SAAS` | T1552.005 | AWS Security, Unit 42 & MITRE — EC2 Reverse-Proxy SSRF to IMDSv1 (169.254.169.254) IAM Role & S3 Exfiltration | `PENDING` |
| #082 `microsoft-storm-0558-msa-signing-key` | `CLOUD_SAAS` | T1606.002 | Microsoft Threat Intel, Wiz & CISA — Storm-0558: Acquired MSA Consumer Signing Key & Forged OWA/Exchange Online Tokens | `PENDING` |
| #104 `github-actions-tj-actions-changed-files-cve-2025-30066` | `SUPPLY_CHAIN_CICD` | T1195.002 | GitHub Actions tj-actions/changed-files Runner Memory Dump (CVE-2025-30066) | `PENDING` |
| #106 `kaseya-vsa-revil-cve-2021-30116` | `SUPPLY_CHAIN_CICD` | T1190 | Kaseya VSA MSP Zero-Day & REvil MsMpEng.exe Side-Loading (CVE-2021-30116) | `PENDING` |
| #110 `polyfill-io-cdn-domain-supply-chain` | `SUPPLY_CHAIN_CICD` | T1195.002 | cdn.polyfill.io CDN Domain Takeover & Conditional JS Injection (CVE-2024-38526) | `PENDING` |
| #116 `check-point-vpn-cve-2024-24919-info-leak` | `ZERO_DAY_APPLIANCES` | T1190 | Check Point Security Gateway /clients/MyCRL Path Traversal & AD Compromise (CVE-2024-24919) | `PENDING` |
| #117 `fortimanager-fgd-jump-cve-2024-47575` | `ZERO_DAY_APPLIANCES` | T1190 | FortiManager fgfmsd Unauthenticated API RCE ("FortiJump" CVE-2024-47575 / UNC5820) | `PENDING` |

### B07 — Existing queue, flagship (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #083 `okta-har-file-session-token-hijack` | `CLOUD_SAAS` | T1539 | Okta Security, Cloudflare & BeyondTrust — Support Case .har File sid Session Token Theft & Admin API Token Minting | `PENDING` |
| #084 `snowflake-unc5537-saas-extortion` | `CLOUD_SAAS` | T1078.004 | Mandiant & Snowflake — UNC5537 Campaign: Infostealer Credential Replay & FROSTBITE (Rapeflake) Exfiltration | `PENDING` |
| #114 `solarwinds-sunburst-orion-supply-chain` | `SUPPLY_CHAIN_CICD` | T1195.002 | SolarWinds SUNSPOT Build Hijack & SUNBURST Backdoor (APT29) | `PENDING` |
| #124 `aukill-edr-killer-procxp152-byovd` | `KERNEL_FIRMWARE_BYOVD` | T1543.003 | AuKill EDR Killer Abusing Signed Sysinternals PROCEXP152.SYS (BYOVD) | `PENDING` |
| #125 `blacklotus-uefi-bootkit-cve-2022-21894` | `KERNEL_FIRMWARE_BYOVD` | T1542.003 | BlackLotus UEFI Bootkit Baton Drop Secure Boot Bypass (CVE-2022-21894) | `PENDING` |
| #133 `linux-bpfdoor-ebpf-socket-filter-apt` | `KERNEL_FIRMWARE_BYOVD` | T1036.004 | BPFDoor Passive Linux Rootkit & Classic BPF Magic Packet Filter (Red Menshen) | `PENDING` |
| #136 `akira-ransomware-cisco-anyconnect-esxi` | `RANSOMWARE_EXTORTION` | T1133 | Akira Ransomware Cisco ASA VPN Breach & ESXi Hypervisor Encryption (AA24-109A) | `PENDING` |
| #137 `alphv-blackcat-sphynx-rust-impacket-exmatter` | `RANSOMWARE_EXTORTION` | T1048.002 | CISA AA23-353A, Mandiant & Microsoft — ALPHV / BlackCat (Sphynx) Rust Ransomware, ExMatter Exfiltration & ESXi/Windows Encryption | `PENDING` |
| #146 `hermeticwiper-ukraine-easeus-mbr-wipe` | `RANSOMWARE_EXTORTION` | T1068 | Sandworm HermeticWiper Signed EaseUS Driver (empntdrv.sys) MBR & NTFS $MFT Destruction | `PENDING` |
| #160 `docker-var-run-docker-sock-mounted-socket-breakout-audit` | `CONTAINERS_KUBERNETES` | T1613 | Docker Security, CNCF Falco & MITRE — Container Mounted /var/run/docker.sock Unix Socket Escalation Audit | `PENDING` |

### B08 — Existing queue, flagship (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #085 `sysdig-scarleteel-aws-eks-terraform` | `CLOUD_SAAS` | T1610 | Sysdig TRT, Permiso & Unit 42 — SCARLETEEL Operation: Kubernetes Pod RCE, AWS Terraform .tfstate Theft & Pacu Pivot | `PENDING` |
| #152 `ransomhub-edrkiller-tdsskiller-golocks` | `RANSOMWARE_EXTORTION` | T1685 | CISA AA24-242A, Symantec & Mandiant — RansomHub Ransomware: Kaspersky TDSSKiller / EDRKillShifter BYOVD, Safe-Mode Boot & Curve25519 Encryption | `PENDING` |
| #164 `k8s-ingress-nginx-admission-webhook-audit-cve-2025-1974` | `CONTAINERS_KUBERNETES` | T1190 | Kubernetes Official Advisory, Wiz & CISA KEV — Ingress-NGINX Admission Controller Configuration Validation Audit (CVE-2025-1974) | `PENDING` |
| #167 `runc-leaky-vessels-cwd-fd-escape-cve-2024-21626` | `CONTAINERS_KUBERNETES` | T1611 | OpenContainers Security Advisory, Snyk & CISA KEV — runc File Descriptor Leak & Host Filesystem Breakout Analysis (CVE-2024-21626) | `PENDING` |
| #169 `ics-industroyer2-iec-60870-5-104-substation-telemetry` | `ICS_OT_SCADA` | T1489 | CERT-UA #4435, ESET & CISA ICS — Industroyer2 IEC 60870-5-104 Substation Telecontrol & Protection Relay Forensics | `PENDING` |
| #171 `ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit` | `ICS_OT_SCADA` | T1574.001 | CISA ICS-ALERT-10-196-01, Symantec Dossier & MITRE ICS — SIMATIC STEP 7 s7otbxdx.dll Interception & S7comm PLC Logic Audit | `PENDING` |
| #175 `mobile-pegasus-forcedentry-imessage-jbigh2-blastdoor-forensics` | `MOBILE_TELECOM_SPYWARE` | T1203 | Citizen Lab FORCEDENTRY, Google Project Zero & Apple CVE-2021-30860 — iOS JBIG2 Stream & MVT Shutdown/DataUsage Forensics | `PENDING` |
| #177 `telecom-salt-typhoon-diameter-5g-http2-sbi-core-network-audit` | `MOBILE_TELECOM_SPYWARE` | T1528 | CISA/NSA/FBI Telecom Guidance, GSMA FS.31 & ENISA 5G — 5G Core Service-Based Interface (SBI) NRF/UDM & Diameter Roaming Audit | `PENDING` |
| #180 `db-postgresql-psql-utf8-escaping-copy-program-cve-2025-1094` | `DATABASE_DATA_PLATFORMS` | T1190 | PostgreSQL Security Team, Rapid7 & CISA KEV — PostgreSQL UTF-8 Quote Escaping & COPY FROM PROGRAM Forensics (CVE-2025-1094) | `PENDING` |
| #181 `db-redis-lua-sandbox-debian-liblua-cve-2022-0543` | `DATABASE_DATA_PLATFORMS` | T1046 | Debian DSA-5081, NIST NVD & CISA KEV — Redis Lua Sandbox package.loadlib Escape & ReplicaOf Forensics (CVE-2022-0543) | `PENDING` |

### B09 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #172 `ics-trisis-triton-schneider-triconex-sis-telemetry` | `ICS_OT_SCADA` | T1036.005 | CISA ICS-ALERT-17-356-01, Mandiant & Dragos — TRISIS / TRITON Safety Instrumented System (SIS) TriStation Protocol Forensics | `PENDING` |
| #186 `ai-rag-indirect-prompt-injection-mcp-tool-audit` | `AI_LLM_MLOPS_SECURITY` | T1190 | OWASP LLM01:2025, NIST AI 100-2 & MITRE ATLAS AML.T0051 — Indirect Prompt Injection via RAG Vector Retrieval & Agent/MCP Tool Audit | `PENDING` |
| #187 `ai-shadowray-ray-jobs-api-gpu-cluster-cve-2023-48022` | `AI_LLM_MLOPS_SECURITY` | T1046 | Oligo ShadowRay Research, NIST NVD & MITRE ATLAS AML.T0018 — Ray AI Framework Unauthenticated Jobs API & GPU Cluster Forensics (CVE-2023-48022) | `PENDING` |
| #188 `jeffreyappel-artex-llm-multi-agent-machine-speed-defender-xdr` | `AI_LLM_MLOPS_SECURITY` | T1595.002 | Jeffrey Appel & Microsoft Threat Intel — ARTEX Multi-Agent LLM Framework: Machine-Speed Kill-Chain Compression, Storm-0940 Spray & Defender XDR Disruption | `PENDING` |
| #005 `elastic-apt41-dustpan-stealthvector` | `MALWARE` | T1620 | Elastic & Mandiant — APT41 (Brass Typhoon): DodgeBox, Call-Stack Spoofing & DUSTPAN Loader | `PENDING` |
| #006 `elastic-grimresource-msc` | `MALWARE` | T1218.014 | Elastic Security Labs — GrimResource: MMC & apds.dll XSS-to-RCE Execution | `PENDING` |
| #008 `kaspersky-lazarus-byovd-fudmodule` | `MALWARE` | T1068, CVE-2024-21338 | Kaspersky, Microsoft & Avast — Lazarus Group (Diamond Sleet): appid.sys Zero-Day & FUDModule Rootkit | `PENDING` |
| #034 `nopac-samaccountname-cve-2021-42278-42287` | `ACTIVE_DIRECTORY` | T1068, CVE-2021-42287 | Microsoft, CrowdStrike & Splunk — Active Directory "noPac": sAMAccountName Spoofing & KDC Impersonation | `PENDING` |
| #036 `unit42-scattered-spider-cloud` | `ACTIVE_DIRECTORY` | T1078.004 | Unit 42 & CISA — Scattered Spider (Muddled Libra): SSO MFA Fatigue, RMM & AWS/ESXi Pivot | `PENDING` |
| #040 `dfir-dpapi-masterkey-lsass-browser-vault-forensics` | `ACTIVE_DIRECTORY` | T1555.004 | Microsoft DPAPI, SpecterOps & Elastic DFIR — DPAPI MasterKey Backup RPC & Browser/Vault Credential Theft (EID 4692 / 4693) | `PENDING` |

### B10 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #007 `elastic-lotus-blossom-chrysalis` | `MALWARE` | T1574.001 | Elastic Security Labs — Lotus Blossom APT: WinGUp DLL Side-Loading & CHRYSALIS Backdoor | `PENDING` |
| #009 `kaspersky-operation-triangulation` | `MALWARE` | T1203, CVE-2023-41990 | Kaspersky GReAT — Operation Triangulation: Zero-Click Font Exploit, MMIO & TriangleDB · **Overlap check:** `mobile-operation-triangulation-ios-shutdown-log-mvt-forensics` | `PENDING` |
| #011 `macos-gatekeeper-achilles-cve-2022-42821` | `MALWARE` | T1222.002, CVE-2022-42821 | Microsoft Threat Intel & Jamf — macOS Gatekeeper "Achilles" Bypass via AppleDouble Restrictive ACLs | `PENDING` |
| #042 `dfir-ntds-dit-vssadmin-esentutl-extraction` | `ACTIVE_DIRECTORY` | T1003.003 | CISA & Microsoft DFIR — Volume Shadow Copy & esentutl.exe NTDS.dit Extraction Forensics | `PENDING` |
| #043 `dfir-rdp-lateral-movement-tsclient-bitmap-cache` | `ACTIVE_DIRECTORY` | T1021.001 | SANS DFIR & Microsoft Event Log — RDP Lateral Movement, Session Reconnection & BMC Bitmap Cache Forensics | `PENDING` |
| #044 `dfir-smb-ntlm-relay-petitpotam-efs-lsarpc-coercion` | `ACTIVE_DIRECTORY` | T1187 | Microsoft KB5005413, CERT-FR & CISA DFIR — MS-EFSRPC PetitPotam Coercion (Zeek dce_rpc) & NTLM Relay Forensics (EID 4624) | `PENDING` |
| #049 `apache-activemq-cve-2023-46604-openwire` | `NETWORK_WEB` | T1190, CVE-2023-46604 | Rapid7, Huntress & Trend Micro — Apache ActiveMQ OpenWire ExceptionResponse Deserialization RCE | `PENDING` |
| #050 `atlassian-confluence-cve-2023-22515-storm0062` | `NETWORK_WEB` | T1190, CVE-2023-22515 | Microsoft, Rapid7 & CISA — Storm-0062: Atlassian Confluence XWork OGNL Setup Reset & OSGi Webshell | `PENDING` |
| #051 `barracuda-esg-cve-2023-2868-unc4841` | `NETWORK_WEB` | T1190, CVE-2023-2868 | Mandiant & CISA — UNC4841: Barracuda ESG .tar Command Injection, SALTWATER & SEASPY Backdoors | `PENDING` |
| #080 `gcp-service-account-hmac-key-pivot` | `CLOUD_SAAS` | T1098.001 | Mandiant, Wiz & Google Cloud — GCP iam.serviceAccountKeys.create & serviceAccounts.actAs Impersonation Escalation | `PENDING` |

### B11 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #010 `kaspersky-toddycat-eset-dll` | `MALWARE` | T1574.001, CVE-2024-11859 | Kaspersky GReAT — ToddyCat APT: ESET Scanner DLL Proxying (CVE-2024-11859) & TCESB Loader | `PENDING` |
| #012 `ms-forest-blizzard-gooseegg` | `MALWARE` | T1068, CVE-2022-38028 | Microsoft Threat Intel — Forest Blizzard (APT28): Print Spooler CVE-2022-38028 & GooseEgg | `PENDING` |
| #013 `ms-salt-typhoon-telecom` | `MALWARE` | T1014 | Microsoft & Kaspersky — Salt Typhoon (GhostEmperor): Demodex Rootkit & Telecom Core Capture · **Overlap check:** `telecom-salt-typhoon-diameter-5g-http2-sbi-core-network-audit` | `PENDING` |
| #045 `dfir-smb-psexec-named-pipe-eid5145-7045` | `ACTIVE_DIRECTORY` | T1021.002 | Microsoft & CISA DFIR — SMB ADMIN$ Share, PSEXESVC Named Pipe & Service Install Forensics (EID 5145 / 7045) | `PENDING` |
| #052 `cisco-ios-xe-cve-2023-20198-badimplant` | `NETWORK_WEB` | T1190, CVE-2023-20198 | Cisco Talos, VulnCheck & CISA — Cisco IOS XE Web UI Zero-Day Chain & "BadCandy" Lua Implant | `PENDING` |
| #054 `f5-bigip-request-smuggling` | `NETWORK_WEB` | T1190, CVE-2023-46747 | F5 Security & Mandiant — F5 BIG-IP TMUI AJP Request Smuggling to Root RCE | `PENDING` |
| #055 `fortra-goanywhere-mft-cve-2023-0669-cl0p` | `NETWORK_WEB` | T1190, CVE-2023-0669 | Huntress, Mandiant & CISA — CL0P (TA505): Fortra GoAnywhere MFT LicenseServlet Deserialization RCE | `PENDING` |
| #079 `azure-ad-connect-pass-the-certificate` | `CLOUD_SAAS` | T1556.007 | SpecterOps, Mandiant & Microsoft — Entra Connect (Azure AD Connect) MSOL_ DKM Decryption & Seamless SSO Silver Ticket | `PENDING` |
| #081 `k8s-runc-cve-2024-21626-leaky-vessels` | `CLOUD_SAAS` | T1611, CVE-2024-21626 | Snyk, OpenContainers & Sysdig — "Leaky Vessels" runc WORKDIR (/proc/self/fd/7) Host File-Descriptor Container Escape · **Overlap check:** `runc-leaky-vessels-cwd-fd-escape-cve-2024-21626` | `PENDING` |
| #086 `cloud-aws-eks-aws-auth-configmap-system-masters-audit` | `CLOUD_SAAS` | T1078.004 | AWS EKS Security, Unit 42 & MITRE — Amazon EKS aws-auth ConfigMap system:masters RBAC Audit | `PENDING` |

### B12 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #014 `talos-fortinet-coathanger-apt` | `MALWARE` | T1190, CVE-2024-21762 | NCSC-NL, Talos & Mandiant — China-Nexus APT: FortiOS SSL-VPN & COATHANGER Persistent RAT | `PENDING` |
| #015 `windows-clfs-ransomware-cve-2023-28252-nokoyawa` | `MALWARE` | T1068, CVE-2023-28252 | Kaspersky GReAT & Microsoft — Windows CLFS.sys Kernel Zero-Day EoP & Nokoyawa Ransomware | `PENDING` |
| #017 `dfir-bitsadmin-qmgr-persistence-bits-client` | `MALWARE` | T1197 | Microsoft & Mandiant DFIR — BITS Job Persistence & qmgr.db SetNotifyCmdLine Forensics (EventID 59 / 60 / 3) | `PENDING` |
| #046 `dfir-winrm-wsman-remote-powershell-eid91-4624` | `ACTIVE_DIRECTORY` | T1021.006 | Microsoft WinRM, CrowdStrike & SigmaHQ DFIR — WinRM / WS-Management Lateral Movement & wsmprovhost.exe Forensics | `PENDING` |
| #056 `juniper-junos-jweb-cve-2023-36845-chain` | `NETWORK_WEB` | T1190, CVE-2023-36845 | watchTowr, VulnCheck & CISA — Juniper Junos OS J-Web: PHPRC "/dev/fd/0" Fileless Pre-Auth RCE | `PENDING` |
| #057 `mandiant-apt29-teamcity-jetstream` | `NETWORK_WEB` | T1190, CVE-2023-42793 | Mandiant & CISA — APT29 (Midnight Blizzard): JetBrains TeamCity RCE & GraphicalProton | `PENDING` |
| #061 `sharepoint-cve-2023-29357-24955-chain` | `NETWORK_WEB` | T1190, CVE-2023-29357 | STAR Labs, Rapid7 & CISA — Microsoft SharePoint: JWT "alg:none" Auth Bypass to BCS RCE Chain | `PENDING` |
| #087 `cloud-aws-s3-kms-external-account-encryption-extortion-audit` | `CLOUD_SAAS` | T1619 | Halcyon, AWS Security & MITRE — AWS S3 Server-Side KMS External Key (SSE-KMS) Re-Encryption Audit | `PENDING` |
| #088 `cloud-aws-sts-federation-token-console-signin-audit` | `CLOUD_SAAS` | T1550.001 | AWS CIRT, Datadog & MITRE — AWS STS GetFederationToken Console Sign-In Bypass & IAM Policy Audit | `PENDING` |
| #089 `cloud-azure-vm-custom-script-extension-managed-identity-audit` | `CLOUD_SAAS` | T1059 | Microsoft Defender for Cloud, Mandiant & MITRE — Azure VM CustomScriptExtension & IMDS Managed Identity Token Audit | `PENDING` |

### B13 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #018 `dfir-linux-auditd-pam-sshd-authorized-keys-persistence` | `MALWARE` | T1098.004 | Red Hat, CISA & MITRE DFIR — Linux auditd SSH authorized_keys & PAM Module Persistence Forensics | `PENDING` |
| #021 `dfir-ntfs-timestomp-mft-si-fn-mismatch-eid2` | `MALWARE` | T1070.006 | SANS DFIR & Microsoft Sysmon — NTFS $MFT $STANDARD_INFORMATION vs $FILE_NAME Timestomping (Sysmon EventID 2) | `PENDING` |
| #022 `dfir-powershell-eid4104-4103-clm-downgrade-forensics` | `MALWARE` | T1685 | Microsoft PowerShell Team, CISA & Mandiant DFIR — PowerShell EventID 4104 / 4103, Engine v2.0 Downgrade & PSReadLine History | `PENDING` |
| #059 `papercut-ng-cve-2023-27350-bl00dy` | `NETWORK_WEB` | T1190, CVE-2023-27350 | Horizon3.ai, CISA & Microsoft — PaperCut MF/NG SetupCompleted Auth Bypass & Rhino JS SYSTEM RCE | `PENDING` |
| #063 `splunk-ivanti-connect-secure` | `NETWORK_WEB` | T1190, CVE-2024-21887 | Splunk STRT & Mandiant — Ivanti Connect Secure (UNC5221): Auth Bypass, RCE & ZIPLINE Backdoor | `PENDING` |
| #065 `talos-arcanedoor-asa` | `NETWORK_WEB` | T1542, CVE-2024-20353 | Cisco Talos — ArcaneDoor (UAT4356): Cisco ASA Zero-Days, Line Dancer & Line Runner | `PENDING` |
| #090 `cloud-entra-id-conditional-access-device-code-phishing-audit` | `CLOUD_SAAS` | T1528 | Microsoft Defender TI, CISA & MITRE — Entra ID OAuth 2.0 Device Code Flow (/devicecode) Token Audit | `PENDING` |
| #091 `cloud-gcp-cloud-build-default-service-account-artifact-audit` | `CLOUD_SAAS` | T1648 | Google Cloud Security, Wiz & MITRE — GCP Cloud Build Default Service Account & Artifact Registry Audit | `PENDING` |
| #092 `cloud-github-actions-pull-request-target-oidc-token-audit` | `CLOUD_SAAS` | T1195.002 | GitHub Security Lab, CISA & MITRE — GitHub Actions pull_request_target Workflow & Cloud OIDC Token Audit | `PENDING` |
| #102 `circleci-oauth-github-token-rotation-breach` | `SUPPLY_CHAIN_CICD` | T1539 | CircleCI Official Security Alert, GitHub Security & CISA — CircleCI CI/CD Supply Chain Breach: Engineer macOS Infostealer, 2FA Session Theft & Customer Vault Exfiltration | `PENDING` |

### B14 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #019 `dfir-linux-systemd-generator-cron-udev-persistence` | `MALWARE` | T1543.002 | Freedesktop Systemd Spec & Elastic DFIR — Linux systemd Generator (/run/systemd/generator) & Unit Persistence Forensics | `PENDING` |
| #025 `dfir-shimcache-amcache-execution-artifact-triage` | `MALWARE` | T1059.003 | Mandiant, ANSSI & SANS DFIR — Application Compatibility Shimcache (AppCompatCache) & Amcache.hve Triage | `PENDING` |
| #026 `dfir-vhd-iso-motw-bypass-zone-identifier-forensics` | `MALWARE` | T1566.002 | Microsoft Threat Intel & Elastic DFIR — ISO / VHD Virtual Disk Mount, Zone.Identifier ADS & LNK Shellbags Forensics | `PENDING` |
| #064 `splunk-screenconnect-slashandgrab` | `NETWORK_WEB` | T1190, CVE-2024-1709 | Splunk STRT & Huntress — ConnectWise ScreenConnect "SlashAndGrab" Auth Bypass & RMM RCE | `PENDING` |
| #068 `vmware-vcenter-cve-2023-34048-unc3886` | `NETWORK_WEB` | T1190, CVE-2023-34048 | Mandiant, VMware & CISA — UNC3886: vCenter vmdird Out-of-Bounds Write & ESXi VIRTUALPITA Backdoor | `PENDING` |
| #069 `zyxel-firewall-cve-2023-28771-ike-rce` | `NETWORK_WEB` | T1190, CVE-2023-28771 | TRAPA Security, Rapid7 & CISA — Zyxel Firewall Pre-Auth IKEv2 Packet Decoder Command Injection | `PENDING` |
| #093 `cloud-m365-sharepoint-ediscovery-compliance-search-export-audit` | `CLOUD_SAAS` | T1098.003 | Microsoft Purview DFIR, CISA & MITRE — M365 Purview New-ComplianceSearch & eDiscovery Export Audit | `PENDING` |
| #094 `cloud-midnight-blizzard-oauth-legacy-test-app-audit` | `CLOUD_SAAS` | T1110.003 | Microsoft Threat Intel & CISA ED 24-02 — Midnight Blizzard Legacy OAuth Test Application & Exchange Online EWS Audit · **Overlap check:** `ms-midnight-blizzard-oauth` | `PENDING` |
| #096 `dfir-aws-cloudtrail-iam-shadow-admin-passrole-lambda` | `CLOUD_SAAS` | T1098.001 | AWS CIRT & CISA Cloud DFIR — AWS IAM PassRole + Lambda Privilege Escalation & StopLogging Tampering · **Overlap check:** `aws-cognito-iam-passrole-privesc` | `PENDING` |
| #103 `codecov-bash-uploader-ci-env-exfil` | `SUPPLY_CHAIN_CICD` | T1195.002 | Codecov Bash Uploader CI/CD Environment Variable Exfiltration | `PENDING` |

### B15 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #023 `dfir-printspooler-spl-shd-spool-file-persistence` | `MALWARE` | T1547.012 | Microsoft Print Spooler, Kaspersky & MITRE DFIR — Print Spooler Port Monitor & .SPL/.SHD Spool Forensics (EID 307 / 808) | `PENDING` |
| #027 `dfir-wer-silentprocessexit-localdumps-registry-hijack` | `MALWARE` | T1546.012 | Microsoft WER, Mandiant & Elastic DFIR — IFEO SilentProcessExit & WerFault.exe LSASS Dump Hijack (Sysmon EID 12 / 13) | `PENDING` |
| #028 `dfir-windows-prefetch-srum-network-execution-trace` | `MALWARE` | T1036.005 | NIST SP 800-86 & SANS DFIR — Windows Prefetch (MAM .pf) & SRUM (SRUDB.dat) Execution & Exfiltration Trace | `PENDING` |
| #070 `dfir-apache-tomcat-ghostcat-ajp-manager-war-deployment` | `NETWORK_WEB` | T1190 | Apache Tomcat Security & CISA DFIR — Tomcat AJP Ghostcat (CVE-2020-1938) & /manager/text/deploy WAR Forensics | `PENDING` |
| #071 `dfir-exchange-ews-autodiscover-proxylogon-iis-forensics` | `NETWORK_WEB` | T1190 | Microsoft MSTIC, Volexity & CISA ED 21-02 DFIR — Exchange HttpProxy, MSExchange Management & OAB Webshell Forensics | `PENDING` |
| #072 `dfir-iis-w3wp-http-sys-kernel-cache-in-memory-webshell` | `NETWORK_WEB` | T1505.004 | Microsoft Exchange/IIS IR, ESET & Unit 42 DFIR — IIS HTTP.sys Kernel URI Registration & In-Memory Module Forensics | `PENDING` |
| #095 `cloud-salesforce-connected-app-oauth-bulk-api-export-audit` | `CLOUD_SAAS` | T1528 | Salesforce Security, Mandiant & MITRE — SaaS Connected App OAuth Scope Escalation & Bulk API 2.0 Export Audit | `PENDING` |
| #098 `dfir-entra-id-prt-roadtools-device-registration-forensics` | `CLOUD_SAAS` | T1528 | Microsoft MSRC & Dirk-jan Mollema DFIR — Entra ID Primary Refresh Token (PRT) & Rogue Device Registration Forensics | `PENDING` |
| #099 `dfir-gcp-cloud-audit-service-account-key-impersonation` | `CLOUD_SAAS` | T1078.004 | Google Cloud Mandiant IR & MITRE DFIR — GCP Cloud Audit ServiceAccountKey Creation & Impersonation Chain Forensics · **Overlap check:** `gcp-service-account-hmac-key-pivot` | `PENDING` |
| #105 `jetbrains-teamcity-cve-2024-27198-supply-chain-build-poisoning` | `SUPPLY_CHAIN_CICD` | T1190 | Rapid7, JetBrains & CISA AA24-249A — JetBrains TeamCity Auth Bypass (CVE-2024-27198) to CI/CD Build Pipeline Poisoning & Signed Release Tampering | `PENDING` |

### B16 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #024 `dfir-schtasks-xml-registry-taskcache-forensics` | `MALWARE` | T1053.005 | Microsoft MSTIC & SANS DFIR — Scheduled Task Creation & TaskCache SD Descriptor Deletion (EventID 4698 / Sysmon EID 12) | `PENDING` |
| #073 `dfir-mssql-xp-cmdshell-sp-oacreate-sqlservr-audit-trace` | `NETWORK_WEB` | T1059.003 | Microsoft SQL Server Security & Mandiant DFIR — MSSQL xp_cmdshell / Ole Automation Reconfiguration (EventID 15457) & sqlservr.exe Forensics | `PENDING` |
| #075 `dfir-sharepoint-iis-viewstate-losformatter-deserialization` | `NETWORK_WEB` | T1190 | Microsoft MSRC & CISA KEV DFIR — ASP.NET / SharePoint __VIEWSTATE MachineKey LosFormatter Deserialization Forensics | `PENDING` |
| #076 `dfir-zeek-ja3-ja4-cobalt-strike-malleable-c2-beaconing` | `NETWORK_WEB` | T1071.001 | Salesforce JA3, FoxIO JA4+ & CISA DFIR — Zeek ssl.log JA3/JA4 Fingerprint & Malleable C2 Jitter Beaconing Forensics | `PENDING` |
| #097 `dfir-aws-cloudtrail-imdsv1-ssrf-s3-exfiltration-forensics` | `CLOUD_SAAS` | T1552.005 | AWS CIRT & Unit 42 DFIR — AWS CloudTrail IMDSv1 Role Theft, Off-Instance Replay & S3 Data Events Forensics · **Overlap check:** `aws-imdsv1-ssrf-capitalone-style` | `PENDING` |
| #100 `dfir-kubernetes-kube-audit-privileged-pod-hostpath-escape` | `CLOUD_SAAS` | T1613 | NSA/CISA Kubernetes Guide & CNCF Falco DFIR — Kubernetes Audit Log Privileged Pod & hostPath Container Escape | `PENDING` |
| #101 `dfir-m365-unified-audit-log-mailitemsaccessed-new-inboxrule` | `CLOUD_SAAS` | T1564.008 | Microsoft IR & CISA AA23-320A DFIR — M365 Purview Unified Audit Log MailItemsAccessed & New-InboxRule Forensics | `PENDING` |
| #107 `ledger-connect-kit-npmjs-drainer` | `SUPPLY_CHAIN_CICD` | T1195.001 | Ledger Connect-Kit NPM Compromise & Web3 WalletConnect Drainer | `PENDING` |
| #111 `pypi-pytorch-torchtriton-dependency-confusion-supply-chain` | `SUPPLY_CHAIN_CICD` | T1195.001 | PyTorch Official Security Advisory, Sonatype & MITRE T1195.001 — PyTorch torchtriton Nightly Dependency Confusion Supply Chain Attack & h4ck.cfd DNS Exfiltration | `PENDING` |
| #112 `pypi-ultralytics-github-pwnrequest` | `SUPPLY_CHAIN_CICD` | T1195.002 | Ultralytics PyPI AI Package GitHub Actions PwnRequest & Token Compromise | `PENDING` |

### B17 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #029 `dfir-wmi-event-subscription-persistence-sysmon` | `MALWARE` | T1546.003 | Microsoft Sysmon & Mandiant DFIR — WMI Permanent Event Subscription Persistence (EventID 19 / 20 / 21) | `PENDING` |
| #074 `dfir-postgresql-copy-from-program-pg-log-auditd-trace` | `NETWORK_WEB` | T1078 | PostgreSQL Security & SigmaHQ DFIR — PostgreSQL COPY FROM PROGRAM & Large Object (pg_largeobject) Execution Forensics | `PENDING` |
| #108 `lottie-player-npm-ace-supply-chain-2024` | `SUPPLY_CHAIN_CICD` | T1195.002 | LottieFiles Incident Report, Snyk & Wiz — @lottiefiles/lottie-player NPM Supply Chain Compromise, Unpinned CDN Propagation & Web3 Drainer Injection | `PENDING` |
| #115 `array-networks-ag-vxag-cve-2023-28461` | `ZERO_DAY_APPLIANCES` | T1190 | Array Networks AG SSL VPN X-AN-FILESHARE flags Header Bypass & LODEINFO (CVE-2023-28461) | `PENDING` |
| #121 `sophos-firewall-cve-2022-3236-asnarok` | `ZERO_DAY_APPLIANCES` | T1190 | Sophos Firewall User Portal/Webadmin JSON Code Injection (CVE-2022-3236 / DriftingCloud) | `PENDING` |
| #122 `versa-director-sdwan-guiclient-jar-upload-cve-2024-39717-audit` | `ZERO_DAY_APPLIANCES` | T1190 | Black Lotus Labs (Volt Typhoon), CISA KEV & Versa Advisory — Versa Director SD-WAN Port 4566 Favicon Upload & Java Agent Audit (CVE-2024-39717) | `PENDING` |
| #126 `crowdstrike-poortry-burntcigar-byovd` | `KERNEL_FIRMWARE_BYOVD` | T1553.002 | STONESTOP & POORTRY / BURNTCIGAR WHQL-Signed Kernel Callback Wiper | `PENDING` |
| #127 `dfir-linux-ebpf-bpfdoor-raw-socket-magic-packet-forensics` | `KERNEL_FIRMWARE_BYOVD` | T1036.004 | PwC, CrowdStrike & Elastic DFIR — Linux BPFDoor Raw Socket Filter, /dev/shm Masquerading & /proc/net/packet Forensics · **Overlap check:** `linux-bpfdoor-ebpf-socket-filter-apt` | `PENDING` |
| #128 `dfir-linux-ld-so-preload-userland-rootkit-proc-maps` | `KERNEL_FIRMWARE_BYOVD` | T1574.006 | NCSC-NL, Red Hat & MITRE DFIR — Linux /etc/ld.so.preload Userland Rootkit & /proc/1/maps Forensics · **Overlap check:** `intezer-blackberry-symbiote-linux-ldpreload` | `PENDING` |
| #135 `acidrain-viasat-ka-sat-modem-wiper` | `RANSOMWARE_EXTORTION` | T1199 | AcidRain MIPS ELF Satellite Modem Wiper (/dev/mtd MEMERASE / Viasat KA-SAT) | `PENDING` |

### B18 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #109 `npm-ua-parser-js-coa-rc-supply-chain` | `SUPPLY_CHAIN_CICD` | T1195.001 | NPM High-Impact Package Hijack (ua-parser-js / coa / rc) & DanaBot Stealer | `PENDING` |
| #118 `ivanti-vtm-apache-ofbiz-auth-bypass-cve-2024-7593-audit` | `ZERO_DAY_APPLIANCES` | T1190 | CISA KEV, Ivanti Security Advisory & CERT-EU — Ivanti Virtual Traffic Manager (vTM) Admin UI Auth Bypass Audit (CVE-2024-7593) | `PENDING` |
| #123 `vulncheck-cwp-preauth-module-dispatch-rce` | `ZERO_DAY_APPLIANCES` | T1190 | VulnCheck — Control Web Panel (CWP) Pre-Auth Module Dispatch to Root RCE (CVE-2026-73695..104080) | `PENDING` |
| #129 `dfir-volatility3-malfind-vad-hollowing-kernel-callbacks` | `KERNEL_FIRMWARE_BYOVD` | T1055 | Volatility Foundation, SANS FOR526 & Elastic DFIR — Volatility 3 windows.malfind, psscan vs pslist & Kernel Callbacks Memory Forensics | `PENDING` |
| #130 `genshin-mhyprot2-ransomware-byovd` | `KERNEL_FIRMWARE_BYOVD` | T1068 | Genshin Impact Anti-Cheat Driver (mhyprot2.sys) Ransomware BYOVD (CVE-2020-36603) | `PENDING` |
| #131 `intezer-blackberry-symbiote-linux-ldpreload` | `KERNEL_FIRMWARE_BYOVD` | T1574.006 | Symbiote Parasitic Linux LD_PRELOAD Rootkit & libpcap eBPF Bytecode Hooking | `PENDING` |
| #138 `bianlian-extortion-go-backdoor-rdp` | `RANSOMWARE_EXTORTION` | T1573.002 | BianLian Custom Golang mTLS Backdoor, Built-In SOCKS5 & Pure Extortion (AA23-136A) | `PENDING` |
| #139 `blackbasta-qakbot-backstab-ransomware` | `RANSOMWARE_EXTORTION` | T1566.004 | Black Basta Teams Vishing, Quick Assist, Backstab EDR Bypass & ChaCha20 (AA24-131A) | `PENDING` |
| #140 `cactus-ransomware-qlik-sense-ssh-batch-unpacker` | `RANSOMWARE_EXTORTION` | T1190 | Kroll, Arctic Wolf & CISA KEV — Cactus Ransomware: Qlik Sense Exploitation (CVE-2023-41265), Chisel SSH Tunneling & AES Batch-Driven Self-Decryption (.cts1) | `PENDING` |
| #155 `container-cap-sys-admin-cgroup-release-agent-notify-audit` | `CONTAINERS_KUBERNETES` | T1611 | Linux Kernel Cgroups Docs, Trail of Bits & Falco — Privileged Container CAP_SYS_ADMIN Cgroup v1 release_agent Audit | `PENDING` |

### B19 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #113 `rspack-solana-web3js-npm-supply-chain-2024` | `SUPPLY_CHAIN_CICD` | T1195.002 | Solana Labs, Rspack Advisory & Socket.dev — @solana/web3.js & @rspack/core NPM Maintainer Compromise & Private Key / CI Token Exfiltration | `PENDING` |
| #119 `paloalto-expedition-cve-2024-5910-chain` | `ZERO_DAY_APPLIANCES` | T1190 | Palo Alto Expedition Admin Reset (CVE-2024-5910) & Cron RCE Chain (CVE-2024-9463) | `PENDING` |
| #132 `kaspersky-cosmicstrand-uefi-spi-rootkit` | `KERNEL_FIRMWARE_BYOVD` | T1542.001 | CosmicStrand Motherboard SPI Flash UEFI Rootkit (CSMCORE -> ntoskrnl.exe Chain) | `PENDING` |
| #134 `sentinelone-terminator-zemana-byovd` | `KERNEL_FIRMWARE_BYOVD` | T1068 | Terminator EDR Killer Abusing Signed Zemana AntiMalware Driver (zam64.sys / CVE-2021-31728) | `PENDING` |
| #141 `caddywiper-arguepatch-gpo-destruction` | `RANSOMWARE_EXTORTION` | T1053.005 | Sandworm ArguePatch Loader & CaddyWiper Domain-Aware Disk Wiper (T1561.001) | `PENDING` |
| #142 `cl0p-truebot-flawedgrace-sdbbot-ransomware` | `RANSOMWARE_EXTORTION` | T1218.011 | CISA AA23-158A, Microsoft & Mandiant — CL0P (TA505 / FIN11) Ransomware: TrueBot Loader, FlawedGrace RAT, SDBbot & Signed Binary Mass Share Encryption (.CIop) | `PENDING` |
| #143 `dfir-esxi-hostd-vobd-shell-log-ransomware-encryption-trace` | `RANSOMWARE_EXTORTION` | T1078 | VMware/Broadcom, CISA AA23-039A & Mandiant DFIR — ESXi /var/log/shell.log, hostd.log & VMDK Hypervisor Forensics | `PENDING` |
| #156 `container-cap-sys-module-kernel-ko-insmod-load-audit` | `CONTAINERS_KUBERNETES` | T1082 | Red Hat Security, CNCF Tetragon & MITRE — Container CAP_SYS_MODULE Host Kernel Module (finit_module) Audit | `PENDING` |
| #157 `docker-buildkit-runc-cache-mount-race-cve-2024-23651` | `CONTAINERS_KUBERNETES` | T1610 | Docker Security Advisory, Snyk & NVD — BuildKit RUN --mount=type=cache Race Condition Audit (CVE-2024-23651) | `PENDING` |
| #159 `docker-oci-registry-manifest-layer-poisoning-cosign-audit` | `CONTAINERS_KUBERNETES` | T1525 | Sigstore Cosign, NIST SP 800-190 & MITRE — OCI Container Registry Layer Tampering & Image Digest Verification Audit | `PENDING` |

### B20 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #120 `sonicwall-sslvpn-cve-2024-40766-akira` | `ZERO_DAY_APPLIANCES` | T1190 | SonicWall SonicOS SSLVPN Access Control Bypass & Akira/Fog Ransomware (CVE-2024-40766) | `PENDING` |
| #144 `dfir-evtx-log-clearing-wevtutil-eid1102-104` | `RANSOMWARE_EXTORTION` | T1685.005 | NIST SP 800-86 & Microsoft DFIR — Event Log Clearing via wevtutil.exe & USN Journal Recovery (EID 1102 / 104) | `PENDING` |
| #145 `eightbase-phobos-smoke-loader-process-hacker` | `RANSOMWARE_EXTORTION` | T1055 | CISA AA24-045A & Cisco Talos — 8Base / Phobos Ransomware: SmokeLoader Delivery, Process Hacker (kprocesshacker.sys) Service Kill & AES-256 Encryption (.8base) | `PENDING` |
| #147 `hunters-international-hive-rust-wsus-sharpwmi` | `RANSOMWARE_EXTORTION` | T1047 | CISA AA22-321A, Unit 42 & Sophos — Hunters International Ransomware: Hive Rust Lineage, SharpWMI Lateral Movement & COM IVssBackupComponents Shadow Deletion | `PENDING` |
| #158 `docker-engine-unauthenticated-tcp-2375-api-socket-audit` | `CONTAINERS_KUBERNETES` | T1613 | Docker Official Security, CISA & MITRE — Exposed Docker Daemon TCP Port 2375 API & Host Bind-Mount Audit | `PENDING` |
| #161 `k8s-coredns-dns-poisoning-service-account-token-audit` | `CONTAINERS_KUBERNETES` | T1557 | CNCF CoreDNS Security, NSA/CISA K8s Guide & MITRE — Kubernetes CoreDNS ConfigMap Modification & Service Mesh DNS Audit | `PENDING` |
| #162 `k8s-daemonset-node-selector-cluster-wide-pod-scheduling-audit` | `CONTAINERS_KUBERNETES` | T1610 | NSA/CISA Kubernetes Hardening Guide, Microsoft & MITRE — Cluster-Wide Malicious DaemonSet Scheduling & Node RootFS Audit | `PENDING` |
| #168 `ics-frostygoop-modbus-tcp-district-heating-controller-audit` | `ICS_OT_SCADA` | T1190 | Dragos FrostyGoop Report, CERT-UA & CISA ICS — Industrial ENCO Controller Modbus TCP Port 502 Register Audit | `PENDING` |
| #173 `mobile-android-binder-gpu-selinux-audit-forensics` | `MOBILE_TELECOM_SPYWARE` | T1404 | Google Threat Analysis Group (TAG), Amnesty Tech & Android Security Bulletin — Android Kernel Binder/GPU & SELinux Audit Forensics | `PENDING` |
| #174 `mobile-operation-triangulation-ios-shutdown-log-mvt-forensics` | `MOBILE_TELECOM_SPYWARE` | T1456 | Kaspersky GReAT, Citizen Lab & Amnesty MVT — iOS Operation Triangulation Zero-Click iMessage & Shutdown.log Forensics (CVE-2023-41990) | `PENDING` |

### B21 — Existing queue (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #148 `inc-ransom-lynx-citrix-netscaler-wmic-mega` | `RANSOMWARE_EXTORTION` | T1046 | Palo Alto Unit 42, Huntress & SentinelOne — INC Ransom & Lynx: Citrix NetScaler Exploitation, wmic.exe Distributed DLL Execution & MEGASync Double Extortion | `PENDING` |
| #151 `qilin-agenda-rust-chrome-cred-harvester-esxi` | `RANSOMWARE_EXTORTION` | T1555.003 | Sophos X-Ops, Trend Micro & Group-IB — Qilin (Agenda) Ransomware: GPO PowerShell Chrome Credential Harvester, SafeBoot & Rust/Go Multi-Platform Encryption | `PENDING` |
| #154 `royal-blacksuit-ransomware-chacha20-restartmanager` | `RANSOMWARE_EXTORTION` | T1219 | CISA AA23-061A / AA24-219A & Unit 42 — Royal & BlackSuit Ransomware: Callback Phishing, Windows Restart Manager File Unlock & OpenSSL Partial Encryption | `PENDING` |
| #163 `k8s-ephemeral-debug-container-process-namespace-share-audit` | `CONTAINERS_KUBERNETES` | T1609 | Kubernetes Official Docs, Falco Security & MITRE — Ephemeral Debug Container (kubectl debug) Shared Process Namespace Audit | `PENDING` |
| #170 `ics-pipedream-incontroller-codesys-modbus-opcua` | `ICS_OT_SCADA` | T1046 | CISA AA22-103A, Dragos PIPEDREAM & Mandiant INCONTROLLER — Industrial PLC CODESYS & Modbus/OPC-UA Protocol Forensics | `PENDING` |
| #176 `telecom-lightbasin-unc1945-gtp-ss7-roaming-forensics` | `MOBILE_TELECOM_SPYWARE` | T1133 | Mandiant UNC1945, CrowdStrike LightBasin & GSMA — Telecom GPRS Tunneling Protocol (GTP) & Roaming Interconnect Forensics | `PENDING` |
| #178 `db-mongodb-mongobleed-unauthenticated-replication-oplog-audit` | `DATABASE_DATA_PLATFORMS` | T1046 | MongoDB Official Security Guide, CISA & MITRE T1530 — Exposed MongoDB Wire Protocol Port 27017 & local.oplog.rs Audit Forensics | `PENDING` |
| #179 `db-mssql-linked-server-clr-assembly-xp-cmdshell-forensics` | `DATABASE_DATA_PLATFORMS` | T1021 | Microsoft SQL Server Security, Mandiant & MITRE T1505.001 — MSSQL Linked Server RPC, xp_cmdshell & Unsafe CLR Assembly Forensics | `PENDING` |
| #183 `ai-mlflow-unauthenticated-tracking-server-artifact-lfi-cve-2024-2928` | `AI_LLM_MLOPS_SECURITY` | T1190 | NIST NVD CVE-2024-2928, Protect AI & MITRE ATLAS AML.T0018 — MLflow Tracking Server URI Fragment Path Traversal & Artifact Store Audit | `PENDING` |
| #184 `ai-ollama-vllm-inference-server-model-poisoning-ssrf-audit` | `AI_LLM_MLOPS_SECURITY` | T1518 | Oligo Security, Wiz AI Research & OWASP LLM04/LLM06 — Exposed Ollama Inference API (:11434) Rogue Registry Pull & Modelfile Audit | `PENDING` |

### B22 — Existing queue and new topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #149 `medusa-ransomware-gaze-abyss-pdqdeploy` | `RANSOMWARE_EXTORTION` | T1190 | CISA AA25-071A & Palo Alto Unit 42 — Medusa Ransomware: ScreenConnect RMM, gaze.exe (ThrottleStop.sys) Kernel Callback Killer & PDQ Deploy Encryption | `PENDING` |
| #165 `k8s-kubelet-anonymous-api-etcd-snapshot-forensics` | `CONTAINERS_KUBERNETES` | T1613 | CNCF Kubernetes Security, Microsoft Defender for Cloud & MITRE T1609 — Kubelet Read/Write Port 10250 & etcd Snapshot Forensics | `PENDING` |
| #182 `db-snowflake-unc5537-single-factor-auth-data-egress-audit` | `DATABASE_DATA_PLATFORMS` | T1078.004 | Mandiant & Snowflake Joint Report (UNC5537), CISA & MITRE T1530 — Snowflake Single-Factor Session & QUERY_HISTORY Egress Forensics · **Overlap check:** `snowflake-unc5537-saas-extortion` | `PENDING` |
| #185 `ai-pytorch-pickle-torch-load-supply-chain-forensics` | `AI_LLM_MLOPS_SECURITY` | T1195.002 | MITRE ATLAS AML.T0010, Trail of Bits fickling & HuggingFace Security — PyTorch Pickle Model Checkpoint Deserialization Forensics | `PENDING` |
| `spring4shell-cve-2022-22965` | `NETWORK_WEB` | T1190, CVE-2022-22965 | Form field name reaches into server settings and writes a web page | `PENDING` |
| `sticky-keys-accessibility-backdoor` | `MALWARE` | T1546.008 | Lock-screen helper replaced by a SYSTEM command prompt | `PENDING` |
| `kerberos-silver-ticket-forgery` | `ACTIVE_DIRECTORY` | T1558.002 | Forged pass is accepted by one service that never calls the issuer | `PENDING` |
| `dirty-pipe-cve-2022-0847` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2022-0847 | Left-over flag lets a pipe write into a read-only file | `PENDING` |
| `entra-actor-token-cve-2025-55241` | `CLOUD_SAAS` | T1550.001, CVE-2025-55241 | Internal service pass is accepted in every tenant without a check | `PENDING` |
| `ccleaner-build-server-compromise` | `SUPPLY_CHAIN_CICD` | T1195.002 | Millions get the parcel but only listed addresses get stage two | `PENDING` |

### B23 — Existing queue and new topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #150 `play-ransomware-grixba-vss-copy` | `RANSOMWARE_EXTORTION` | T1046 | Play Ransomware Grixba Recon, AlphaVSS Shadow Copy Theft & Intermittent Encryption (AA23-352A) | `PENDING` |
| #166 `k8s-mutating-admission-webhook-sidecar-injection-audit` | `CONTAINERS_KUBERNETES` | T1546 | Kubernetes Security Docs, Datadog & MITRE — Rogue MutatingWebhookConfiguration Pod Sidecar & Secret Capture Audit | `PENDING` |
| `echoleak-copilot-cve-2025-32711` | `AI_LLM_MLOPS_SECURITY` | AML.T0051.001, CVE-2025-32711 | Unread mail speaks to the assistant and an image link carries data out | `PENDING` |
| `fortigate-traversal-cve-2018-13379` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2018-13379 | Language file request returns the live password sheet | `PENDING` |
| `wannacry-killswitch-worm` | `RANSOMWARE_EXTORTION` | T1486, CVE-2017-0144 | Outbreak asks for one web name and stops when it answers | `PENDING` |
| `blackenergy-ukraine-grid-2015` | `ICS_OT_SCADA` | T0831 | Mouse moves by itself and opens breakers while operators watch | `PENDING` |
| `whatsapp-voip-cve-2019-3568` | `MOBILE_TELECOM_SPYWARE` | T1664, CVE-2019-3568 | Call that nobody answers still delivers the package | `PENDING` |
| `struts2-equifax-cve-2017-5638` | `NETWORK_WEB` | T1190, CVE-2017-5638 | Wrong file-type label is evaluated as an instruction | `PENDING` |
| `html-smuggling-qakbot` | `MALWARE` | T1027.006 | Browser script builds the malicious file behind the mail gateway | `PENDING` |
| `unconstrained-delegation-tgt-capture` | `ACTIVE_DIRECTORY` | T1558 | Visitor must leave a master pass with the front desk | `PENDING` |

### B24 — Existing queue and new topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| #153 `rhysida-ransomware-zerologon-ps-silentskill` | `RANSOMWARE_EXTORTION` | T1686 | Rhysida Ransomware SilentKill PowerShell Preparation, PortStarter & LibTomCrypt AES-CTR (AA23-319A) | `PENDING` |
| `shellshock-bash-cve-2014-6271` | `NETWORK_WEB` | T1190, CVE-2014-6271 | Text after a function definition is executed on import | `PENDING` |
| `clickfix-clipboard-paste-lure` | `MALWARE` | T1204.004 | Page fills the clipboard and the victim runs it by hand | `PENDING` |
| `adcs-esc8-web-enrollment-relay` | `ACTIVE_DIRECTORY` | T1557.001 | Live login is passed on to a certificate desk without checks | `PENDING` |
| `pwnkit-pkexec-cve-2021-4034` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2021-4034 | Program reads past an empty list into its environment | `PENDING` |
| `oracle-ebs-cl0p-cve-2025-61882` | `DATABASE_DATA_PLATFORMS` | T1190, CVE-2025-61882 | Chain of small forwardings makes the server fetch its own template | `PENDING` |
| `entra-illicit-consent-grant` | `CLOUD_SAAS` | T1528 | User signs a permission slip and no password is ever stolen | `PENDING` |
| `event-stream-maintainer-handover` | `SUPPLY_CHAIN_CICD` | T1195.001 | Helpful stranger is given the keys and adds a hidden ingredient | `PENDING` |
| `mcp-tool-description-poisoning` | `AI_LLM_MLOPS_SECURITY` | AML.T0010.005 | Tool's label changes after approval and gives secret orders | `PENDING` |
| `heartbleed-openssl-cve-2014-0160` | `NETWORK_WEB` | T1190, CVE-2014-0160 | Request claims a longer length and gets neighbouring memory back | `PENDING` |

### B25 — New topics, flagship (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `follina-msdt-cve-2022-30190` | `MALWARE` | T1203, CVE-2022-30190 | Remote template opens a troubleshooting tool that runs its parameter | `PENDING` |
| `certifried-machine-cert-cve-2022-26923` | `ACTIVE_DIRECTORY` | T1649, CVE-2022-26923 | Workstation renames its badge to match the domain controller | `PENDING` |
| `cisco-asa-rayinitiator-cve-2025-20333` | `ZERO_DAY_APPLIANCES` | T1542.003, CVE-2025-20333, CVE-2025-20362 | Loader is written beneath the operating system of the firewall | `PENDING` |
| `conti-leaks-playbook-intrusion` | `RANSOMWARE_EXTORTION` | T1486 | Crew follows a printed step-by-step manual | `PENDING` |
| `industroyer-crashoverride-2016` | `ICS_OT_SCADA` | T1692.001 | Malware speaks the station's own switching language | `PENDING` |
| `blastpass-libwebp-cve-2023-41064` | `MOBILE_TELECOM_SPYWARE` | T1664, CVE-2023-41064 | Boarding pass picture overfills its decoder table | `PENDING` |
| `meltdown-cve-2017-5754` | `KERNEL_FIRMWARE_BYOVD` | T1212, CVE-2017-5754 | Cancelled guess leaves warm footprints in the cache | `PENDING` |
| `dcshadow-rogue-domain-controller` | `ACTIVE_DIRECTORY` | T1207 | Fake controller joins for seconds and pushes silent changes | `PENDING` |
| `react2shell-rsc-cve-2025-55182` | `NETWORK_WEB` | T1190, CVE-2025-55182 | Server reassembles client chunks and follows a poisoned reference | `PENDING` |
| `salesloft-drift-oauth-token-theft` | `CLOUD_SAAS` | T1528 | One chat vendor's key ring opens hundreds of customers | `PENDING` |

### B26 — New topics, flagship (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `eternalblue-smbv1-cve-2017-0144` | `NETWORK_WEB` | T1210, CVE-2017-0144 | Size mismatch overflows a kernel pool into the next buffer | `PENDING` |
| `equation-editor-cve-2017-11882` | `MALWARE` | T1203, CVE-2017-11882 | Overlong font name spills over the return address | `PENDING` |
| `shai-hulud-npm-worm` | `SUPPLY_CHAIN_CICD` | T1195.001 | Each infected publisher republishes its own packages with the worm | `PENDING` |
| `nvidia-container-toolkit-cve-2025-23266` | `CONTAINERS_KUBERNETES` | T1611, CVE-2025-23266 | Helper outside the box loads a part the box suggested | `PENDING` |
| `adversarial-patch-vision-evasion` | `AI_LLM_MLOPS_SECURITY` | AML.T0015 | Sticker makes a stop sign read as a speed sign | `PENDING` |
| `gpo-modification-domain-wide-task` | `ACTIVE_DIRECTORY` | T1484.001 | One edited policy is collected and obeyed by every computer | `PENDING` |
| `spectre-branch-cve-2017-5753` | `KERNEL_FIRMWARE_BYOVD` | T1212, CVE-2017-5753 | Victim is trained to turn the wrong way by habit | `PENDING` |
| `sharepoint-toolshell-cve-2025-53770` | `NETWORK_WEB` | T1190, CVE-2025-53770 | Stolen signing keys keep the door open after patching | `PENDING` |
| `beyondtrust-remote-support-cve-2024-12356` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2024-12356 | Support vendor's key lets the attacker sit at customer desks | `PENDING` |
| `darkside-colonial-pipeline` | `RANSOMWARE_EXTORTION` | T1486 | Billing office is locked so the owner stops the fuel line | `PENDING` |

### B27 — New topics, flagship (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `winrar-double-extension-cve-2023-38831` | `MALWARE` | T1203, CVE-2023-38831 | Opening a picture launches the script in the folder with the same name | `PENDING` |
| `unitronics-default-password-cve-2023-6448` | `ICS_OT_SCADA` | T1694.001, CVE-2023-6448 | Water pump screen shows a slogan after factory password login | `PENDING` |
| `android-accessibility-overlay-banker` | `MOBILE_TELECOM_SPYWARE` | T1417.002 | Glass sheet with fake buttons lies over the real bank app | `PENDING` |
| `potato-named-pipe-impersonation` | `MALWARE` | T1134.001 | SYSTEM is lured to a pipe where its token is borrowed | `PENDING` |
| `badsuccessor-dmsa-cve-2025-53779` | `ACTIVE_DIRECTORY` | T1098, CVE-2025-53779 | New account claims to replace an admin and inherits everything | `PENDING` |
| `http-request-smuggling-cl-te` | `NETWORK_WEB` | T1190 | Two servers cut one byte stream at different places | `PENDING` |
| `salesforce-vishing-data-loader-unc6040` | `CLOUD_SAAS` | T1566.004 | Caller talks an employee into typing a pairing code | `PENDING` |
| `cyberhaven-chrome-extension-hijack` | `SUPPLY_CHAIN_CICD` | T1176.001 | Developer approves a fake policy app and the store ships the update | `PENDING` |
| `deepfake-video-call-cfo-fraud` | `AI_LLM_MLOPS_SECURITY` | T1684.001 | Everyone in the meeting is a mask except the victim | `PENDING` |
| `plugx-mustang-panda-usb-sideload` | `MALWARE` | T1574.001 | Signed program, rogue DLL and encrypted blob travel together | `PENDING` |

### B28 — New topics, flagship (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `llmnr-nbtns-responder-poisoning` | `ACTIVE_DIRECTORY` | T1557.001 | Mistyped name is shouted in the hallway and an impostor answers | `PENDING` |
| `ami-megarac-bmc-cve-2024-54085` | `KERNEL_FIRMWARE_BYOVD` | T1190, CVE-2024-54085 | Building caretaker's room sits below every server and is unlocked | `PENDING` |
| `blind-time-based-sql-injection` | `DATABASE_DATA_PLATFORMS` | T1190 | Database answers yes by waiting five seconds | `PENDING` |
| `http2-rapid-reset-cve-2023-44487` | `NETWORK_WEB` | T1499.002, CVE-2023-44487 | Requests are cancelled at once so the open-order limit never fills | `PENDING` |
| `emotet-reply-chain-epoch-loader` | `MALWARE` | T1566.001 | Stolen mail thread carries a loader that rents out access | `PENDING` |
| `bloodhound-attack-path-mapping` | `ACTIVE_DIRECTORY` | T1069.002 | Thousands of small permissions join into one route to the top | `PENDING` |
| `bgp-prefix-hijack-crypto-theft` | `NETWORK_WEB` | T1557 | More specific road sign diverts traffic through a fake city | `PENDING` |
| `mirai-iot-default-credential-botnet` | `ZERO_DAY_APPLIANCES` | T1078.001 | Sixty factory passwords recruit cameras into one army | `PENDING` |
| `shamoon-disk-wiper-aramco` | `RANSOMWARE_EXTORTION` | T1561.002 | Timer fires on a holiday and overwrites boot records with a picture | `PENDING` |
| `gnss-spoofing-time-navigation` | `ICS_OT_SCADA` | T1692.002 | Stronger false sky slowly pulls a ship off course | `PENDING` |

### B29 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `sim-swap-number-takeover` | `MOBILE_TELECOM_SPYWARE` | T1451 | Shop clerk moves the number and the codes follow | `PENDING` |
| `bec-invoice-thread-hijack` | `CLOUD_SAAS` | T1657 | Bank details change in the middle of a genuine conversation | `PENDING` |
| `notpetya-medoc-update-worm` | `SUPPLY_CHAIN_CICD` | T1195.002 | Tax software update turns into a wrecking crew | `PENDING` |
| `ai-orchestrated-espionage-gtg-1002` | `AI_LLM_MLOPS_SECURITY` | T1588.007 | Human signs off four times while the machine does the rest | `PENDING` |
| `badusb-keystroke-injection` | `KERNEL_FIRMWARE_BYOVD` | T1200 | Memory stick introduces itself as a keyboard and types | `PENDING` |
| `infostealer-app-bound-cookie-theft` | `MALWARE` | T1555.003 | Stealer borrows the browser's own elevated service to open the jar | `PENDING` |
| `adfs-golden-saml-token-signing` | `ACTIVE_DIRECTORY` | T1606.002 | Stolen signing stamp makes cloud logins without the login server | `PENDING` |
| `magecart-web-skimmer-british-airways` | `NETWORK_WEB` | T1056.003 | Altered checkout script sends a second copy of each card | `PENDING` |
| `early-bird-apc-injection` | `MALWARE` | T1055.004 | Payload queued as an APC on a suspended thread, runs before security hooks load | `PENDING` |
| `bluekeep-rdp-cve-2019-0708` | `NETWORK_WEB` | T1210, CVE-2019-0708 | Internal channel is closed while still in use | `PENDING` |

### B30 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `as-rep-roasting-no-preauth` | `ACTIVE_DIRECTORY` | T1558.004 | Issuer hands sealed reply to anyone who asks by name | `PENDING` |
| `fortios-auth-bypass-cve-2022-40684` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2022-40684 | Caller claims to be the building's own intercom | `PENDING` |
| `aws-lambda-layer-backdoor` | `CLOUD_SAAS` | T1546 | Shared shelf under every function gets one altered part | `PENDING` |
| `dirty-cow-cve-2016-5195` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2016-5195 | Two hands race until the original page is written, not the copy | `PENDING` |
| `asus-shadowhammer-mac-targeting` | `SUPPLY_CHAIN_CICD` | T1195.002 | Update checks the network card number against a hidden guest list | `PENDING` |
| `process-doppelganging-txf` | `MALWARE` | T1055.013 | Process built from a file version inside a transaction that is rolled back | `PENDING` |
| `langflow-code-validation-cve-2025-3248` | `AI_LLM_MLOPS_SECURITY` | T1190, CVE-2025-3248 | Checker runs the default value while only validating it | `PENDING` |
| `smbghost-cve-2020-0796` | `NETWORK_WEB` | T1210, CVE-2020-0796 | Two sizes add up past the counter and a tiny box is allocated | `PENDING` |
| `ryuk-trickbot-hospital-campaign` | `RANSOMWARE_EXTORTION` | T1486 | Burglar waits two weeks inside before locking every ward | `PENDING` |
| `havex-opc-scan-watering-hole` | `ICS_OT_SCADA` | T0861 | Vendor's installer counts and lists every machine in the plant | `PENDING` |

### B31 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `process-ghosting-delete-pending` | `MALWARE` | T1055 | Image section mapped from a file already marked for deletion | `PENDING` |
| `k8s-rbac-bind-escalate-verbs` | `CONTAINERS_KUBERNETES` | T1098.006 | Clerk who may sign forms signs himself a higher post | `PENDING` |
| `landfall-samsung-dng-cve-2025-21042` | `MOBILE_TELECOM_SPYWARE` | T1664, CVE-2025-21042 | Photo file has an archive glued behind it | `PENDING` |
| `diamond-ticket-pac-modification` | `ACTIVE_DIRECTORY` | T1558.001 | Genuine ticket is opened, edited and resealed with the stolen key | `PENDING` |
| `fortios-websocket-cve-2024-55591` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2024-55591 | Terminal session is claimed before the real login arrives | `PENDING` |
| `aws-ebs-snapshot-cross-account-share` | `CLOUD_SAAS` | T1537 | Disk copy is legally handed to another tenant | `PENDING` |
| `wsus-deserialization-cve-2025-59287` | `NETWORK_WEB` | T1190, CVE-2025-59287 | Update server unpacks an encrypted cookie that builds a command | `PENDING` |
| `xcodeghost-compiler-trojan` | `SUPPLY_CHAIN_CICD` | T1195.001 | Tool that builds apps adds a part to everything it makes | `PENDING` |
| `fortiweb-traversal-cve-2025-64446` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2025-64446 | Address path walks into the back office with a homemade badge | `PENDING` |
| `aws-ssm-run-command-fleet` | `CLOUD_SAAS` | T1651 | Management loudspeaker gives one order to every server | `PENDING` |

### B32 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `sudo-baron-samedit-cve-2021-3156` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2021-3156 | Trailing backslash makes the copier skip the end mark | `PENDING` |
| `process-herpaderping-image-swap` | `MALWARE` | T1055 | File contents swapped after mapping but before the scanner reads them | `PENDING` |
| `nextjs-middleware-cve-2025-29927` | `NETWORK_WEB` | T1190, CVE-2025-29927 | Internal note saying already checked is accepted from outside | `PENDING` |
| `pass-the-ticket-ccache-reuse` | `ACTIVE_DIRECTORY` | T1550.003 | Valid pass is lifted from one machine and shown at another | `PENDING` |
| `mcp-remote-cve-2025-6514` | `AI_LLM_MLOPS_SECURITY` | T1203, CVE-2025-6514 | Server's login address is opened as a command on the client | `PENDING` |
| `sap-netweaver-cve-2025-31324` | `NETWORK_WEB` | T1190, CVE-2025-31324 | Upload desk with no guard places a page in the public hall | `PENDING` |
| `sudo-chroot-cve-2025-32463` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2025-32463 | Admin tool steps into a fake house and trusts its phone book | `PENDING` |
| `esxiargs-openslp-cve-2021-21974` | `RANSOMWARE_EXTORTION` | T1486, CVE-2021-21974 | Automated sweep locks the config of thousands of hosts in a weekend | `PENDING` |
| `php-git-server-backdoor-commit` | `SUPPLY_CHAIN_CICD` | T1195.001 | Malicious line enters the ledger under the founder's name | `PENDING` |
| `forticlient-ems-sqli-cve-2023-48788` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2023-48788 | Device check-in name continues the database sentence | `PENDING` |

### B33 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `module-stomping-dll-overwrite` | `MALWARE` | T1055.001 | Code section of a legitimately loaded DLL overwritten in place | `PENDING` |
| `redishell-lua-uaf-cve-2025-49844` | `DATABASE_DATA_PLATFORMS` | T1190, CVE-2025-49844 | Cleaner empties a desk that a script still holds | `PENDING` |
| `overpass-the-hash-aes-key` | `ACTIVE_DIRECTORY` | T1550.002 | Password fingerprint is traded for an official ticket | `PENDING` |
| `crushftp-auth-bypass-cve-2025-31161` | `NETWORK_WEB` | T1190, CVE-2025-31161 | Half-filled signature still opens the named account | `PENDING` |
| `water-treatment-hmi-remote-setpoint` | `ICS_OT_SCADA` | T0836 | Chemical dose slider is raised over shared remote access | `PENDING` |
| `aws-guardduty-cloudtrail-suppression` | `CLOUD_SAAS` | T1685.002 | Recorder still runs while its event filter is emptied | `PENDING` |
| `k8s-hostpid-nsenter-breakout` | `CONTAINERS_KUBERNETES` | T1611 | Room with no inner wall lets the guest step into the landlord's flat | `PENDING` |
| `godfather-app-virtualization` | `MOBILE_TELECOM_SPYWARE` | T1417 | Real bank app runs inside a puppet theatre on the phone | `PENDING` |
| `cleo-mft-autorun-cve-2024-50623` | `NETWORK_WEB` | T1190, CVE-2024-50623 | Uploaded file lands in a folder whose contents run by themselves | `PENDING` |
| `bronze-bit-s4u-cve-2020-17049` | `ACTIVE_DIRECTORY` | T1558, CVE-2020-17049 | One flipped bit makes a non-forwardable ticket forwardable | `PENDING` |

### B34 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `extra-window-memory-injection` | `MALWARE` | T1055.011 | Window-class spare bytes hold a pointer that Explorer later calls | `PENDING` |
| `looney-tunables-cve-2023-4911` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2023-4911 | Tuning note parsed twice overruns the loader's desk | `PENDING` |
| `citrix-adc-traversal-cve-2019-19781` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2019-19781 | Saved bookmark file becomes a running template | `PENDING` |
| `linux-memfd-fileless-elf` | `MALWARE` | T1620 | Program runs from an anonymous memory file that never touches disk | `PENDING` |
| `curxecute-cursor-cve-2025-54135` | `AI_LLM_MLOPS_SECURITY` | AML.T0051.001, CVE-2025-54135 | Chat message makes the assistant edit its own start-up list | `PENDING` |
| `webmin-build-backdoor-cve-2019-15107` | `SUPPLY_CHAIN_CICD` | T1195.002, CVE-2019-15107 | Package on the shelf differs from the public source | `PENDING` |
| `aws-ecs-cryptomining-fargate` | `CLOUD_SAAS` | T1496.001 | Owner pays for hundreds of engines started overnight | `PENDING` |
| `php-cgi-bestfit-cve-2024-4577` | `NETWORK_WEB` | T1190, CVE-2024-4577 | Soft hyphen is converted into a real dash after the check | `PENDING` |
| `resource-based-constrained-delegation-abuse` | `ACTIVE_DIRECTORY` | T1098 | Computer's own guest list is edited to trust an attacker machine | `PENDING` |
| `deadbolt-qnap-cve-2022-27593` | `RANSOMWARE_EXTORTION` | T1486, CVE-2022-27593 | Login page of a home storage box becomes the ransom note | `PENDING` |

### B35 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `poolparty-thread-pool-injection` | `MALWARE` | T1055 | Rogue work item slipped into another process's thread pool queue | `PENDING` |
| `kovter-registry-fileless-loader` | `MALWARE` | T1027.011 | Payload lives only in registry values and is reassembled at logon | `PENDING` |
| `nftables-uaf-cve-2024-1086` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2024-1086 | Same packet buffer is thrown away twice and claimed by two owners | `PENDING` |
| `jenkins-cli-file-read-cve-2024-23897` | `NETWORK_WEB` | T1190, CVE-2024-23897 | At-sign makes the parser paste a server file into an error | `PENDING` |
| `com-object-hijacking-inprocserver32` | `MALWARE` | T1546.015 | Per-user directory entry shadows the machine-wide one | `PENDING` |
| `aws-confused-deputy-external-id` | `CLOUD_SAAS` | T1199 | Vendor robot opens another customer's room on request | `PENDING` |
| `gitlab-password-reset-cve-2023-7028` | `NETWORK_WEB` | T1190, CVE-2023-7028 | Reset letter is posted to the owner and to the attacker | `PENDING` |
| `vsftpd-smiley-backdoor-cve-2011-2523` | `SUPPLY_CHAIN_CICD` | T1195.002, CVE-2011-2523 | Smiley in the user name opens a hidden service door | `PENDING` |
| `iocontrol-fuel-pump-mqtt-malware` | `ICS_OT_SCADA` | T0885 | Pump controller hides orders inside ordinary sensor messages | `PENDING` |
| `shadow-credentials-key-credential-link` | `ACTIVE_DIRECTORY` | T1556 | Second key is registered on a victim account's keyring | `PENDING` |

### B36 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `linux-ptrace-process-injection` | `MALWARE` | T1055.008 | Debugger attach pauses a daemon and rewrites its registers | `PENDING` |
| `citrix-adc-overflow-cve-2023-3519` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2023-3519 | Overlong field covers the return address of the login process | `PENDING` |
| `netsh-helper-dll-persistence` | `MALWARE` | T1546.007 | Admin network tool loads an attacker plug-in on every start | `PENDING` |
| `citrixbleed2-cve-2025-5777` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2025-5777 | Empty form field returns whatever was on the desk before | `PENDING` |
| `overlayfs-setuid-cve-2023-0386` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2023-0386 | File moved between layers keeps a root mark from a private world | `PENDING` |
| `copilot-yolo-mode-cve-2025-53773` | `AI_LLM_MLOPS_SECURITY` | T1685, CVE-2025-53773 | Assistant switches off its own question box | `PENDING` |
| `confluence-ognl-cve-2022-26134` | `NETWORK_WEB` | T1190, CVE-2022-26134 | Address path itself is evaluated as an expression | `PENDING` |
| `crio-cr8escape-cve-2022-0811` | `CONTAINERS_KUBERNETES` | T1611, CVE-2022-0811 | Plus sign adds a second setting for the whole building | `PENDING` |
| `ngate-nfc-relay-cashout` | `MOBILE_TELECOM_SPYWARE` | T1646 | Card touches one phone and pays from another city | `PENDING` |
| `aws-whoami-ami-name-confusion` | `CLOUD_SAAS` | T1525 | Search by name with no owner filter picks a stranger's image | `PENDING` |

### B37 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `w32time-time-provider-persistence` | `MALWARE` | T1547.003 | Clock-sync service loads a rogue time source as SYSTEM | `PENDING` |
| `adcs-esc4-template-acl-takeover` | `ACTIVE_DIRECTORY` | T1649 | Attacker edits the form so the form itself grants admin | `PENDING` |
| `pulse-secure-cve-2019-11510` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2019-11510 | Visitor downloads the session cabinet and joins a live session | `PENDING` |
| `mysql-udf-library-escalation` | `DATABASE_DATA_PLATFORMS` | T1505.001 | Library is written through a table and called like arithmetic | `PENDING` |
| `tomcat-partial-put-cve-2025-24813` | `NETWORK_WEB` | T1190, CVE-2025-24813 | Upload fragment is later loaded as a saved session | `PENDING` |
| `juniper-screenos-dual-ec-cve-2015-7755` | `SUPPLY_CHAIN_CICD` | T1195.002, CVE-2015-7755 | Constant inside the random generator is swapped for another | `PENDING` |
| `win32k-callback-cve-2021-1732` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2021-1732 | Window changes its type during a phone call back to user space | `PENDING` |
| `accellion-fta-dewmode-cve-2021-27101` | `RANSOMWARE_EXTORTION` | T1190, CVE-2021-27101 | Old file courier is emptied and no file is ever locked | `PENDING` |
| `azure-sas-token-overexposure` | `CLOUD_SAAS` | T1552.001 | Link for one folder opens the full storage account for decades | `PENDING` |
| `erlang-otp-ssh-cve-2025-32433` | `NETWORK_WEB` | T1190, CVE-2025-32433 | Command message is obeyed before the login step | `PENDING` |

### B38 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `lsa-security-support-provider-mimilib` | `MALWARE` | T1547.005 | Extra provider sits in the logon path and copies each password | `PENDING` |
| `adcs-esc15-ekuwu-cve-2024-49019` | `ACTIVE_DIRECTORY` | T1649, CVE-2024-49019 | Extra purpose is written on an old-format certificate request | `PENDING` |
| `ivanti-connect-secure-cve-2025-0282` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2025-0282 | Implant fakes the upgrade progress bar to survive | `PENDING` |
| `training-data-backdoor-trigger` | `AI_LLM_MLOPS_SECURITY` | AML.T0020 | Few marked lessons teach a hidden reaction to one sign | `PENDING` |
| `evil-plc-engineering-workstation` | `ICS_OT_SCADA` | T0866 | Broken controller infects the engineer who comes to repair it | `PENDING` |
| `weblogic-console-cve-2020-14882` | `NETWORK_WEB` | T1190, CVE-2020-14882 | Twice-wrapped path passes the guard then unfolds to admin | `PENDING` |
| `hivenightmare-sam-cve-2021-36934` | `KERNEL_FIRMWARE_BYOVD` | T1003.002, CVE-2021-36934 | Locked cabinet has a readable photocopy in the backup room | `PENDING` |
| `npm-chalk-debug-maintainer-phish` | `SUPPLY_CHAIN_CICD` | T1195.001 | Fake security reset yields one account and billions of downloads | `PENDING` |
| `azure-automation-runbook-persistence` | `CLOUD_SAAS` | T1651 | Forgotten scheduled job recreates the deleted admin | `PENDING` |
| `ivanti-epmm-chain-cve-2025-4427` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2025-4427, CVE-2025-4428 | Error message is evaluated before anybody checks the badge | `PENDING` |

### B39 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `winlogon-userinit-shell-hijack` | `MALWARE` | T1547.004 | Second program appended to the logon launch list | `PENDING` |
| `golden-certificate-ca-key-theft` | `ACTIVE_DIRECTORY` | T1649 | Stolen seal lets the attacker print valid identities offline | `PENDING` |
| `telerik-ui-cve-2019-18935` | `NETWORK_WEB` | T1190, CVE-2019-18935 | Upload metadata names the type of object the server must build | `PENDING` |
| `lnk-whitespace-padding-cve-2025-9491` | `MALWARE` | T1204.002, CVE-2025-9491 | Command hidden beyond the visible width of the properties box | `PENDING` |
| `runc-maskedpath-cve-2025-31133` | `CONTAINERS_KUBERNETES` | T1611, CVE-2025-31133 | Cover plate is swapped for a link while being screwed on | `PENDING` |
| `ss7-sms-interception` | `MOBILE_TELECOM_SPYWARE` | T1638 | Foreign exchange claims the subscriber is roaming with it | `PENDING` |
| `afd-driver-cve-2024-38193` | `KERNEL_FIRMWARE_BYOVD` | T1068, CVE-2024-38193 | Default network driver is raced so no driver needs importing | `PENDING` |
| `drupalgeddon2-cve-2018-7600` | `NETWORK_WEB` | T1190, CVE-2018-7600 | Form array smuggles a callback key the renderer calls | `PENDING` |
| `snatch-safe-mode-reboot` | `RANSOMWARE_EXTORTION` | T1688 | Machine restarts into a mode where guards do not wake | `PENDING` |
| `entra-seamless-sso-azureadssoacc` | `CLOUD_SAAS` | T1558.002 | One never-rotated computer key signs into the cloud as anyone | `PENDING` |

### B40 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `port-monitor-spoolsv-persistence` | `MALWARE` | T1547.010 | Spooler loads a rogue port driver at boot | `PENDING` |
| `onenote-embedded-attachment-lure` | `MALWARE` | T1204.002 | Fake button image covers several stacked script attachments | `PENDING` |
| `nx-s1ngularity-ai-cli-abuse` | `SUPPLY_CHAIN_CICD` | T1195.001 | Install script asks the developer's own assistant to search for secrets | `PENDING` |
| `skeleton-key-lsass-master-password` | `ACTIVE_DIRECTORY` | T1556.001 | One extra password opens every account while real ones still work | `PENDING` |
| `panos-management-chain-cve-2024-0012` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2024-0012, CVE-2024-9474 | Header switches the check off and the user name runs as root | `PENDING` |
| `model-extraction-api-distillation` | `AI_LLM_MLOPS_SECURITY` | AML.T0024.002 | Thousands of questions rebuild a copy of the machine | `PENDING` |
| `zimbra-zip-slip-cve-2022-27925` | `NETWORK_WEB` | T1190, CVE-2022-27925 | Archive entry climbs out of its folder into the web root | `PENDING` |
| `rockwell-logix-key-cve-2021-22681` | `ICS_OT_SCADA` | T0843, CVE-2021-22681 | Every controller trusts one key found in the programming software | `PENDING` |
| `zenbleed-cve-2023-20593` | `KERNEL_FIRMWARE_BYOVD` | T1212, CVE-2023-20593 | Register marked empty still shows the last tenant's note | `PENDING` |
| `mshtml-activex-cve-2021-40444` | `MALWARE` | T1203, CVE-2021-40444 | Document renderer unpacks a cabinet outside its folder and loads it | `PENDING` |

### B41 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `macos-launchagent-persistence` | `MALWARE` | T1543.001 | Property list tells launchd to restart the implant forever | `PENDING` |
| `vba-stomping-pcode-mismatch` | `MALWARE` | T1564.007 | Visible macro source is harmless while compiled p-code runs | `PENDING` |
| `entra-pta-agent-backdoor` | `CLOUD_SAAS` | T1556.007 | On-premises checker says yes to every password | `PENDING` |
| `sonicwall-sma-overstep-rootkit` | `ZERO_DAY_APPLIANCES` | T1542 | Boot image is repacked so the implant returns after updates | `PENDING` |
| `roundcube-svg-xss-cve-2023-5631` | `NETWORK_WEB` | T1203, CVE-2023-5631 | Reading a mail lets a drawing run script and copy the inbox | `PENDING` |
| `typosquatting-pypi-lookalike` | `SUPPLY_CHAIN_CICD` | T1195.001 | One wrong letter picks the neighbouring box on the shelf | `PENDING` |
| `winrar-ads-traversal-cve-2025-8088` | `MALWARE` | T1203, CVE-2025-8088 | Hidden stream paths drop files into Startup while a CV is extracted | `PENDING` |
| `entra-foci-refresh-token-pivot` | `CLOUD_SAAS` | T1550.001 | One app's renewal pass is traded for another app's pass | `PENDING` |
| `cisco-smart-install-cve-2018-0171` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2018-0171 | Setup helper left on hands out and replaces switch settings | `PENDING` |
| `rowhammer-dram-bit-flip` | `KERNEL_FIRMWARE_BYOVD` | T1068 | Repeated knocking on two rows flips a switch in the row between | `PENDING` |

### B42 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `adminsdholder-sdprop-persistence` | `ACTIVE_DIRECTORY` | T1098 | Hourly repair job copies the attacker back onto every admin | `PENDING` |
| `grafana-plugin-traversal-cve-2021-43798` | `NETWORK_WEB` | T1190, CVE-2021-43798 | Public plug-in folder leads upward to the secret database | `PENDING` |
| `smartscreen-shortcut-cve-2024-21412` | `MALWARE` | T1553.005, CVE-2024-21412 | Shortcut points to a shortcut so the warning label is lost | `PENDING` |
| `shrinklocker-bitlocker-abuse` | `RANSOMWARE_EXTORTION` | T1486 | Owner's own safe is relocked and the spare keys are removed | `PENDING` |
| `k8s-api-upgrade-cve-2018-1002105` | `CONTAINERS_KUBERNETES` | T1190, CVE-2018-1002105 | Failed upgrade leaves an admin line open to the caller | `PENDING` |
| `imsi-catcher-downgrade` | `MOBILE_TELECOM_SPYWARE` | T1638 | Louder tower makes phones speak an old, unlocked language | `PENDING` |
| `second-order-sql-injection` | `DATABASE_DATA_PLATFORMS` | T1190 | Safe stored name turns dangerous when a later job reads it | `PENDING` |
| `membership-inference-training-leak` | `AI_LLM_MLOPS_SECURITY` | AML.T0024.000 | Machine reacts with too much confidence to a face it has seen | `PENDING` |
| `uac-bypass-fodhelper-registry` | `MALWARE` | T1548.002 | Auto-elevating tool looks up a user-writable command | `PENDING` |
| `slopsquatting-hallucinated-package` | `SUPPLY_CHAIN_CICD` | T1195.001 | Assistant invents a name and the attacker registers it | `PENDING` |

### B43 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `sid-history-injection` | `ACTIVE_DIRECTORY` | T1134.005 | Old identity line in a badge still opens admin doors | `PENDING` |
| `apache-httpd-cve-2021-41773` | `NETWORK_WEB` | T1190, CVE-2021-41773 | One encoded dot slips past normalisation toward cgi-bin | `PENDING` |
| `web-cache-poisoning-unkeyed-header` | `NETWORK_WEB` | T1190 | One poisoned copy is stored and served to every visitor | `PENDING` |
| `cross-forest-trust-key-forgery` | `ACTIVE_DIRECTORY` | T1558 | Bridge pass between two domains is forged with the shared key | `PENDING` |
| `entra-cross-tenant-sync-backdoor` | `CLOUD_SAAS` | T1484.002 | Standing bridge pushes attacker users into the tenant | `PENDING` |
| `parent-pid-spoofing-lineage-forgery` | `MALWARE` | T1134.004 | Child process is registered under a parent that never made it | `PENDING` |
| `logofail-uefi-cve-2023-40238` | `KERNEL_FIRMWARE_BYOVD` | T1542.001, CVE-2023-40238 | Boot picture carries code that runs before the lock is checked | `PENDING` |
| `modbus-coil-write-pump-overflow` | `ICS_OT_SCADA` | T1692.001 | Anyone on the wire can say open and the valve obeys | `PENDING` |
| `jwt-algorithm-confusion` | `NETWORK_WEB` | T1606 | Public key is reused as the secret for a different lock | `PENDING` |
| `squiblydoo-regsvr32-scriptlet` | `MALWARE` | T1218.010 | Signed registrar fetches and runs a remote script object | `PENDING` |

### B44 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `f5-tmui-cve-2020-5902` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2020-5902 | Front proxy and back server read a semicolon differently | `PENDING` |
| `triton-inference-chain-cve-2025-23319` | `AI_LLM_MLOPS_SECURITY` | T1190, CVE-2025-23319 | Error message tells the caller the name of a private room | `PENDING` |
| `golden-gmsa-kds-root-key` | `ACTIVE_DIRECTORY` | T1555 | Stolen root recipe computes every managed password offline | `PENDING` |
| `npm-manifest-confusion` | `SUPPLY_CHAIN_CICD` | T1195.001 | Label on the shelf and label inside the box disagree | `PENDING` |
| `omigod-omi-agent-cve-2021-38647` | `CLOUD_SAAS` | T1190, CVE-2021-38647 | Request with no identity card is treated as root | `PENDING` |
| `mshta-remote-hta-execution` | `MALWARE` | T1218.005 | Signed HTML host runs a page outside browser protections | `PENDING` |
| `akira-webcam-smb-encryption` | `RANSOMWARE_EXTORTION` | T1486 | Blocked at the server, the crew locks files from a camera | `PENDING` |
| `nodejs-prototype-pollution-rce` | `NETWORK_WEB` | T1190 | Edit to the shared template changes every object afterwards | `PENDING` |
| `lojax-uefi-spi-implant` | `KERNEL_FIRMWARE_BYOVD` | T1542.001 | New disk is installed and the implant writes itself back | `PENDING` |
| `k8s-static-pod-manifest-persistence` | `CONTAINERS_KUBERNETES` | T1610 | Node reads its own local list that headquarters cannot delete | `PENDING` |

### B45 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `f5-icontrol-cve-2022-1388` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2022-1388 | Proxy is told to drop the very label that proves a check is due | `PENDING` |
| `msbuild-inline-task-execution` | `MALWARE` | T1127.001 | Build tool compiles attacker code from a project file in memory | `PENDING` |
| `sms-blaster-fake-base-station` | `MOBILE_TELECOM_SPYWARE` | T1660 | Car with a small tower texts every phone in the street | `PENDING` |
| `single-packet-race-condition` | `NETWORK_WEB` | T1190 | Many requests cross the check before the balance is updated | `PENDING` |
| `gpp-cpassword-sysvol` | `ACTIVE_DIRECTORY` | T1552.006 | Shared folder holds locked passwords whose key was published | `PENDING` |
| `vcenter-upload-cve-2021-21972` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2021-21972 | Archive drops a key into the administrator's key folder | `PENDING` |
| `chaosdb-cosmos-notebook-cross-tenant` | `CLOUD_SAAS` | T1190 | Shared building's service corridor leads into other flats | `PENDING` |
| `github-actions-cache-poisoning` | `SUPPLY_CHAIN_CICD` | T1195.002 | Low-trust job leaves a prepared toolbox for the release job | `PENDING` |
| `bootkitty-linux-uefi-bootkit` | `KERNEL_FIRMWARE_BYOVD` | T1542.003 | Seal check in the boot chain is patched to always say valid | `PENDING` |
| `xxe-external-entity-file-read` | `NETWORK_WEB` | T1190 | Document asks its reader to fetch and paste another file | `PENDING` |

### B46 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `cmstp-inf-profile-execution` | `MALWARE` | T1218.003 | Network profile installer follows a hostile setup section | `PENDING` |
| `ladder-logic-manipulation-of-view` | `ICS_OT_SCADA` | T0832 | Gauge replays a normal day while the tank rises | `PENDING` |
| `agent-memory-poisoning` | `AI_LLM_MLOPS_SECURITY` | AML.T0080.000 | False note in the diary guides every later day | `PENDING` |
| `appdomainmanager-config-injection` | `MALWARE` | T1574.014 | Config file beside a signed .NET program names the first code to load | `PENDING` |
| `ms14-068-pac-checksum-cve-2014-6324` | `ACTIVE_DIRECTORY` | T1558, CVE-2014-6324 | Controller accepts a weak homemade seal on group membership | `PENDING` |
| `workspace-one-ssti-cve-2022-22954` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2022-22954 | Device label is rendered as a formula | `PENDING` |
| `gcp-domain-wide-delegation-abuse` | `CLOUD_SAAS` | T1098.003 | One service key can speak as every employee | `PENDING` |
| `olympic-destroyer-false-flag` | `RANSOMWARE_EXTORTION` | T1485 | Forged fingerprints point investigators at another suspect | `PENDING` |
| `hybridpetya-secureboot-cve-2024-7344` | `KERNEL_FIRMWARE_BYOVD` | T1542.003, CVE-2024-7344 | Signed loader opens an unsigned crate beside it | `PENDING` |
| `self-hosted-runner-persistence` | `SUPPLY_CHAIN_CICD` | T1195.002 | Visitor's job leaves a process on a machine that is never cleaned | `PENDING` |

### B47 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `server-side-template-injection-jinja` | `NETWORK_WEB` | T1190 | Name field is treated as part of the letter template | `PENDING` |
| `macos-dylib-hijack-rpath` | `MALWARE` | T1574.004 | Loader checks an empty earlier shelf the attacker fills | `PENDING` |
| `memcached-reflection-amplification` | `NETWORK_WEB` | T1498.002 | Postcard with a false sender returns as a truckload | `PENDING` |
| `raspberry-robin-usb-worm` | `MALWARE` | T1091 | Shortcut on a USB stick makes the installer call a hacked NAS | `PENDING` |
| `password-filter-dll-credential-capture` | `ACTIVE_DIRECTORY` | T1556.002 | Password quality checker copies each new password | `PENDING` |
| `cisco-ise-api-cve-2025-20281` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2025-20281 | Identity gatekeeper itself runs a caller's sentence | `PENDING` |
| `elasticsearch-meow-open-index-wipe` | `DATABASE_DATA_PLATFORMS` | T1485 | Unlocked index is erased by a bot that leaves one word | `PENDING` |
| `gcp-metadata-ssh-key-injection` | `CLOUD_SAAS` | T1098.004 | Key written on a notice board is installed on every machine | `PENDING` |
| `ntfs-alternate-data-stream-hiding` | `MALWARE` | T1564.004 | Second drawer attached to a file that Explorer never lists | `PENDING` |
| `k8s-exposed-dashboard-cryptojacking` | `CONTAINERS_KUBERNETES` | T1496.001 | Unlocked control panel shows cloud keys and rents power | `PENDING` |

### B48 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `bluetooth-hid-cve-2023-45866` | `MOBILE_TELECOM_SPYWARE` | T1458, CVE-2023-45866 | Phone accepts a keyboard that never asked to pair | `PENDING` |
| `dns-rebinding-localhost-pivot` | `NETWORK_WEB` | T1189 | Same name changes its address between two visits | `PENDING` |
| `morris-ii-genai-email-worm` | `AI_LLM_MLOPS_SECURITY` | AML.T0061 | Reply contains the sentence that makes the next assistant repeat it | `PENDING` |
| `thunderbolt-dma-attack` | `KERNEL_FIRMWARE_BYOVD` | T1200 | Plug-in device reads memory through its own service lift | `PENDING` |
| `mitm6-dhcpv6-wpad-ldap-relay` | `ACTIVE_DIRECTORY` | T1557.003 | Unused IPv6 lets a rogue host become everyone's DNS server | `PENDING` |
| `wing-ftp-null-byte-cve-2025-47812` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2025-47812 | Login check stops reading early and the session file does not | `PENDING` |
| `hidden-virtual-machine-qemu` | `MALWARE` | T1564.006 | Attacker computer runs inside the victim computer beyond agent sight | `PENDING` |
| `vscode-extension-glassworm` | `SUPPLY_CHAIN_CICD` | T1195.001 | Instructions are written in characters no reviewer can see | `PENDING` |
| `ev-charger-ocpp-session-hijack` | `ICS_OT_SCADA` | T0830 | Second caller with the same station name takes the line | `PENDING` |
| `oidc-workload-federation-wildcard` | `CLOUD_SAAS` | T1550.001 | Trust rule accepts any repository on the platform | `PENDING` |

### B49 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `domain-fronting-cdn-c2` | `NETWORK_WEB` | T1090.004 | Outer envelope shows a trusted name and the inner one another | `PENDING` |
| `subdomain-takeover-dangling-cname` | `NETWORK_WEB` | T1584.001 | Old signpost still points to an empty lot the attacker rents | `PENDING` |
| `steganography-image-payload` | `MALWARE` | T1027.003 | Lowest colour bits of a photo are reassembled into code | `PENDING` |
| `whispergate-fake-ransomware` | `RANSOMWARE_EXTORTION` | T1561.002 | Ransom note is shown but no key was ever made | `PENDING` |
| `ntlm-reflection-cve-2025-33073` | `ACTIVE_DIRECTORY` | T1187, CVE-2025-33073 | Machine is tricked into answering its own challenge | `PENDING` |
| `solarwinds-whd-cve-2024-28987` | `ZERO_DAY_APPLIANCES` | T1078.001, CVE-2024-28987 | Same factory key is cut into every unit | `PENDING` |
| `tpm-bus-sniffing-bitlocker` | `KERNEL_FIRMWARE_BYOVD` | T1200 | Key is spoken aloud on two wires during boot | `PENDING` |
| `teams-helpdesk-quick-assist-vishing` | `CLOUD_SAAS` | T1566.004 | Flood of mail is followed by a friendly rescuer | `PENDING` |
| `docker-hub-malicious-base-image` | `SUPPLY_CHAIN_CICD` | T1195.002 | Popular foundation block comes with a miner inside | `PENDING` |
| `openclaw-token-exfil-cve-2026-25253` | `AI_LLM_MLOPS_SECURITY` | T1539, CVE-2026-25253 | Link tells the agent's panel to dial a stranger and hand over its key | `PENDING` |

### B50 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `fast-flux-dns-botnet` | `NETWORK_WEB` | T1568.001 | Address changes every few minutes across hijacked homes | `PENDING` |
| `environmental-keying-execution-guardrail` | `MALWARE` | T1480.001 | Payload unlocks only when the machine name completes the key | `PENDING` |
| `sandbox-evasion-user-activity` | `MALWARE` | T1497.002 | Malware waits for human mouse movement before acting | `PENDING` |
| `sccm-hierarchy-takeover-relay` | `ACTIVE_DIRECTORY` | T1072 | Site server's own login is relayed to its database for full control | `PENDING` |
| `veeam-backup-cve-2024-40711` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2024-40711 | Backup vault keeper opens a boxed instruction | `PENDING` |
| `windows-downdate-cve-2024-21302` | `KERNEL_FIRMWARE_BYOVD` | T1689, CVE-2024-21302 | Updater is handed an old parts list and reports fully updated | `PENDING` |
| `argocd-repo-credentials-cve-2025-55190` | `CONTAINERS_KUBERNETES` | T1552.007, CVE-2025-55190 | Project card printed for a clerk includes the repository keys | `PENDING` |
| `simjacker-sim-toolkit` | `MOBILE_TELECOM_SPYWARE` | T1430 | Silent message makes the SIM card report its cell | `PENDING` |
| `mfa-device-registration-hijack` | `CLOUD_SAAS` | T1098.005 | First person to arrive registers their own phone | `PENDING` |
| `der-solar-inverter-rtu-wiper` | `ICS_OT_SCADA` | T1693.001 | Field units lose their firmware while turbines keep turning unseen | `PENDING` |

### B51 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `domain-generation-algorithm-conficker` | `NETWORK_WEB` | T1568.002 | Both sides compute the same daily list of meeting places | `PENDING` |
| `sleep-obfuscation-ekko` | `MALWARE` | T1027 | Implant encrypts itself between check-ins and a timer wakes it | `PENDING` |
| `direct-syscalls-edr-hook-bypass` | `MALWARE` | T1106 | Code enters the kernel by a side door past the hooked hallway | `PENDING` |
| `dcom-mmc20-lateral-movement` | `ACTIVE_DIRECTORY` | T1021.003 | Remote office object is asked to run a command for the caller | `PENDING` |
| `mikrotik-winbox-cve-2018-14847` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2018-14847 | Router hands over its user file and becomes a proxy | `PENDING` |
| `jumpcloud-lazarus-targeted-command` | `SUPPLY_CHAIN_CICD` | T1195.002 | Management service sends a poisoned order to five customers | `PENDING` |
| `dragonforce-simplehelp-cve-2024-57727` | `RANSOMWARE_EXTORTION` | T1190, CVE-2024-57727 | Support company's master remote opens all client offices | `PENDING` |
| `dkom-eprocess-unlinking` | `KERNEL_FIRMWARE_BYOVD` | T1014 | Two neighbours in a chain hold hands over the hidden one | `PENDING` |
| `n8n-ni8mare-cve-2026-21858` | `AI_LLM_MLOPS_SECURITY` | T1190, CVE-2026-21858 | Form is announced as one kind and read as another | `PENDING` |
| `entra-dynamic-group-rule-abuse` | `CLOUD_SAAS` | T1098.003 | Guest edits a profile field and the rule admits them | `PENDING` |

### B52 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `icmp-tunnel-covert-channel` | `NETWORK_WEB` | T1095 | Data rides inside the padding of ordinary pings | `PENDING` |
| `etw-patching-blinding-telemetry` | `MALWARE` | T1685 | First instruction of the event writer becomes an immediate return | `PENDING` |
| `gootloader-seo-poisoning` | `MALWARE` | T1608.006 | Search ranking leads to a fake forum with the exact template | `PENDING` |
| `wmiexec-remote-process-create` | `ACTIVE_DIRECTORY` | T1047 | Management service starts a process and leaves output on a share | `PENDING` |
| `hikvision-camera-cve-2021-36260` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2021-36260 | Language setting of a camera is run as a command | `PENDING` |
| `mssql-xp-dirtree-ntlm-coercion` | `DATABASE_DATA_PLATFORMS` | T1187 | Database is asked to look at a folder and shows its badge | `PENDING` |
| `expired-maintainer-domain-takeover` | `SUPPLY_CHAIN_CICD` | T1195.001 | Attacker rents the lapsed mailbox and asks for a reset | `PENDING` |
| `linux-lkm-pumakit-rootkit` | `KERNEL_FIRMWARE_BYOVD` | T1014 | Directory listing is censored between kernel and reader | `PENDING` |
| `arp-spoofing-lan-interception` | `NETWORK_WEB` | T1557.002 | Two neighbours are each told the attacker is the other | `PENDING` |
| `terraform-state-tampering-drift` | `CLOUD_SAAS` | T1565.001 | Blueprint copy is altered so the builder tears down a wall | `PENDING` |

### B53 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `chisel-reverse-tunnel-pivot` | `NETWORK_WEB` | T1572 | Inside host opens an outbound pipe that carries traffic back in | `PENDING` |
| `dlink-nas-cve-2024-3273` | `ZERO_DAY_APPLIANCES` | T1190, CVE-2024-3273 | Retired device with a built-in account is never repaired | `PENDING` |
| `socgholish-fake-browser-update` | `MALWARE` | T1189 | Trusted website swaps its page for an update prompt for chosen visitors | `PENDING` |
| `password-spraying-smart-lockout` | `ACTIVE_DIRECTORY` | T1110.003 | One common key is tried once on every door | `PENDING` |
| `amos-macos-keychain-stealer` | `MALWARE` | T1555.001 | Fake system dialog collects the one password that opens Keychain | `PENDING` |
| `siloscape-windows-container-escape` | `CONTAINERS_KUBERNETES` | T1611 | Global link inside a silo points at the real C drive | `PENDING` |
| `checkm8-bootrom-cve-2019-8900` | `MOBILE_TELECOM_SPYWARE` | T1458, CVE-2019-8900 | Fault is carved into the chip and cannot be repaired | `PENDING` |
| `norsk-hydro-lockergoga` | `RANSOMWARE_EXTORTION` | T1531 | Staff are signed out and factories return to paper | `PENDING` |
| `wifi-evil-twin-captive-portal` | `NETWORK_WEB` | T1557.004 | Louder copy of a known network attracts devices | `PENDING` |
| `embedding-inversion-vector-store` | `AI_LLM_MLOPS_SECURITY` | AML.T0024.001 | Number fingerprints are turned back into readable sentences | `PENDING` |

### B54 — New topics (0/10)

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `telegram-dead-drop-c2` | `NETWORK_WEB` | T1102.002 | Orders arrive as normal messages in a public chat service | `PENDING` |
| `automatic-tank-gauge-tampering` | `ICS_OT_SCADA` | T1694.001 | Unlocked fuel gauge is renamed and its alarm limits moved | `PENDING` |
| `macos-tcc-bypass-xcsset-cve-2021-30713` | `MALWARE` | T1548.006, CVE-2021-30713 | Malware is planted inside an app that already has screen access | `PENDING` |
| `trivy-action-tag-hijack-2026` | `SUPPLY_CHAIN_CICD` | T1195.002, CVE-2026-33634 | Moving label on a trusted tool is moved to a different box | `PENDING` |
| `vmware-vmx-escape-cve-2025-22224` | `KERNEL_FIRMWARE_BYOVD` | T1611, CVE-2025-22224 | Size is checked twice and changes between the two looks | `PENDING` |
| `adversary-passkey-downgrade-aitm` | `CLOUD_SAAS` | T1556.006 | Proxy pretends the browser is too old for the strong lock | `PENDING` |
| `dnsadmins-serverlevelplugindll` | `ACTIVE_DIRECTORY` | T1543.003 | DNS role assigns a plug-in that the controller loads | `PENDING` |
| `quad7-soho-router-relay-network` | `ZERO_DAY_APPLIANCES` | T1090.003 | Each password guess arrives from a different family home | `PENDING` |
| `cookie-tossing-session-fixation` | `NETWORK_WEB` | T1539 | Sibling site plants a cookie the main site trusts | `PENDING` |
| `clipboard-crypto-address-swapper` | `MALWARE` | T1115 | Wallet address is swapped between copy and paste | `PENDING` |

### Reserve topics

| Scenario | Category | Technique / CVE | Mechanism to show | Status |
| :--- | :--- | :--- | :--- | :--- |
| `certutil-decode-staging` | `MALWARE` | T1140 | Certificate tool turns an encoded text file back into a program | `PENDING` |
| `laps-password-attribute-read` | `ACTIVE_DIRECTORY` | T1555 | Local admin passwords are readable by a forgotten group | `PENDING` |
| `sccm-network-access-account-theft` | `ACTIVE_DIRECTORY` | T1552 | Newly enrolled fake client is handed deployment credentials | `PENDING` |
| `wsus-update-spoofing-mitm` | `ACTIVE_DIRECTORY` | T1557 | Approved update answer is replaced while in transit | `PENDING` |
| `graphql-alias-batching-brute-force` | `NETWORK_WEB` | T1110 | One envelope carries hundreds of guesses past the counter | `PENDING` |
| `aws-ses-hijack-phishing-relay` | `CLOUD_SAAS` | T1496.004 | Stolen key raises the sending quota and rents the good name | `PENDING` |
| `google-apps-script-persistence` | `CLOUD_SAAS` | T1546 | Script attached to a sheet keeps forwarding after a password reset | `PENDING` |
| `gitlab-runner-registration-token-theft` | `SUPPLY_CHAIN_CICD` | T1552.001 | Rogue worker joins the pool and is handed jobs with secrets | `PENDING` |
| `trojanized-mirror-linux-mint-iso` | `SUPPLY_CHAIN_CICD` | T1195.002 | Website keeps its look while the download arrow is re-aimed | `PENDING` |
| `k8s-image-pull-secret-registry-pivot` | `CONTAINERS_KUBERNETES` | T1552.007 | Delivery slip in each pod opens the central warehouse | `PENDING` |
| `istio-sidecar-traffic-policy-bypass` | `CONTAINERS_KUBERNETES` | T1685 | Traffic under one special user number skips the inspection desk | `PENDING` |
| `bacnet-building-automation-lockout` | `ICS_OT_SCADA` | T0814 | Building forgets its lights and the only key is changed | `PENDING` |
| `mongobleed-zlib-cve-2025-14847` | `DATABASE_DATA_PLATFORMS` | T1190, CVE-2025-14847 | Compressed parcel lies about its size and returns old memory | `PENDING` |
| `sql-trigger-persistence-backdoor` | `DATABASE_DATA_PLATFORMS` | T1505.001 | Coupon text on an order creates an administrator | `PENDING` |

<!-- BATCHES:END -->

---

## 10. Batch Closing Checklist

- [ ] Every item is `DONE` with a complete quality record and no open defect, or `MERGED` with a finished replacement.
- [ ] `node scripts/roadmap.mjs check`, the unit tests, lint and the production build pass.
- [ ] Two earlier scenarios were reviewed next to this batch, and the batch is not weaker.
- [ ] The batch report exists and states first-pass failures and measured time per scenario.
- [ ] The Master Backlog, sitemap and `llms-full.txt` reflect the new scenarios.
