import type { Section3DDescriptor, Section3DKey } from '@/lib/section-3d-registry';

/**
 * Section descriptors of `dns-tunneling-exfil`. World: a boat yard that lets no parcel out, only question cards.
 * The story fields contain no technical words (`findTechnicalJargonInStory() === []`).
 */
export const sections: Partial<Record<Section3DKey, Section3DDescriptor>> = {
  briefing: {
    scenarioId: 'dns-tunneling-exfil',
    sectionKey: 'briefing',
    sceneKind: 'dnstun-card-round-trip',
    stageBadge: 'OVERVIEW · THE QUESTION THAT CARRIES A SECRET',
    mitreId: 'T1071.004',
    title: 'A Question Card Carries the Drawing Out',
    storyCue:
      'A boat yard lets no parcel out. Only question cards may leave, and a trusted messenger house carries them. A helper hides a coded piece of the secret drawing on such a card. The messenger brings it to a stranger, and the card comes back with an answer.',
    technicalCue:
      'dnscat2 on WKSTN-FIN-14 writes data into names below cdn-status.example. The company resolver DNS-INT-01 carries each question to the name server 198.51.100.77, and TXT answers bring commands back.',
    storyMappings: [
      { storyTerm: 'Boat yard that lets no parcel out', technicalTerm: 'Workstation network whose firewall blocks direct web access', tone: 'sky' },
      { storyTerm: 'Question card with a red address', technicalTerm: 'DNS question for a name below cdn-status.example', tone: 'rose' },
      { storyTerm: 'Coded piece on the card', technicalTerm: 'Encrypted data as hexadecimal labels in the name', tone: 'rose' },
      { storyTerm: 'Messenger house', technicalTerm: 'Company resolver DNS-INT-01, 10.10.2.53', tone: 'amber' },
      { storyTerm: 'Answer on the way back', technicalTerm: 'TXT record with an encrypted command', tone: 'emerald' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#38BDF8',
    durationSec: 26,
    callouts: [
      { id: 'dt-house', tag: 'DNS-INT-01', title: 'Messenger house', subtitle: 'The resolver carries every question out', tone: 'sky' },
      { id: 'dt-frame', tag: '198.51.100.77', title: 'Frame of the stranger', subtitle: 'The name server puts the pieces together', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Hide', stageTag: 'ACT 01 · ENCODE', title: 'A Coded Piece Goes on a Card', storyExcerpt: 'The helper lays a coded piece on the front part of a question card. The red end is the address of the stranger.', technicalParallel: 'The client writes encrypted bytes as hexadecimal labels in front of cdn-status.example.', accentHex: '#F59E0B', startSec: 0, endSec: 4.4, view: 'VIEW_A' },
      { id: 2, shortLabel: '2. Hand over', stageTag: 'ACT 02 · ASK', title: 'The Window Accepts Every Card', storyExcerpt: 'The helper lays the card on the window of the messenger house. Nobody there reads the front part.', technicalParallel: 'The question goes to DNS-INT-01, which every computer of the company may ask.', accentHex: '#38BDF8', startSec: 4.4, endSec: 9.4, view: 'VIEW_B' },
      { id: 3, shortLabel: '3. Deliver', stageTag: 'ACT 03 · FORWARD', title: 'The Messenger Carries It Out', storyExcerpt: 'The messenger takes the card through the door and lays it on the table of the stranger.', technicalParallel: 'DNS-INT-01 asks the name server that is responsible for the domain.', accentHex: '#38BDF8', startSec: 9.4, endSec: 14.6, view: 'DIRECTOR', pull: 0.85 },
      { id: 4, shortLabel: '4. Answer', stageTag: 'ACT 04 · TXT', title: 'The Stranger Takes the Piece and Answers', storyExcerpt: 'The stranger puts the piece into a frame, where the boat appears, and lays a red answer on the card.', technicalParallel: 'The server decodes the labels and answers with a TXT record that contains a command.', accentHex: '#E11D48', startSec: 14.6, endSec: 19.2, view: 'VIEW_C' },
      { id: 5, shortLabel: '5. Return', stageTag: 'ACT 05 · COMMAND', title: 'The Answer Comes Back the Same Way', storyExcerpt: 'The messenger carries the card with the answer back to the window. The helper never met the stranger.', technicalParallel: 'The answer returns through DNS-INT-01. No packet runs directly between client and attacker.', accentHex: '#E11D48', startSec: 19.2, endSec: 26, view: 'DIRECTOR', pull: 0.85 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.9, 2.5, 4.0], target: [0.95, 1.0, -0.6] },
      { id: 'VIEW_A', label: 'Boat yard', position: [-2.1, 2.0, 1.5], target: [-2.2, 1.0, -0.6] },
      { id: 'VIEW_B', label: 'Window', position: [-1.9, 2.1, 1.9], target: [-0.95, 1.0, -0.6] },
      { id: 'VIEW_C', label: 'Stranger', position: [1.9, 2.3, 2.3], target: [2.65, 1.0, -0.6] },
    ],
  },

  'step-1': {
    scenarioId: 'dns-tunneling-exfil',
    sectionKey: 'step-1',
    sceneKind: 'dnstun-coding-press',
    stageBadge: 'STEP #1 · THE CODING PRESS',
    mitreId: 'T1132.001',
    title: 'A Sheet Becomes Three Coded Pieces',
    storyCue:
      'In a workshop the helper lays a drawing into a press. Under the plate it turns into dark and light bars and is cut into three pieces. Each piece fits the free field of a question card, right beside the red address.',
    technicalCue:
      'dnscat2 encrypts a message, writes each byte as two hexadecimal characters and sets a dot after 60 characters. A DNS label may have 63 octets and a whole name 255 (RFC 1035).',
    storyMappings: [
      { storyTerm: 'Drawing', technicalTerm: 'Bytes of a message, for example 86 bytes of a file', tone: 'sky' },
      { storyTerm: 'Press', technicalTerm: 'Encryption and hexadecimal encoding in dnscat2', tone: 'rose' },
      { storyTerm: 'Three pieces', technicalTerm: 'Labels with at most 60 characters, limit 63', tone: 'amber' },
      { storyTerm: 'Red address on the card', technicalTerm: 'The domain cdn-status.example at the end of the name', tone: 'emerald' },
    ],
    accentHex: '#7C3AED',
    secondaryHex: '#F59E0B',
    durationSec: 17,
    callouts: [
      { id: 'dt-s1-press', tag: 'ENCODE', title: 'Coding press', subtitle: 'Encrypts, then writes bytes as hex', tone: 'rose' },
      { id: 'dt-s1-card', tag: 'NAME', title: 'Question card', subtitle: 'Labels first, domain at the end', tone: 'sky' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Sheet', stageTag: 'STEP 01 · PLAIN', title: 'The Drawing Goes Into the Press', storyExcerpt: 'The helper lays the drawing of the boat into the open press.', technicalParallel: 'A message waits in the memory of dnscat2.exe as plain bytes.', accentHex: '#38BDF8', startSec: 0, endSec: 3.4, view: 'VIEW_A' },
      { id: 2, shortLabel: '2. Press', stageTag: 'STEP 01 · HEX', title: 'Bars Instead of a Boat', storyExcerpt: 'The plate comes down and rises again. The boat is gone, and three pieces with bars lie there.', technicalParallel: 'The bytes are encrypted and written with the characters 0 to 9 and a to f.', accentHex: '#7C3AED', startSec: 3.4, endSec: 7.4, view: 'VIEW_A' },
      { id: 3, shortLabel: '3. Card', stageTag: 'STEP 01 · LABELS', title: 'The Pieces Fill the Card', storyExcerpt: 'One piece after another goes on the card, until its free field is full.', technicalParallel: 'Labels of up to 60 characters stand in front of cdn-status.example.', accentHex: '#F59E0B', startSec: 7.4, endSec: 17, view: 'VIEW_B' },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.1, 2.0, 1.45], target: [0.05, 1.08, -0.6] },
      { id: 'VIEW_A', label: 'Press', position: [0.75, 1.75, 0.85], target: [0.25, 1.05, -0.6] },
      { id: 'VIEW_B', label: 'Card', position: [-0.15, 2.05, 1.0], target: [0.0, 1.1, -0.55] },
      { id: 'VIEW_C', label: 'Workshop', position: [-1.5, 1.8, 1.4], target: [0, 1.05, -0.6] },
    ],
  },

  'step-2': {
    scenarioId: 'dns-tunneling-exfil',
    sectionKey: 'step-2',
    sceneKind: 'dnstun-register-bypassed',
    stageBadge: 'STEP #2 · THE REGISTER AT THE DESK',
    mitreId: 'T1071.004',
    title: 'The Register Counts Only Cards Shown at the Desk',
    storyCue:
      'A guard keeps a register of questions. A colleague shows a card at the desk, and one flag goes up. The helper walks past the desk and lays a coded card straight into the blue tray. The tray holds two cards, but the register still shows one.',
    technicalCue:
      'Sysmon event 22 records names that programs resolve through the Windows DNS functions. dnscat2 builds its own DNS packet and sends it to 10.10.2.53, so event 22 stays silent. Event 3 names the process and the port.',
    storyMappings: [
      { storyTerm: 'Register at the desk', technicalTerm: 'Sysmon event 22, fed by the Windows DNS functions', tone: 'sky' },
      { storyTerm: 'Colleague with an ordinary card', technicalTerm: 'OUTLOOK.EXE, which asks through Windows', tone: 'emerald' },
      { storyTerm: 'Helper who walks past', technicalTerm: 'dnscat2.exe, which sends its own packet to port 53', tone: 'rose' },
      { storyTerm: 'Blue tray', technicalTerm: 'Company resolver DNS-INT-01, which gets both questions', tone: 'amber' },
    ],
    accentHex: '#0F766E',
    secondaryHex: '#E11D48',
    durationSec: 16.5,
    callouts: [
      { id: 'dt-s2-reg', tag: 'EVENT 22', title: 'Register', subtitle: 'Counts only what passes the desk', tone: 'sky' },
      { id: 'dt-s2-tray', tag: 'PORT 53', title: 'Blue tray', subtitle: 'Gets both questions', tone: 'amber' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Counted', stageTag: 'STEP 02 · EVENT 22', title: 'One Card, One Flag', storyExcerpt: 'The colleague lays an ordinary card on the desk. The guard pushes the red knob, and a yellow flag goes up.', technicalParallel: 'OUTLOOK.EXE asks through Windows, and Sysmon writes event 22 with name and process.', accentHex: '#0F766E', startSec: 0, endSec: 4.7, view: 'VIEW_A' },
      { id: 2, shortLabel: '2. Tray', stageTag: 'STEP 02 · RESOLVER', title: 'The Card Goes Into the Tray', storyExcerpt: 'The colleague carries the card to the blue tray of the messenger house.', technicalParallel: 'Windows sends the question to DNS-INT-01, port 53.', accentHex: '#38BDF8', startSec: 4.7, endSec: 9.2, view: 'VIEW_B' },
      { id: 3, shortLabel: '3. Past', stageTag: 'STEP 02 · OWN PACKET', title: 'The Second Card Is Not Counted', storyExcerpt: 'The helper walks past the desk and lays a coded card into the same tray. No flag moves.', technicalParallel: 'dnscat2.exe sends its own UDP packet to DNS-INT-01. Event 22 has no entry for this name.', accentHex: '#E11D48', startSec: 9.2, endSec: 16.5, view: 'DIRECTOR' },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-0.55, 2.2, 2.5], target: [-0.6, 1.0, -1.0] },
      { id: 'VIEW_A', label: 'Desk', position: [0.1, 1.95, 0.75], target: [-1.2, 1.1, -1.3] },
      { id: 'VIEW_B', label: 'Tray', position: [-0.6, 2.1, 1.7], target: [-0.45, 1.0, -1.0] },
      { id: 'VIEW_C', label: 'Entrance', position: [-2.9, 2.0, 1.5], target: [-0.7, 1.0, -1.0] },
    ],
  },

  'step-3': {
    scenarioId: 'dns-tunneling-exfil',
    sectionKey: 'step-3',
    sceneKind: 'dnstun-belt-and-frame',
    stageBadge: 'STEP #3 · CARD AFTER CARD',
    mitreId: 'T1041',
    title: 'One Order Goes Back, Piece After Piece Arrives',
    storyCue:
      'The belt of the messenger house brings a first card with a short greeting. The stranger lays an order on it, and the belt takes it back. From then on every card brings a piece of the drawing, until the boat is complete in the frame.',
    technicalCue:
      'A TXT answer carries the command DOWNLOAD for a file of 42,992 bytes. The client sends it in 500 questions with 86 bytes each. Zeek dns.log shows 500 different names of 228 characters below one domain.',
    storyMappings: [
      { storyTerm: 'Belt of the messenger house', technicalTerm: 'DNS-INT-01, which asks 198.51.100.77 for every new name', tone: 'sky' },
      { storyTerm: 'Greeting', technicalTerm: 'Idle question of the client, about one per second', tone: 'amber' },
      { storyTerm: 'Red order on the card', technicalTerm: 'TXT answer with the command DOWNLOAD', tone: 'rose' },
      { storyTerm: 'Pieces in the frame', technicalTerm: '500 questions, 86 bytes of the answer in each', tone: 'rose' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#1F6FD1',
    durationSec: 19,
    callouts: [
      { id: 'dt-s3-gate', tag: 'RESOLVER', title: 'Blue gate', subtitle: 'Every new name passes DNS-INT-01', tone: 'sky' },
      { id: 'dt-s3-frame', tag: '500 QUESTIONS', title: 'Frame', subtitle: 'The server puts the file together', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Greeting', stageTag: 'STEP 03 · IDLE', title: 'A Card Without a Secret', storyExcerpt: 'The first card brings only a short greeting. The stranger takes it off, and the card is free for an answer.', technicalParallel: 'The client asks about once per second for a short new name and waits for work.', accentHex: '#F59E0B', startSec: 0, endSec: 6.3 },
      { id: 2, shortLabel: '2. Order', stageTag: 'STEP 03 · TXT', title: 'The Order Rides Back', storyExcerpt: 'The stranger lays a red order on the card: bring the drawing. The belt carries it away.', technicalParallel: 'A TXT record with 104 characters brings the command DOWNLOAD to the client.', accentHex: '#E11D48', startSec: 6.3, endSec: 10.9 },
      { id: 3, shortLabel: '3. Pieces', stageTag: 'STEP 03 · 500 NAMES', title: 'The Boat Appears in the Frame', storyExcerpt: 'Every new card brings a coded piece. In the frame the pieces show the boat again.', technicalParallel: '500 questions carry 43,000 bytes. The server decrypts them and writes the file.', accentHex: '#7C3AED', startSec: 10.9, endSec: 19 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.05, 2.1, 1.9], target: [0.05, 1.05, -0.35] },
      { id: 'VIEW_A', label: 'Gate', position: [-1.3, 1.9, 1.8], target: [-0.3, 1.0, -0.3] },
      { id: 'VIEW_B', label: 'Belt', position: [0.1, 2.15, 1.25], target: [0.1, 0.98, -0.3] },
      { id: 'VIEW_C', label: 'Frame', position: [1.35, 1.9, 1.4], target: [0.25, 1.0, -0.35] },
    ],
  },

  'step-4': {
    scenarioId: 'dns-tunneling-exfil',
    sectionKey: 'step-4',
    sceneKind: 'dnstun-address-refused',
    stageBadge: 'STEP #4 · THE LIST AT THE COUNTER',
    mitreId: 'T1071.004',
    title: 'The Counter Refuses the Red Address',
    storyCue:
      'A guard puts the red sign of the stranger on the list at the counter of the messenger house. The next card with this sign gets a black cross as answer and goes into a locked box. Nothing for the stranger reaches the blue tray.',
    technicalCue:
      'DNS-INT-01 answers every name below cdn-status.example with NXDOMAIN from a response policy zone and does not ask outside first. FW-EDGE-01 lets only DNS-INT-01 use port 53 to the internet.',
    storyMappings: [
      { storyTerm: 'Red sign on the list', technicalTerm: 'Rule *.cdn-status.example in the response policy zone', tone: 'rose' },
      { storyTerm: 'Messenger at the counter', technicalTerm: 'Resolver DNS-INT-01, which checks the rule first', tone: 'sky' },
      { storyTerm: 'Black cross', technicalTerm: 'Answer NXDOMAIN: this name does not exist', tone: 'amber' },
      { storyTerm: 'Locked box', technicalTerm: 'rpz log entry with client address and full name', tone: 'emerald' },
    ],
    accentHex: '#10B981',
    secondaryHex: '#E11D48',
    durationSec: 17,
    callouts: [
      { id: 'dt-s4-list', tag: 'POLICY ZONE', title: 'List of refused addresses', subtitle: '*.cdn-status.example is on it', tone: 'rose' },
      { id: 'dt-s4-box', tag: 'RPZ LOG', title: 'Locked box', subtitle: 'The question stays in the company', tone: 'emerald' },
    ],
    phases: [
      { id: 1, shortLabel: '1. List', stageTag: 'STEP 04 · RULE', title: 'The Red Sign Goes on the List', storyExcerpt: 'The guard puts the red sign on the board at the counter.', technicalParallel: 'Two entries go into the zone: the domain itself and every name below it.', accentHex: '#E11D48', startSec: 0, endSec: 4.4, view: 'VIEW_A' },
      { id: 2, shortLabel: '2. Card', stageTag: 'STEP 04 · CHECK', title: 'A Coded Card Is Compared', storyExcerpt: 'The helper lays the next coded card on the counter. The messenger compares its red end with the list.', technicalParallel: 'dnscat2.exe asks for a new name. The resolver compares it with the zone.', accentHex: '#F59E0B', startSec: 4.4, endSec: 9.2, view: 'VIEW_B' },
      { id: 3, shortLabel: '3. Refused', stageTag: 'STEP 04 · NXDOMAIN', title: 'A Black Cross and a Locked Box', storyExcerpt: 'The helper gets a black cross. The card goes into the locked box, and the blue tray stays empty.', technicalParallel: 'The answer is NXDOMAIN. The question does not leave, and the log names the workstation.', accentHex: '#10B981', startSec: 9.2, endSec: 17, view: 'DIRECTOR' },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.55, 2.3, 2.7], target: [0.6, 1.0, -0.35] },
      { id: 'VIEW_A', label: 'List', position: [-0.35, 1.9, 0.75], target: [0.4, 1.15, -0.95] },
      { id: 'VIEW_B', label: 'Counter', position: [-0.1, 2.15, 1.75], target: [0.0, 1.05, -0.3] },
      { id: 'VIEW_C', label: 'Locked box', position: [2.6, 2.0, 1.9], target: [1.3, 0.95, -0.3] },
    ],
  },

  'memory-forensics': {
    scenarioId: 'dns-tunneling-exfil',
    sectionKey: 'memory-forensics',
    sceneKind: 'dnstun-key-on-card',
    stageBadge: 'MEMORY · THE BOX AND THE CARD',
    mitreId: 'T1041',
    title: 'The Box Holds the Drawing and the Key',
    storyCue:
      'On the table lies the box of the helper beside a card that was caught on its way. The card shows only bars. In the box lie the whole drawing and a violet glass. The glass on the card makes the same boat appear.',
    technicalCue:
      'In the network record the content of the names is encrypted. The memory of dnscat2.exe, PID 6120, holds the plain file in outgoing_buffer and the session keys in encryptor_t. With these keys the recorded names can be decrypted.',
    storyMappings: [
      { storyTerm: 'Box of the helper', technicalTerm: 'Memory of dnscat2.exe, PID 6120, saved before the stop', tone: 'sky' },
      { storyTerm: 'Drawing in the box', technicalTerm: 'Plain bytes of the file in outgoing_buffer', tone: 'emerald' },
      { storyTerm: 'Violet glass', technicalTerm: 'Session keys in encryptor_t', tone: 'amber' },
      { storyTerm: 'Caught card', technicalTerm: 'Recorded DNS name with hexadecimal labels', tone: 'rose' },
    ],
    accentHex: '#7C3AED',
    secondaryHex: '#10B981',
    durationSec: 15,
    callouts: [
      { id: 'dt-m-box', tag: 'PID 6120', title: 'Box', subtitle: 'Plain file and keys in memory', tone: 'emerald' },
      { id: 'dt-m-card', tag: 'DNS RECORD', title: 'Caught card', subtitle: 'Encrypted, unreadable alone', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Open', stageTag: 'MEMORY · DUMP', title: 'The Box Is Opened', storyExcerpt: 'The examiner lifts the lid. The whole drawing lies in the box under a violet glass.', technicalParallel: 'The memory of PID 6120 contains the file in plain form, although it was sent encrypted.', accentHex: '#10B981', startSec: 0, endSec: 5 },
      { id: 2, shortLabel: '2. Key', stageTag: 'MEMORY · KEYS', title: 'The Violet Glass Is Taken Out', storyExcerpt: 'The examiner takes the violet glass out of the box and carries it to the card.', technicalParallel: 'my_write_key is copied from the structure encryptor_t.', accentHex: '#7C3AED', startSec: 5, endSec: 9.9 },
      { id: 3, shortLabel: '3. Same', stageTag: 'MEMORY · PROOF', title: 'The Card Shows the Same Boat', storyExcerpt: 'Under the glass the bars turn into the boat. Box and card belong together.', technicalParallel: 'The key decrypts the recorded name. The result is the same text as in memory.', accentHex: '#F59E0B', startSec: 9.9, endSec: 15 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0, 2.0, 1.85], target: [0, 1.1, -0.3] },
      { id: 'VIEW_A', label: 'Box', position: [-1.0, 1.85, 1.3], target: [-0.35, 1.08, -0.3] },
      { id: 'VIEW_B', label: 'Both', position: [0, 2.1, 1.55], target: [0, 1.08, -0.3] },
      { id: 'VIEW_C', label: 'Card', position: [1.0, 1.85, 1.3], target: [0.3, 1.08, -0.3] },
    ],
  },
};
