import type { Section3DDescriptor, Section3DKey } from '@/lib/section-3d-registry';

/**
 * Section descriptors of `log4shell-dfir`. World: a small company with one clerk who copies notes into a logbook.
 * The story fields contain no technical words (`findTechnicalJargonInStory() === []`).
 */
export const sections: Partial<
  Record<Section3DKey, Section3DDescriptor>
> = {
  briefing: {
    scenarioId: 'log4shell-dfir',
    sectionKey: 'briefing',
    sceneKind: 'log4shell-house-in-one-cut',
    stageBadge: 'OVERVIEW · THE NOTE THAT WAS OBEYED',
    mitreId: 'T1190',
    title: 'One Note Opens the Whole House',
    storyCue:
      'A clerk has one duty: copy every note into the logbook. A stranger hands in a note with a red telephone sign, and the clerk obeys it. After the call the clerk opens the back door from the inside, and a second stranger puts an unknown device into the servers.',
    technicalCue:
      'CVE-2021-44228: a header with a jndi lookup reaches Log4j 2.14.1, which connects to 198.51.100.42:1389. java 8u181 downloads a class and starts /bin/sh.',
    storyMappings: [
      { storyTerm: 'Clerk who copies notes', technicalTerm: 'log4j-core 2.14.1 inside the java process, PID 4418', tone: 'sky' },
      { storyTerm: 'Note with the red sign', technicalTerm: 'Header X-Api-Version with a nested jndi expression', tone: 'rose' },
      { storyTerm: 'Red telephone', technicalTerm: 'JndiLookup opening an LDAP connection on port 1389', tone: 'rose' },
      { storyTerm: 'Back door opened from inside', technicalTerm: 'Outbound download of a class file over HTTP, port 8888', tone: 'amber' },
      { storyTerm: 'Device in the servers', technicalTerm: 'Foreign class that starts /bin/sh, PID 5102', tone: 'emerald' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#38BDF8',
    durationSec: 24,
    callouts: [
      { id: 'l4-book', tag: 'LOG4J 2.14.1', title: 'Counter with logbook', subtitle: 'Every header is written to the log', tone: 'sky' },
      { id: 'l4-rack', tag: 'APP-JVM-01', title: 'Servers', subtitle: 'java starts /bin/sh as PID 5102', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Note', stageTag: 'ACT 01 · REQUEST', title: 'A Stranger Hands In a Note', storyExcerpt: 'A stranger lays a note with a red telephone sign on the counter and walks away.', technicalParallel: 'A client on 198.51.100.42 sends a request with a nested jndi lookup in X-Api-Version.', accentHex: '#F59E0B', startSec: 0, endSec: 4.6, view: 'VIEW_B', pull: 0.85 },
      { id: 2, shortLabel: '2. Stop', stageTag: 'ACT 02 · LOOKUP', title: 'The Clerk Stops Copying', storyExcerpt: 'The clerk begins to copy the note, reaches the red sign, and lays the pen down in the middle of the line.', technicalParallel: 'Log4j finds "${" in the message and evaluates it instead of writing it.', accentHex: '#38BDF8', startSec: 4.6, endSec: 8.8, view: 'VIEW_A', pull: 0.92 },
      { id: 3, shortLabel: '3. Call', stageTag: 'ACT 03 · LDAP', title: 'The Clerk Makes the Call', storyExcerpt: 'The clerk lifts the red telephone. Outside the back door a second stranger beside a van answers.', technicalParallel: 'JndiLookup asks the LDAP server on 198.51.100.42:1389, which names a class to load.', accentHex: '#E11D48', startSec: 8.8, endSec: 13.3, view: 'DIRECTOR' },
      { id: 4, shortLabel: '4. Door', stageTag: 'ACT 04 · DOWNLOAD', title: 'The Back Door Opens From Inside', storyExcerpt: 'The clerk walks to the back door and slides it open from the inside.', technicalParallel: 'java connects to 198.51.100.42:8888 and downloads the class file.', accentHex: '#F59E0B', startSec: 13.3, endSec: 18.4, view: 'VIEW_C', pull: 0.7 },
      { id: 5, shortLabel: '5. Device', stageTag: 'ACT 05 · EXECUTION', title: 'A Device Goes Into the Servers', storyExcerpt: 'The second stranger puts an unknown device into the servers, and one lamp after another turns red.', technicalParallel: 'The class runs inside java and starts /bin/sh with the rights of the service.', accentHex: '#E11D48', startSec: 18.4, endSec: 24, view: 'VIEW_C', pull: 0.85 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.35, 2.7, 5.0], target: [0.45, 1.0, -0.6] },
      { id: 'VIEW_A', label: 'Counter', position: [-1.0, 1.85, 1.65], target: [-1.95, 1.05, -0.45] },
      { id: 'VIEW_B', label: 'Window', position: [-3.5, 1.95, 2.0], target: [-2.35, 1.1, -0.6] },
      { id: 'VIEW_C', label: 'Back door', position: [1.0, 2.2, 2.7], target: [1.3, 1.0, -0.9] },
    ],
  },

  'step-1': {
    scenarioId: 'log4shell-dfir',
    sectionKey: 'step-1',
    sceneKind: 'log4shell-guard-compares-sign',
    stageBadge: 'STEP #1 · THE GUARD AND THE SIGN',
    mitreId: 'T1190',
    title: 'The Guard Knows Only One Picture',
    storyCue:
      'A guard at the belt compares every parcel with one forbidden picture. The parcel with the exact red sign is taken away. The next parcel carries the same sign cut into three pieces, so the guard lets it through to the clerk.',
    technicalCue:
      'The plain "${jndi:ldap://" header is refused with 403 by the text filter of EDGE-GW-02. The nested form "${${lower:j}ndi:" does not match and is forwarded to APP-JVM-01, whose service answers with 200.',
    storyMappings: [
      { storyTerm: 'Guard with one picture', technicalTerm: 'Text filter on EDGE-GW-02 that knows only the literal string', tone: 'sky' },
      { storyTerm: 'Parcel with the red sign', technicalTerm: 'Request 1 with the plain jndi expression, answered with 403', tone: 'rose' },
      { storyTerm: 'Parcel with the cut sign', technicalTerm: 'Request 2 with a nested lookup, forwarded to the server', tone: 'amber' },
      { storyTerm: 'Hatch to the office', technicalTerm: 'proxy_pass from EDGE-GW-02 to APP-JVM-01, port 8080', tone: 'emerald' },
    ],
    accentHex: '#F59E0B',
    secondaryHex: '#38BDF8',
    durationSec: 17,
    callouts: [
      { id: 'l4-s1-scan', tag: 'TEXT FILTER', title: 'Scanner', subtitle: 'EDGE-GW-02 compares the header text', tone: 'sky' },
      { id: 'l4-s1-board', tag: 'ONE PATTERN', title: 'Forbidden picture', subtitle: 'Matches only the literal string', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Refused', stageTag: 'STEP 01 · 403', title: 'The Exact Sign Is Stopped', storyExcerpt: 'The first parcel shows the exact red sign. The guard lifts it off the belt and puts it with the refused goods.', technicalParallel: 'Request 1 carries "${jndi:ldap://" in X-Api-Version and is refused with 403.', accentHex: '#E11D48', pull: 0.75, startSec: 0, endSec: 8.2 },
      { id: 2, shortLabel: '2. Passed', stageTag: 'STEP 01 · 200', title: 'The Cut Sign Looks Different', storyExcerpt: 'The second parcel shows the same sign in three pieces. It does not match the picture, and the lamp turns green.', technicalParallel: 'Request 2 nests one lookup around the letter j, so the literal text never appears.', accentHex: '#F59E0B', startSec: 8.2, endSec: 13.2 },
      { id: 3, shortLabel: '3. Inside', stageTag: 'STEP 01 · FORWARD', title: 'The Clerk Receives It', storyExcerpt: 'The parcel rides through the hatch. The clerk in the office picks it up and carries it to the desk.', technicalParallel: 'EDGE-GW-02 forwards the request to the Java service on 10.20.40.22:8080.', accentHex: '#10B981', startSec: 13.2, endSec: 17 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-0.05, 2.6, 4.6], target: [0.08, 1.0, -0.4] },
      { id: 'VIEW_A', label: 'Guard', position: [-1.45, 2.3, 3.75], target: [-1.2, 1.0, -0.4] },
      { id: 'VIEW_B', label: 'Scanner', position: [-0.2, 2.1, 2.9], target: [0.1, 1.05, -0.3] },
      { id: 'VIEW_C', label: 'Office', position: [3.6, 2.0, 2.4], target: [3.3, 1.05, -0.4] },
    ],
  },

  'step-2': {
    scenarioId: 'log4shell-dfir',
    sectionKey: 'step-2',
    sceneKind: 'log4shell-clerk-obeys-note',
    stageBadge: 'STEP #2 · THE CLERK AND THE RED NOTE',
    mitreId: 'T1190',
    title: 'The Clerk Obeys a Note Instead of Copying It',
    storyCue:
      'An ordinary note is copied into the logbook. The next note carries a red telephone sign. The clerk stops in the middle of the line, picks up the red telephone and dials, and a stranger on the street answers.',
    technicalCue:
      'log4j-core 2.14.1 finds "${" in the message, StrSubstitutor passes the text to Interpolator, and JndiLookup opens an LDAP connection to the address inside the header.',
    storyMappings: [
      { storyTerm: 'Clerk with the pen', technicalTerm: 'MessagePatternConverter, which writes each message into the log', tone: 'sky' },
      { storyTerm: 'Note with the red telephone sign', technicalTerm: 'Header X-Api-Version with a nested jndi lookup expression', tone: 'rose' },
      { storyTerm: 'Red telephone on the counter', technicalTerm: 'JndiLookup, registered by default in log4j-core 2.14.1', tone: 'rose' },
      { storyTerm: 'Stranger who answers', technicalTerm: 'LDAP server on 198.51.100.42, port 1389', tone: 'amber' },
      { storyTerm: 'Line left unfinished', technicalTerm: 'The log event waits until the lookup returns', tone: 'emerald' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#38BDF8',
    durationSec: 15,
    callouts: [
      { id: 'l4-s2-book', tag: 'LOG FILE', title: 'Logbook', subtitle: 'MessagePatternConverter writes here', tone: 'sky' },
      { id: 'l4-s2-phone', tag: 'JNDI LOOKUP', title: 'Red telephone', subtitle: 'Opens a connection to the outside', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Copy', stageTag: 'STEP 02 · NORMAL', title: 'An Ordinary Note Is Copied', storyExcerpt: 'The clerk copies an ordinary note line by line and puts it into the green tray.', technicalParallel: 'A message without "${" is appended to the log unchanged.', accentHex: '#10B981', startSec: 0, endSec: 5 },
      { id: 2, shortLabel: '2. Obey', stageTag: 'STEP 02 · LOOKUP', title: 'The Red Note Is Obeyed', storyExcerpt: 'At the red sign the pen stops. The clerk lays it down and lifts the red handset.', technicalParallel: 'StrSubstitutor resolves the nested parts to "jndi" and Interpolator selects JndiLookup.', accentHex: '#E11D48', startSec: 5, endSec: 10 },
      { id: 3, shortLabel: '3. Call', stageTag: 'STEP 02 · LDAP', title: 'A Stranger Outside Answers', storyExcerpt: 'The clerk dials, the lamp of the outside line lights up, and a stranger on the street answers.', technicalParallel: 'JndiManager.lookup() connects from 10.20.40.22 to 198.51.100.42:1389.', accentHex: '#F59E0B', startSec: 10, endSec: 15 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.55, 2.2, 2.9], target: [0.12, 1.2, -0.4] },
      { id: 'VIEW_A', label: 'Logbook', position: [-0.4, 2.0, 1.5], target: [-0.18, 1.2, -0.1] },
      { id: 'VIEW_B', label: 'Red telephone', position: [0.75, 1.85, 1.55], target: [0.22, 1.2, -0.15] },
      { id: 'VIEW_C', label: 'Street window', position: [0.1, 1.75, 1.75], target: [0.6, 1.38, -1.2] },
    ],
  },

  'step-3': {
    scenarioId: 'log4shell-dfir',
    sectionKey: 'step-3',
    sceneKind: 'log4shell-red-box-delivery',
    stageBadge: 'STEP #3 · THE RED BOX',
    mitreId: 'T1059.004',
    title: 'The Clerk Lets the Red Box In',
    storyCue:
      'The call told the clerk what to fetch. A stranger brings a red box from the van, the clerk opens the back door from the inside, unpacks an unknown device and puts it into the rack. The camera in the corner records it.',
    technicalCue:
      'The LDAP answer names a class and an HTTP address. java (PID 4418, Java 8u181) downloads the class from 198.51.100.42:8888, runs it, and starts /bin/sh (PID 5102).',
    storyMappings: [
      { storyTerm: 'Stranger with the red box', technicalTerm: 'HTTP server on 198.51.100.42, port 8888, with the class file', tone: 'rose' },
      { storyTerm: 'Door opened from the inside', technicalTerm: 'Outbound connection that the firewall FW-EGRESS-01 still allows', tone: 'amber' },
      { storyTerm: 'Unknown device in the rack', technicalTerm: 'Foreign class running in java, PID 4418, which starts /bin/sh', tone: 'rose' },
      { storyTerm: 'Camera in the corner', technicalTerm: 'Zeek http.log and the auditd execve record', tone: 'sky' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#38BDF8',
    durationSec: 18,
    callouts: [
      { id: 'l4-s3-door', tag: 'OUTBOUND ALLOWED', title: 'Back door', subtitle: 'java downloads a class over HTTP', tone: 'amber' },
      { id: 'l4-s3-rack', tag: 'CODE EXECUTION', title: 'Server rack', subtitle: 'java starts /bin/sh, PID 5102', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Answer', stageTag: 'STEP 03 · LDAP', title: 'The Call Ends, the Van Is Open', storyExcerpt: 'The clerk hangs up and walks to the back door. The stranger lifts a red box out of the van.', technicalParallel: 'The LDAP answer returns a class name and javaCodeBase http://198.51.100.42:8888/.', accentHex: '#F59E0B', startSec: 0, endSec: 5.4 },
      { id: 2, shortLabel: '2. Open door', stageTag: 'STEP 03 · DOWNLOAD', title: 'The Door Opens From the Inside', storyExcerpt: 'The clerk opens the back door, and the stranger sets the red box on the bench.', technicalParallel: 'java 8u181 fetches the class file with a GET request, User-Agent Java/1.8.0_181.', accentHex: '#38BDF8', startSec: 5.4, endSec: 11 },
      { id: 3, shortLabel: '3. Connect', stageTag: 'STEP 03 · EXECVE', title: 'The Device Goes Into the Rack', storyExcerpt: 'The clerk unpacks an unknown device and puts it into the rack. One lamp after another turns red.', technicalParallel: 'The class runs in PID 4418, and auditd records execve of /bin/sh with ppid=4418.', accentHex: '#E11D48', startSec: 11, endSec: 18 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.8, 2.6, 3.7], target: [0.95, 1.0, -1.3] },
      { id: 'VIEW_A', label: 'Yard', position: [-0.6, 2.3, 2.9], target: [-0.75, 0.95, -1.5] },
      { id: 'VIEW_B', label: 'Back door', position: [0.8, 2.1, 2.0], target: [0.6, 1.0, -1.1] },
      { id: 'VIEW_C', label: 'Server rack', position: [2.4, 2.0, 1.5], target: [2.75, 1.0, -1.2] },
    ],
  },

  'step-4': {
    scenarioId: 'log4shell-dfir',
    sectionKey: 'step-4',
    sceneKind: 'log4shell-line-unplugged',
    stageBadge: 'STEP #4 · LINE UNPLUGGED, NEW RULE',
    mitreId: 'T1190',
    title: 'The Same Note Is Only Copied',
    storyCue:
      'An engineer pulls the plug of the outside line and closes the cabinet. Then a green rule book replaces the red one. The same red note lies on the desk again, but now the clerk only copies it, and the stranger outside leaves.',
    technicalCue:
      'FW-EGRESS-01 denies new outbound connections by default, the memory of PID 4418 is saved, APP-JVM-01 is rebuilt with log4j-core 2.17.1, and the lookup text is written to the log as plain characters.',
    storyMappings: [
      { storyTerm: 'Plug of the outside line', technicalTerm: 'Default-deny rule for outbound traffic on FW-EGRESS-01', tone: 'sky' },
      { storyTerm: 'Green rule book', technicalTerm: 'log4j-core 2.17.1, where message lookups are gone', tone: 'emerald' },
      { storyTerm: 'Note that is only copied', technicalTerm: 'The jndi expression appears as plain text in the log', tone: 'amber' },
      { storyTerm: 'Stranger who leaves', technicalTerm: 'No connection reaches 198.51.100.42 from the new process', tone: 'rose' },
    ],
    accentHex: '#10B981',
    secondaryHex: '#38BDF8',
    durationSec: 16,
    callouts: [
      { id: 'l4-s4-line', tag: 'DENY BY DEFAULT', title: 'Outside line', subtitle: 'FW-EGRESS-01 blocks new connections', tone: 'sky' },
      { id: 'l4-s4-rules', tag: 'LOG4J 2.17.1', title: 'Rule book', subtitle: 'A message is only written, never run', tone: 'emerald' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Unplug', stageTag: 'STEP 04 · FIREWALL', title: 'The Outside Line Is Unplugged', storyExcerpt: 'The engineer pulls the red plug, the lamp goes dark, and the cabinet is closed.', technicalParallel: 'Outbound traffic from the server network is denied unless a rule allows it.', accentHex: '#38BDF8', pull: 0.85, startSec: 0, endSec: 5.2 },
      { id: 2, shortLabel: '2. Replace', stageTag: 'STEP 04 · 2.17.1', title: 'A Green Rule Book Replaces the Red One', storyExcerpt: 'The red rule book goes into a crate. The green one now lies on the stand, and its cover shows only a pen.', technicalParallel: 'After the memory of PID 4418 is saved, the server is rebuilt from a clean image with log4j-core 2.17.1.', accentHex: '#10B981', startSec: 5.2, endSec: 11.2 },
      { id: 3, shortLabel: '3. Copy', stageTag: 'STEP 04 · PROOF', title: 'The Red Note Is Only Copied', storyExcerpt: 'The clerk copies the red note like every other note. Nobody touches the telephone, and the stranger walks away.', technicalParallel: 'java, PID 6230, writes the text to the log and does not even try to connect.', accentHex: '#F59E0B', startSec: 11.2, endSec: 16 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.2, 2.6, 3.9], target: [0.15, 1.05, -0.7] },
      { id: 'VIEW_A', label: 'Line cabinet', position: [-0.7, 1.9, 1.5], target: [-1.35, 1.2, -1.1] },
      { id: 'VIEW_B', label: 'Rule book', position: [0.0, 1.95, 1.7], target: [0.05, 1.05, -0.8] },
      { id: 'VIEW_C', label: 'Logbook', position: [1.4, 1.95, 1.9], target: [1.65, 1.15, -0.5] },
    ],
  },

  'memory-forensics': {
    scenarioId: 'log4shell-dfir',
    sectionKey: 'memory-forensics',
    sceneKind: 'log4shell-two-tool-cases',
    stageBadge: 'MEMORY · TWO TOOL CASES',
    mitreId: 'T1190',
    title: 'One Tool Is Missing in the New Case',
    storyCue:
      'An investigator opens two tool cases on one table. The old case holds three ordinary tools and a red telephone handset, and next to it lies a small red box that belongs to someone else. The new case holds the same three tools, and the place of the handset is empty.',
    technicalCue:
      'Heap dump of PID 4418: strLookupMap of Interpolator contains the key jndi, and the address of the foreign class is still in memory. In PID 6230 the key is missing.',
    storyMappings: [
      { storyTerm: 'Tool case', technicalTerm: 'strLookupMap, the lookup table inside Interpolator', tone: 'sky' },
      { storyTerm: 'Red telephone handset', technicalTerm: 'Entry jndi pointing to an object of class JndiLookup', tone: 'rose' },
      { storyTerm: 'Small red box', technicalTerm: 'String http://198.51.100.42:8888/ left in the heap', tone: 'amber' },
      { storyTerm: 'Empty place', technicalTerm: 'log4j-core 2.17.1 does not register jndi by default', tone: 'emerald' },
    ],
    accentHex: '#38BDF8',
    secondaryHex: '#E11D48',
    durationSec: 15,
    callouts: [
      { id: 'l4-mem-old', tag: 'PID 4418 · 2.14.1', title: 'Old tool case', subtitle: 'The table contains the key jndi', tone: 'rose' },
      { id: 'l4-mem-new', tag: 'PID 6230 · 2.17.1', title: 'New tool case', subtitle: 'The key jndi is not registered', tone: 'emerald' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Handset', stageTag: 'HEAP · TABLE', title: 'The Old Case Holds a Telephone', storyExcerpt: 'The investigator opens the old case, takes out the red handset and lays it on the mat.', technicalParallel: 'strLookupMap in PID 4418 holds the key jndi with a JndiLookup object.', accentHex: '#E11D48', startSec: 0, endSec: 5.2 },
      { id: 2, shortLabel: '2. Red box', stageTag: 'HEAP · STRING', title: 'A Foreign Box Lies Beside It', storyExcerpt: 'A small red box comes out of the same case. The investigator reads its label through a magnifier.', technicalParallel: 'The string http://198.51.100.42:8888/ shows where the foreign class came from.', accentHex: '#F59E0B', startSec: 5.2, endSec: 10.6 },
      { id: 3, shortLabel: '3. Empty', stageTag: 'HEAP · PATCHED', title: 'The Place in the New Case Is Empty', storyExcerpt: 'The new case holds the same three tools. The investigator points at the empty place of the handset.', technicalParallel: 'In PID 6230 the table has no key jndi, because 2.17.1 leaves it out unless it is enabled.', accentHex: '#10B981', startSec: 10.6, endSec: 15 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 2.15, 2.3], target: [0.0, 1.08, -0.25] },
      { id: 'VIEW_A', label: 'Old case', position: [-0.35, 1.95, 1.6], target: [-0.3, 1.16, -0.2] },
      { id: 'VIEW_B', label: 'Red box', position: [0.1, 1.9, 1.45], target: [0.02, 1.16, -0.2] },
      { id: 'VIEW_C', label: 'New case', position: [0.45, 1.95, 1.6], target: [0.4, 1.16, -0.2] },
    ],
  },
};
