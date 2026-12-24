# Director's Blueprint: Log4Shell (`log4shell-dfir`)

> **Scope**: Pilot of [`ROADMAP-500`](../../roadmap/ROADMAP-500.md) batch `B01`. Replaces the pneumatic mailroom version of 2026.  
> **Status**: IN_PRODUCTION  
> **Checked sources**: Apache Log4j source code at tags `rel/2.14.1` and `rel/2.17.1`, Apache Log4j security page, CISA `AA21-356A`, `AA22-320A` and `ED 22-02`, MITRE `C0017`, Emerging Threats rules, SigmaHQ, Zeek script sources, Bechler's JNDI analysis.

---

## 1. Technical Plan

| Step | What happens | ATT&CK | Evidence |
| ---: | :--- | :--- | :--- |
| 1 | A request header with the plain lookup text is refused by a simple text filter. The same text in nested form passes. | `T1190` | Nginx access log with a custom format |
| 2 | Log4j 2.14.1 finds `${` in the message and hands it to `StrSubstitutor`, `Interpolator` and `JndiLookup`. The server opens an LDAP connection to the attacker. | `T1190` | Zeek `conn.log`, `ldap_search.log` |
| 3 | The directory answer names a class on the attacker's web server. Java 8u181 downloads and runs it, and `java` starts `/bin/sh`. | `T1059.004` | Zeek `http.log`, auditd `SYSCALL` and `EXECVE` |
| 4 | Outbound connections are denied by default, Log4j 2.17.1 is installed on a rebuilt server, and the same header is logged as plain text. | `T1190` | Firewall deny log, application log, empty `conn.log` |

- **Story time:** the attack is on 28 December 2021 and the retest on 29 December, because Log4j 2.17.1 was released on 27 December.
- **Java condition:** Java 8u191 and later refuse to load a class from a remote directory answer. This server runs 8u181.
- **Memory section:** yes. The memory of the 2.14.1 process shows the `jndi` entry in the lookup table of `Interpolator`. In 2.17.1 the entry is missing unless an administrator enables it.

---

## 2. World

A small company reception. One clerk has one duty: copy every note into the logbook. This clerk is the logging library.

- **Mute test:** A clerk copies an ordinary note into the book. The next note carries a red telephone symbol. The clerk stops writing, picks up the red telephone and dials. Outside, a second stranger answers, and later the clerk slides the back door open from the inside. An unknown device ends up in the server rack.
- **Swap test:** The story depends on a person who must only *write down* a text but *obeys* it. In a phishing, password or deserialization story, the logbook and the phone call have no meaning.
- **Colours:** Everything that belongs to the attacker is red: jacket and cap, symbol, box. The defenders' new objects are green. The room stays neutral.

| Technical part | Object | Change |
| :--- | :--- | :--- |
| Request header | Note with a symbol | Carried, scanned, read |
| Text filter | Guard who compares with a picture | Stops the exact symbol, misses the cut one |
| Log file | Open logbook | One full line, then one unfinished line |
| `JndiLookup` | Red telephone | Handset leaves the cradle |
| LDAP server | Second stranger outside, beside a parked van | Answers the call |
| Remote class | Red box with an unknown device | Unloaded, brought to the door, opened |
| Outbound download | Back door on a rail | Slid open from the inside by the clerk |
| `/bin/sh` | Device in the server rack | Put into the rack, lamps turn red one after another |
| Default-deny egress | Outside line pulled from its socket | Unplugged, cabinet closed |
| Log4j 2.17.1 | Green rule book | Replaces the red one |

---

## 3. Scenes

Every scene has its own room, its own objects and its own camera positions.

| Section | Room | Phases |
| :--- | :--- | :--- |
| Overview (24 s) | Cutaway of reception, office and rear street | Note handed over · copying stops · call answered beside the van · door opened from inside · device goes into the rack |
| Step 1 (17 s) | Entrance hall with conveyor and scanner | Plain symbol stopped · cut symbol passes · clerk receives it |
| Step 2 (15 s) | Office counter with a window to the street | Ordinary note copied · red note obeyed · stranger answers |
| Step 3 (18 s) | Rear yard and server room, seen side by side | Box unloaded · clerk slides the door open · device put into the rack, lamps turn red |
| Step 4 (16 s) | Office with the line cabinet | Line unplugged · rule book replaced · the same note is only copied |
| Memory (15 s) | Evidence laboratory | Tools compared one by one · red handset only in the old case · foreign red box only in the old case |

---

## 4. Clips and Whiteboards

| Section | One sentence in space |
| :--- | :--- |
| Step 1 | Two texts run at the same filter. One bounces, one slips through. |
| Step 2 | A line of text moves through four code stages and turns into a network connection. |
| Step 3 | Three arrows cross the border between inside and outside: question, answer, download. |
| Step 4 | The same line of text arrives and stops at two walls. |
| Memory | Two lookup tables side by side. One row differs. |

The six whiteboards use six different layouts: a map, two rows of one comparison, a call stack, a conversation of two sides, a row of releases, and two columns of memory.
