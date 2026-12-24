# Director's Blueprint: Kerberoasting (`ad-kerberoasting`)

> **Scope**: Rebuild for [`ROADMAP-500`](../../roadmap/ROADMAP-500.md). Replaces the hotel concierge version of 2026.  
> **Status**: IN_PRODUCTION  
> **Checked sources**: Microsoft Learn events 4768 and 4769, Microsoft KB5021131 and KB5073381, Microsoft Security Blog of 11 October 2024, MITRE ATT&CK, CISA `AA24-190A`, RFC 3962, RFC 4120 and RFC 4757, source code of Rubeus and hashcat, hashcat benchmark of an RTX 4090, SigmaHQ.

---

## 1. Technical Plan

| Step | What happens | ATT&CK | Evidence |
| ---: | :--- | :--- | :--- |
| 1 | `Rubeus.exe` runs as the ordinary user `j.miller` on WKS-OPS-12 and asks CORP-DC01 for user accounts with a service name. It finds `svc_sql_prod` and the decoy `svc_backup_adm`. | `T1558.003` | Security 4688, Sysmon 3 |
| 2 | CORP-DC01 issues service tickets. The ticket for `svc_sql_prod` uses RC4 (`0x17`), because the account has no own setting and the default `0x27` applies. The session key uses AES (`0x12`). | `T1558.003` | Security 4769, twice |
| 3 | The saved ticket is attacked with hashcat mode 13100 on a computer of the attacker. The password is `Winter2024!SQL`. No server takes part. | `T1110.002` | Nothing in the company. The hashcat output is shown for teaching. |
| 4 | The attacker signs in with the password, opens `ADMIN$` on FIN-SQL01 and installs a service. The team then moves the database to a group managed account with AES only. | `T1021.002`, `T1078.002`, `T1569.002` | Security 4768 and 4624, System 7045, later 4769 with `0x12` |

- **Story time:** the attack is on 18 November 2025 and the check after the repair on 19 November. This is before the Windows updates of April 2026, which change the default to AES only (`0x18`). The check comes from the clean computer WKS-SEC-03 (10.20.40.21, user `k.lang`), because the attacked computers are isolated.
- **Not Pass the Hash:** step 4 uses the found password. Event 4768 shows an AES key, which can only be made from the password or from a stolen AES key.
- **Memory section:** yes. The ticket in `Rubeus.exe` contains `A0 03 02 01 17`, the ticket for the managed account contains `A0 03 02 01 12`.

---

## 2. World

A house with a service desk. Every service room has a sign. The padlock on a box from the desk fits the same key as the door of the room.

- **Mute test:** A visitor finds a card with an orange sign and shows an ordinary membership card at the desk. The clerk locks a box with an orange padlock. The visitor does not go to the orange room, but carries the box to a private workshop and tries keys until one turns. The same key opens the real door with the orange sign.
- **Swap test:** The story depends on a locked thing that is given to everybody and that can be tried without a witness.
  - AS-REP roasting: no valid card would be shown.
  - Pass the Hash: a stolen key would be used at once, and nobody would try keys.
  - Golden ticket: the visitor would make a box without the desk.
  - Password spraying: the keys would be tried at real doors.
- **Colours:** Orange belongs to the attacked service: sign, padlock, door lock. Green is the decoy in step 1 and the managed account in the memory section. The visitor wears a wine-red jacket and a dark cap. The device of the attacker is red.

| Technical part | Object | Change |
| :--- | :--- | :--- |
| Active Directory | Drawer with member cards | Carried to the table, searched |
| Service name (SPN) | Coloured sign on a card | Two cards lie side by side at the end |
| Sign-in ticket of the user | Blue membership card | Laid on the reader, green lamp |
| Service ticket | Grey box | Closed, locked, carried away |
| Encrypted part of the ticket | Sealed packet with an orange ribbon | Put into the box in step 2, taken out in step 3 |
| Key of the service account | Orange padlock | Hung on the box, later opened |
| Password guesses | Row of keys on a mat | Tried one after another |
| Found password | Golden key | Turns in the padlock and in the real door |
| FIN-SQL01 | Room behind the door with the orange sign | Door slides open |
| Installed service | Red device with a lamp | Put on the table, lamp on |
| Random password of the managed account | Green key with very many teeth | Lifted, opens the green padlock |

---

## 3. Scenes

| Section | Place | Phases |
| :--- | :--- | :--- |
| Overview (28 s) | Cutaway of desk, workshop and real room | Card shown · box handed out · wrong key · right key · real door opened |
| Step 1 (15 s) | Archive | Drawer carried to the table · orange card found · green card found |
| Step 2 (15 s) | Counter hall | Card on the reader, packet put into the box · padlock closes the box · card and box leave the house |
| Step 3 (19.8 s) | Workshop | First key fails · second key fails while the clock runs · third key opens the box, packet taken out |
| Step 4 (16 s) | Gatehouse and finance room | Visitor passes the guard · key opens the door, guard nods and greets · red device is put down and switched on |
| Memory (19.5 s) | Evidence laboratory | Golden key opens the orange padlock · green padlock stays shut · green key opens the green padlock, which is taken off |

---

## 4. Clips and Whiteboards

| Section | One sentence in space |
| :--- | :--- |
| Step 1 | A frame goes down a list of accounts, and only two rows stay lit. |
| Step 2 | A key moves from the domain controller onto the ticket and closes it. |
| Step 3 | Guesses fall through two machines, while the counters of the company stay at zero. |
| Step 4 | Three arrows between three computers, and each one leaves an event. |
| Memory | Two rows of bytes differ at the fifth byte, and two bars show the price of a guess. |

The six whiteboards use six layouts: a map, a filter with two questions, one answer with two parts, a loop, two rows that compare password and hash, and three rows of bytes.
