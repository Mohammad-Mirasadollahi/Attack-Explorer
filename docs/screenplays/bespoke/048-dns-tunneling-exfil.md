# Director's Blueprint: DNS Tunneling (`dns-tunneling-exfil`)

> **Scope**: Batch `B01` of [`ROADMAP-500`](../../roadmap/ROADMAP-500.md). Replaces the older version, whose facts were not verified.  
> **Status**: IN_PRODUCTION  
> **Checked sources**: RFC 1035, source code of dnscat2 0.07 (client and server), Microsoft Sysmon page, TrustedSec Sysmon Community Guide, Zeek 7.0 source, BIND 9.18 manual and source, CISA `AA24-249A` and memorandum of 21 April 2020, MITRE `G1003`, Unit 42 on BONDUPDATER, Elastic on false alarms, SigmaHQ

---

## 1. Technical Plan

| Step | What happens | ATT&CK | Evidence |
| ---: | :--- | :--- | :--- |
| 1 | dnscat2 encrypts a message, writes it as hexadecimal text and cuts it into labels of 60 characters in front of `cdn-status.example`. | `T1132.001` | Sysmon event 1, Zeek `dns.log` |
| 2 | The client sends its own UDP packet to the company resolver. Event 22 has no entry, event 3 names process and port. | `T1071.004` | Sysmon events 3 and 22 |
| 3 | The resolver asks the name server of the attacker. A TXT answer carries `DOWNLOAD`, and 500 names carry a file of 42,992 bytes. | `T1041` | Zeek `conn.log`, `dns.log`, counting rule |
| 4 | The memory is saved. A response policy zone answers NXDOMAIN before anything goes out, and the firewall lets only the resolver use port 53. | `T1071.004` | BIND `rpz` log, firewall log |

- **Calculation:** 255/2 − 18 − 1 − 5 = 103 bytes per packet, minus 17 bytes overhead = 86 bytes. 43,000 / 86 = 500 questions. All sample names are in `samples.ts`, and the entropy values are calculated from them.
- **Memory section:** yes. `outgoing_buffer` keeps the plain file and `encryptor_t` keeps the session keys while the process runs. In a recorded packet only 13 bytes are readable: header 5, signature 6, counter 2.
- **Counters:** one packet per 1.05 seconds while idle, one per 48 milliseconds during the transfer. The command meets packet 977 (`0x03d1`), the file leaves in packets 978 to 1477, and the refused question is packet 4629 (`0x1215`).
- **Window of the rule:** 09:30 to 09:45 with 1336 names, 500 of them long. The limit is 200.
- **Firewall:** direct web access is blocked from the beginning. Direct port 53 is open until step 4.
- **Not covered:** how the tool reached the workstation.

---

## 2. World

A boat yard guards the drawing of its new boat. No parcel may leave. Only question cards go out, and a trusted messenger house carries them to any address.

- **Mute test:** A drawing turns into bars and is cut into pieces that fill the front part of address cards. A messenger in blue carries the cards out. A stranger takes the pieces off, answers on the same card, and the drawing appears in the frame.
- **Swap test:** The story depends on a secret inside an address that an honest go-between must read and deliver. In a phishing, malware or network-scan story the go-between and the address have no meaning.
- **Colours:** The stranger and the address are red. The messenger house is blue. The code is violet and white. The yellow and orange boat is the secret.

| Technical part | Object | Change |
| :--- | :--- | :--- |
| File | Drawing of a boat | Coded, cut, put together again |
| Encryption and hexadecimal text | Press with a violet plate | Boat in, three pieces with bars out |
| Name with labels | Question card with a free field and a red end | Filled piece by piece |
| Company resolver | Messenger house, blue tray, blue gates | Carries every card |
| Event 22 | Register with yellow flags at the desk | Counts one card, misses the other |
| TXT answer | Red answer plate | Laid on the empty card |
| Policy zone | List with the red sign at the counter | Card is refused and locked away |
| Session key | Violet glass | Makes the boat visible on the coded card |

---

## 3. Scenes

| Section | Room | Phases |
| :--- | :--- | :--- |
| Overview (26 s) | Three rooms in one cut: yard, messenger house, stranger | Piece on the card · card over the window · messenger delivers · piece taken and answer given · answer returns |
| Step 1 (17 s) | Workshop with a press | Sheet goes in · bars come out · pieces fill the card |
| Step 2 (16.5 s) | Entrance with a guard's desk | One card, one flag · card into the tray · second card past the desk, no flag |
| Step 3 (19 s) | Sorting room with a belt | Greeting arrives · red order rides back · pieces fill the frame |
| Step 4 (17 s) | Counter of the messenger house | Red sign on the list · card compared · black cross and locked box |
| Memory (15 s) | Evidence laboratory | Box opened · violet glass taken out · same boat on the card |

---

## 4. Clips and Whiteboards

| Section | One sentence in space |
| :--- | :--- |
| Step 1 | One long bar becomes four bars below a limit line, and the domain is attached at the end. |
| Step 2 | Two lanes lead to the same resolver. Only one passes the recording point of event 22. |
| Step 3 | Arrows run between three columns, then a counter goes up to 500. |
| Step 4 | The same refusal in two orders: ask first, or refuse first. |
| Memory | Plain text left, encrypted text right, three bars of entropy, and a key that joins both sides. |

The six whiteboards use six different layouts: a loop, a name taken apart, two programs around one resolver, a rule in the middle of a cross, six numbered actions, and a record that passes the key.
