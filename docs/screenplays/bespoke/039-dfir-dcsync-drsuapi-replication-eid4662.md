# Director's Blueprint: DCSync (`dfir-dcsync-drsuapi-replication-eid4662`)

> **Scope**: Rebuild for [`ROADMAP-500`](../../roadmap/ROADMAP-500.md). Replaces the earlier version and its shared choreography.  
> **Status**: IN_PRODUCTION  
> **Checked sources**: Microsoft `MS-DRSR`, Microsoft schema pages of the replication rights, event pages `4662`, `4624`, `4724`, `4769` and `5136`, forest recovery guide (krbtgt), CISA `CM0050`, MITRE `T1003.006`, ADSecurity 1729, NVISO, mimikatz source, SigmaHQ, Splunk `attack_data`.

---

## 1. Technical Plan

| Step | What happens | ATT&CK | Evidence |
| ---: | :--- | :--- | :--- |
| 1 | A retired sync tool leaves its account and two replication rights behind. The attacker has the password of this account. | `T1078.002` | Permission list of the domain, printed with `dsacls` |
| 2 | mimikatz on a workstation calls `DRSGetNCChanges`. The server checks the rights and returns the krbtgt key. | `T1003.006` | Sysmon 1, Zeek `dce_rpc.log` |
| 3 | Event 4662 names the account and the right, event 4624 the address. The Logon ID joins them. | `T1003.006` | Events 4662 and 4624, list of expected callers |
| 4 | The stolen key makes forged tickets possible. The rights are removed, then krbtgt is reset twice. | `T1558.001` | Events 4724 and 4769 with code `0x1F` |

- **Names:** `CORP-DC01` 10.20.10.10, `CORP-DC02` 10.20.10.11, `WKS-ADMIN-07` 10.20.14.88, account `CORP\svc_dirsync`, Logon ID `0x5d2a91`, port 50412 to 49668.
- **Default rights:** domain controllers have *Replicating Directory Changes* through `NT AUTHORITY\ENTERPRISE DOMAIN CONTROLLERS` and *Replicating Directory Changes All* through `Domain Controllers` (Microsoft, error 8453). `Administrators` has both.
- **Not claimed:** that the audit entry (SACL) exists by default. The text tells the reader to check it. This is true for event 4662 and for event 5136.
- **Memory section:** yes. The interface UUID is in `lsass.exe` of the server and in the program on the workstation. The console text of `conhost.exe` shows the account with the received key; the command line names the account too.

---

## 2. World

The key office of a company. Branch houses may order copies of all keys, so every house has the same set. A pass with two gold marks is enough to order.

- **Mute test:** A stranger lays a pass with two gold marks on a counter. The clerk compares the marks, copies a gold key and hands over the copy. The gold key is still there when the stranger leaves.
- **Swap test:** The story depends on a *legitimate copy service* that checks marks and not persons, and on an original that never leaves. A theft, a break-in or a malware story does not fit it.
- **Colours:** Red belongs to the stranger and to every copy. Gold belongs to the office. New things of the defenders are green.

| Technical part | Object | Change |
| :--- | :--- | :--- |
| Domain controller | Key office with a clerk | Works as usual |
| Two replication rights | Two gold marks | Laid into a row, never taken out |
| `DRSGetNCChanges` | Order card | Rides on a belt |
| krbtgt key | Gold key, master stamp | Copied, stays in its place |
| Answer | Red key, red tile with a print | Leaves the office |
| Event 4662 / 4624 | Two half cards | Joined at a half ring |
| Password history of krbtgt | Tester with two places | New plates push the old ones on |
| Failure `0x1F` | Red lamp, closed door | Only after the second plate |

---

## 3. Scenes

| Section | Place | Phases |
| :--- | :--- | :--- |
| Overview (22.5 s) | Counter hall | Pass shown · marks checked · key copied · copy handed over · original still there |
| Step 1 (17 s) | Office | Two marks laid into the row · helper leaves with the box · stranger uses the row |
| Step 2 (21 s) | Mail room with a partition | Card rides in · stamp leaves a print · tile rides out |
| Step 3 (16 s) | Control room | First half read · halves joined · marker set at a desk |
| Step 4 (17.5 s) | Gatehouse | First plate moves the red one · second plate pushes it out · door stays shut |
| Memory (15.5 s) | Evidence laboratory | Template fits the first case · fits the second case · red key under the lid |

---

## 4. Clips and Whiteboards

- **Step 1:** clip shows the permission list over time; board is a table of holders and reasons.
- **Step 2:** clip shows one connection with the check of two rights; board is a sequence between two computers.
- **Step 3:** clip slides two events together; board puts the shared number in the middle.
- **Step 4:** clip shows a queue with two places; board shows three states side by side.
- **Memory:** clip moves a search window over three memories; board separates expected hits from findings.
