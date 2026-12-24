import type { Section3DDescriptor, Section3DKey } from '@/lib/section-3d-registry';

/**
 * Section descriptors of `ad-kerberoasting`. World: a house with a service desk that hands out locked boxes.
 * The padlock of a box fits the same key as the room it belongs to. The story fields contain no technical words.
 */
export const sections: Partial<
  Record<Section3DKey, Section3DDescriptor>
> = {
  briefing: {
    scenarioId: 'ad-kerberoasting',
    sectionKey: 'briefing',
    sceneKind: 'kerberoasting-whole-way',
    stageBadge: 'OVERVIEW · ONE KEY FOR BOX AND DOOR',
    mitreId: 'T1558.003',
    title: 'The Box That Tells Which Key Fits',
    storyCue:
      'A visitor with an ordinary membership card gets a locked box at the service desk. In a private workshop the visitor tries one key after another in the padlock, and nobody hears it. When a key fits, it also opens the room with the same sign.',
    technicalCue:
      'T1558.003: j.miller requests a service ticket for svc_sql_prod from CORP-DC01. Its protected part is encrypted with the RC4 key of this account. The password is guessed offline and then opens FIN-SQL01.',
    storyMappings: [
      { storyTerm: 'Membership card', technicalTerm: 'Valid sign-in of the ordinary domain user j.miller', tone: 'sky' },
      { storyTerm: 'Service desk', technicalTerm: 'Ticket service on the domain controller CORP-DC01', tone: 'sky' },
      { storyTerm: 'Box with the orange sign', technicalTerm: 'Service ticket for svc_sql_prod, type 0x17 (RC4)', tone: 'amber' },
      { storyTerm: 'Trying the keys', technicalTerm: 'Offline password guessing with hashcat, mode 13100', tone: 'rose' },
      { storyTerm: 'Same key opens the room', technicalTerm: 'Logon on FIN-SQL01 with the found password', tone: 'rose' },
    ],
    accentHex: '#F08A17',
    secondaryHex: '#38BDF8',
    durationSec: 28,
    callouts: [
      { id: 'kb-desk', tag: 'CORP-DC01', title: 'Service desk', subtitle: 'Gives a ticket to every valid user', tone: 'sky' },
      { id: 'kb-door', tag: 'FIN-SQL01', title: 'Real room', subtitle: 'The same password opens the server', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Card', stageTag: 'ACT 01 · REQUEST', title: 'An Ordinary Card Is Enough', storyExcerpt: 'The visitor lays a membership card on the reader. A green lamp shines, and the clerk asks no question.', technicalParallel: 'j.miller asks CORP-DC01 for a service ticket. Only the sign-in of the user is checked.', accentHex: '#38BDF8', startSec: 0, endSec: 4.4, view: 'VIEW_A', pull: 0.85 },
      { id: 2, shortLabel: '2. Box', stageTag: 'ACT 02 · TICKET', title: 'The Desk Gives Out a Locked Box', storyExcerpt: 'The clerk hangs the orange padlock on the box. The visitor takes back the card and carries the box away.', technicalParallel: 'The ticket contains a part that is encrypted with the key of svc_sql_prod.', accentHex: '#F08A17', startSec: 4.4, endSec: 11, view: 'VIEW_A', pull: 0.6 },
      { id: 3, shortLabel: '3. Try', stageTag: 'ACT 03 · GUESS', title: 'A Wrong Key Costs Nothing', storyExcerpt: 'In a private workshop the first key goes into the padlock and does not turn. Nobody notices.', technicalParallel: 'Each guess is tested against the saved ticket. No server sees a failed logon.', accentHex: '#94A3B8', startSec: 11, endSec: 16.3, view: 'VIEW_B', pull: 0.9 },
      { id: 4, shortLabel: '4. Fit', stageTag: 'ACT 04 · FOUND', title: 'One Key Turns', storyExcerpt: 'The next key turns, and the orange padlock springs open.', technicalParallel: 'The guess Winter2024!SQL produces the right key, so the password is known.', accentHex: '#F08A17', startSec: 16.3, endSec: 20.2, view: 'VIEW_B', pull: 0.95 },
      { id: 5, shortLabel: '5. Room', stageTag: 'ACT 05 · LOGON', title: 'The Same Key Opens the Real Room', storyExcerpt: 'The visitor walks to the door with the orange sign, turns the key and slides the door open.', technicalParallel: 'The attacker signs in to FIN-SQL01 as svc_sql_prod, a local administrator there.', accentHex: '#E11D48', startSec: 20.2, endSec: 28, view: 'VIEW_C', pull: 0.85 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.1, 2.7, 5.4], target: [0.05, 1.05, -0.5] },
      { id: 'VIEW_A', label: 'Service desk', position: [-2.1, 2.0, 2.4], target: [-2.62, 1.15, -0.3] },
      { id: 'VIEW_B', label: 'Workshop', position: [0.15, 1.95, 1.45], target: [0.05, 1.2, -0.8] },
      { id: 'VIEW_C', label: 'Real room', position: [1.95, 2.0, 2.5], target: [2.72, 1.3, -0.5] },
    ],
  },

  'step-1': {
    scenarioId: 'ad-kerberoasting',
    sectionKey: 'step-1',
    sceneKind: 'kerberoasting-card-drawer',
    stageBadge: 'STEP #1 · THE PUBLIC CARD DRAWER',
    mitreId: 'T1558.003',
    title: 'Two Cards Carry a Service Sign',
    storyCue:
      'In the records room everybody may read the drawer with the member cards. The visitor carries it to the table, leaves the cards of ordinary persons where they are, and lays out the two cards that also show the sign of a service room.',
    technicalCue:
      'Rubeus.exe asks CORP-DC01 over LDAP for user accounts with a servicePrincipalName. The answer contains svc_sql_prod and svc_backup_adm.',
    storyMappings: [
      { storyTerm: 'Drawer with member cards', technicalTerm: 'Active Directory with all user accounts', tone: 'sky' },
      { storyTerm: 'Card with a service sign', technicalTerm: 'User account with a servicePrincipalName (SPN)', tone: 'amber' },
      { storyTerm: 'Other member who reads', technicalTerm: 'Every signed-in domain user may ask the same question', tone: 'emerald' },
      { storyTerm: 'Two cards on the table', technicalTerm: 'svc_sql_prod and the decoy svc_backup_adm', tone: 'rose' },
    ],
    accentHex: '#F08A17',
    secondaryHex: '#2F9E6B',
    durationSec: 15,
    callouts: [
      { id: 'kb-s1-cabinet', tag: 'ACTIVE DIRECTORY', title: 'Card cabinet', subtitle: 'Readable for every domain user', tone: 'sky' },
      { id: 'kb-s1-card', tag: 'SVC_SQL_PROD', title: 'Card with a sign', subtitle: 'Account with a service name (SPN)', tone: 'amber' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Drawer', stageTag: 'STEP 01 · LDAP', title: 'Everybody May Read the Drawer', storyExcerpt: 'The visitor takes a drawer from the open cabinet and carries it to the table. Another member reads there too.', technicalParallel: 'Rubeus.exe, PID 4188, connects to port 389 of CORP-DC01 as j.miller.', accentHex: '#38BDF8', startSec: 0, endSec: 6, view: 'DIRECTOR', pull: 0.8 },
      { id: 2, shortLabel: '2. First card', stageTag: 'STEP 01 · SPN', title: 'A Card With an Orange Sign', storyExcerpt: 'Most cards show only a person. The visitor lifts out one that also shows an orange sign.', technicalParallel: 'svc_sql_prod carries the name MSSQLSvc/FIN-SQL01.corp.local:1433.', accentHex: '#F08A17', startSec: 6, endSec: 10, view: 'VIEW_B', pull: 0.68 },
      { id: 3, shortLabel: '3. Second card', stageTag: 'STEP 01 · RESULT', title: 'A Second Card Has a Sign Too', storyExcerpt: 'A card with a green sign follows. Now the two service cards lie side by side.', technicalParallel: 'The filter also finds svc_backup_adm. Nothing in the answer says that it is a decoy.', accentHex: '#2F9E6B', startSec: 10, endSec: 15, view: 'VIEW_B', pull: 0.68 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-0.5, 2.2, 2.9], target: [-0.55, 1.0, -0.7] },
      { id: 'VIEW_A', label: 'Card cabinet', position: [-1.7, 2.0, 2.2], target: [-0.85, 1.05, -0.8] },
      { id: 'VIEW_B', label: 'Table', position: [-0.05, 2.05, 1.9], target: [-0.1, 1.1, -0.6] },
      { id: 'VIEW_C', label: 'Other member', position: [1.6, 1.9, 1.5], target: [0.35, 1.0, -0.6] },
    ],
  },

  'step-2': {
    scenarioId: 'ad-kerberoasting',
    sectionKey: 'step-2',
    sceneKind: 'kerberoasting-service-desk',
    stageBadge: 'STEP #2 · THE SERVICE DESK',
    mitreId: 'T1558.003',
    title: 'The Desk Checks Only the Card',
    storyCue:
      'The visitor lays an ordinary card on the reader, and the lamp turns green. The clerk puts a sealed packet into a box, closes it, hangs the padlock with the orange colour on it and hands it over. Nobody asks what the visitor wants in that room.',
    technicalCue:
      'CORP-DC01 issues a service ticket for svc_sql_prod to j.miller. Event 4769 records TicketEncryptionType 0x17, which means RC4.',
    storyMappings: [
      { storyTerm: 'Card on the reader', technicalTerm: 'Sign-in ticket of j.miller, checked by CORP-DC01', tone: 'sky' },
      { storyTerm: 'Orange padlock', technicalTerm: 'RC4 key made from the password of svc_sql_prod', tone: 'amber' },
      { storyTerm: 'Box carried away', technicalTerm: 'Service ticket on WKS-OPS-12, later saved in roast.txt', tone: 'rose' },
      { storyTerm: 'Question that nobody asks', technicalTerm: 'Kerberos leaves the check of rights to the service', tone: 'emerald' },
    ],
    accentHex: '#F08A17',
    secondaryHex: '#38BDF8',
    durationSec: 15,
    callouts: [
      { id: 'kb-s2-reader', tag: 'USER IS VALID', title: 'Card reader', subtitle: 'CORP-DC01 checks the user, not the right', tone: 'sky' },
      { id: 'kb-s2-box', tag: 'EVENT 4769 · 0x17', title: 'Locked box', subtitle: 'Ticket with the key of svc_sql_prod', tone: 'amber' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Card', stageTag: 'STEP 02 · REQUEST', title: 'The Card Is Valid', storyExcerpt: 'The visitor lays the membership card on the reader. The lamp turns green, and the clerk puts a sealed packet into the open box.', technicalParallel: 'j.miller asks for a ticket for MSSQLSvc/FIN-SQL01.corp.local:1433.', accentHex: '#38BDF8', startSec: 0, endSec: 4.4, view: 'DIRECTOR', pull: 0.85 },
      { id: 2, shortLabel: '2. Lock', stageTag: 'STEP 02 · RC4', title: 'The Orange Padlock Closes the Box', storyExcerpt: 'The clerk closes the lid over the packet and hangs the padlock of the orange room on it.', technicalParallel: 'The protected part of the ticket is encrypted with the key of svc_sql_prod, type 0x17.', accentHex: '#F08A17', startSec: 4.4, endSec: 8.8, view: 'VIEW_B', pull: 0.95 },
      { id: 3, shortLabel: '3. Leave', stageTag: 'STEP 02 · 4769', title: 'The Box Leaves the House', storyExcerpt: 'The visitor takes back the card and the locked box and walks away, not towards the orange room but to the exit.', technicalParallel: 'Event 4769 is written. Whether the ticket ever reaches FIN-SQL01 is not known to CORP-DC01.', accentHex: '#E11D48', startSec: 8.8, endSec: 15, view: 'VIEW_A', pull: 0.8 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-0.1, 2.1, 2.6], target: [-0.1, 1.15, -0.4] },
      { id: 'VIEW_A', label: 'Visitor', position: [-1.35, 2.0, 3.0], target: [-0.95, 1.08, -0.3] },
      { id: 'VIEW_B', label: 'Box', position: [-0.12, 2.05, 1.5], target: [0.05, 1.2, -0.35] },
      { id: 'VIEW_C', label: 'Clerk', position: [1.0, 2.3, 2.4], target: [-0.15, 1.05, -0.45] },
    ],
  },

  'step-3': {
    scenarioId: 'ad-kerberoasting',
    sectionKey: 'step-3',
    sceneKind: 'kerberoasting-key-trial',
    stageBadge: 'STEP #3 · KEY AFTER KEY',
    mitreId: 'T1110.002',
    title: 'Nobody Counts the Wrong Keys',
    storyCue:
      'In a private workshop the box stands on the bench. The visitor puts one key after another into the padlock. Two do not turn. The clock runs on, no guard and no alarm is near. The third key turns, the box is open, and the visitor takes out the packet.',
    technicalCue:
      'hashcat -m 13100 tests guesses against the saved ticket on the attacker’s computer. No event 4625 and no locked account. The guess Winter2024!SQL fits.',
    storyMappings: [
      { storyTerm: 'Private workshop', technicalTerm: 'Computer of the attacker with a graphics card', tone: 'rose' },
      { storyTerm: 'Key that is tried', technicalTerm: 'One password guess, turned into an RC4 key', tone: 'sky' },
      { storyTerm: 'Padlock springs open', technicalTerm: 'The decrypted part has a valid checksum', tone: 'amber' },
      { storyTerm: 'Clock on the wall', technicalTerm: 'Only computing time limits the attacker', tone: 'emerald' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#F08A17',
    durationSec: 19.8,
    callouts: [
      { id: 'kb-s3-lock', tag: 'HASHCAT 13100', title: 'Orange padlock', subtitle: 'Every guess is tested offline', tone: 'amber' },
      { id: 'kb-s3-pile', tag: 'NO EVENT 4625', title: 'Keys that did not fit', subtitle: 'No failed logon, no locked account', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Wrong', stageTag: 'STEP 03 · GUESS 1', title: 'The First Key Does Not Turn', storyExcerpt: 'The first key goes into the padlock and stops. The visitor lays it on the red mat with the other tried keys.', technicalParallel: 'The key of this guess gives a wrong checksum. hashcat takes the next word.', accentHex: '#94A3B8', startSec: 0, endSec: 4.3, view: 'DIRECTOR', pull: 0.85 },
      { id: 2, shortLabel: '2. Again', stageTag: 'STEP 03 · GUESS 2', title: 'The Next Key, in Peace', storyExcerpt: 'The second key does not turn either. The hands of the clock run on, and nobody comes.', technicalParallel: 'CORP-DC01 takes no part, so there is no failed logon and no locked account.', accentHex: '#38BDF8', startSec: 4.3, endSec: 7.3, view: 'VIEW_C', pull: 0.9 },
      { id: 3, shortLabel: '3. Fits', stageTag: 'STEP 03 · FOUND', title: 'The Third Key Opens the Box', storyExcerpt: 'The golden key turns, and the padlock springs open. The visitor lifts the lid and takes the sealed packet out of the box.', technicalParallel: 'Winter2024!SQL is the password of svc_sql_prod. The attacker now knows it in plain text.', accentHex: '#F08A17', startSec: 7.3, endSec: 19.8, view: 'VIEW_B', pull: 1 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.12, 1.75, 1.0], target: [0.16, 1.18, -0.65] },
      { id: 'VIEW_A', label: 'Tried keys', position: [-1.0, 1.85, 1.45], target: [-0.05, 1.18, -0.7] },
      { id: 'VIEW_B', label: 'Padlock', position: [0.2, 1.68, -0.18], target: [0.19, 0.9, -0.45] },
      { id: 'VIEW_C', label: 'Clock', position: [-0.43, 1.83, 0.89], target: [0.26, 1.15, -0.7] },
    ],
  },

  'step-4': {
    scenarioId: 'ad-kerberoasting',
    sectionKey: 'step-4',
    sceneKind: 'kerberoasting-real-door',
    stageBadge: 'STEP #4 · THE REAL DOOR',
    mitreId: 'T1021.002',
    title: 'The Guard Sees a Key That Fits',
    storyCue:
      'The visitor walks to the door with the orange sign and turns the golden key. The guard sees that it fits, nods, raises a hand and goes back to work. Inside, the visitor puts a small red device on the table and presses it, and its lamp starts to shine.',
    technicalCue:
      'The attacker signs in as svc_sql_prod from 10.20.14.44. FIN-SQL01 records event 4624 with logon type 3, then event 7045 for the service SqlHealthDiag.',
    storyMappings: [
      { storyTerm: 'Golden key', technicalTerm: 'Password of svc_sql_prod in plain text, no stolen hash', tone: 'amber' },
      { storyTerm: 'Door with the orange sign', technicalTerm: 'Share ADMIN$ on FIN-SQL01, port 445', tone: 'sky' },
      { storyTerm: 'Guard who looks away', technicalTerm: 'Event 4624 looks like a normal logon', tone: 'emerald' },
      { storyTerm: 'Red device on the table', technicalTerm: 'Foreign service SqlHealthDiag, event 7045', tone: 'rose' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#F08A17',
    durationSec: 16,
    callouts: [
      { id: 'kb-s4-door', tag: 'LOGON TYPE 3', title: 'Orange door', subtitle: 'FIN-SQL01 accepts svc_sql_prod', tone: 'amber' },
      { id: 'kb-s4-device', tag: 'EVENT 7045', title: 'Red device', subtitle: 'Service SqlHealthDiag as LocalSystem', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Gate', stageTag: 'STEP 04 · 4768', title: 'The Visitor Walks to the Orange Door', storyExcerpt: 'With the golden key in the hand the visitor passes the desk of the guard.', technicalParallel: 'svc_sql_prod signs in from 10.20.14.44. The password is correct at the first try.', accentHex: '#38BDF8', startSec: 0, endSec: 3.4, view: 'DIRECTOR', pull: 0.85 },
      { id: 2, shortLabel: '2. Door', stageTag: 'STEP 04 · 4624', title: 'The Key Fits, the Door Opens', storyExcerpt: 'The key turns like every day. The guard nods and greets, the visitor slides the door open, and the guard looks away.', technicalParallel: 'FIN-SQL01 records logon type 3 and opens the share ADMIN$.', accentHex: '#F08A17', startSec: 3.4, endSec: 7.4, view: 'VIEW_B', pull: 0.5 },
      { id: 3, shortLabel: '3. Device', stageTag: 'STEP 04 · 7045', title: 'A Red Device Stays Inside', storyExcerpt: 'The visitor puts a red device on the table of the finance room and presses its switch. Its lamp starts to shine.', technicalParallel: 'The service SqlHealthDiag starts C:\\Windows\\Temp\\SqlHealthDiag.exe as LocalSystem.', accentHex: '#E11D48', startSec: 7.4, endSec: 16, view: 'VIEW_C', pull: 0.9 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-0.8, 2.3, 3.4], target: [-0.7, 1.15, -0.7] },
      { id: 'VIEW_A', label: 'Guard', position: [-2.6, 1.9, 1.4], target: [-1.2, 1.15, -1.0] },
      { id: 'VIEW_B', label: 'Door lock', position: [0.0, 2.0, 3.2], target: [0.62, 1.08, -0.6] },
      { id: 'VIEW_C', label: 'Finance room', position: [2.75, 1.95, 1.55], target: [2.35, 1.12, -0.9] },
    ],
  },

  'memory-forensics': {
    scenarioId: 'ad-kerberoasting',
    sectionKey: 'memory-forensics',
    sceneKind: 'kerberoasting-two-locks',
    stageBadge: 'MEMORY · TWO PADLOCKS',
    mitreId: 'T1558.003',
    title: 'The Green Key Cannot Be Guessed',
    storyCue:
      'An examiner compares two boxes from the same desk. The golden key opens the orange padlock. In the green padlock it goes in but does not turn. Only the green key opens it, and that key has so many teeth that nobody finds it by trying.',
    technicalCue:
      'Two tickets in memory: A0 03 02 01 17 (RC4) for svc_sql_prod and A0 03 02 01 12 (AES-256) for gmsa_sql01$. The long random password makes the second one safe.',
    storyMappings: [
      { storyTerm: 'Orange padlock', technicalTerm: 'Ticket with type 0x17, key from a weak password', tone: 'rose' },
      { storyTerm: 'Green padlock', technicalTerm: 'Ticket with type 0x12 for the managed account', tone: 'emerald' },
      { storyTerm: 'Key with many teeth', technicalTerm: 'Long random password that Windows changes every 30 days', tone: 'emerald' },
      { storyTerm: 'Same desk, same boxes', technicalTerm: 'Every user still gets a ticket after the repair', tone: 'sky' },
    ],
    accentHex: '#2F9E6B',
    secondaryHex: '#F08A17',
    durationSec: 19.5,
    callouts: [
      { id: 'kb-mem-rc4', tag: 'TYPE 0x17 · RC4', title: 'Orange padlock', subtitle: 'Weak password of svc_sql_prod', tone: 'rose' },
      { id: 'kb-mem-aes', tag: 'TYPE 0x12 · AES', title: 'Green padlock', subtitle: 'Managed account gmsa_sql01$', tone: 'emerald' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Orange', stageTag: 'MEMORY · 0x17', title: 'The Found Key Opens the Orange Padlock', storyExcerpt: 'The examiner puts the golden key into the orange padlock. It turns, and the padlock springs open.', technicalParallel: 'Ticket in Rubeus.exe, PID 4188: A0 03 02 01 17 means type 0x17, RC4.', accentHex: '#F08A17', startSec: 0, endSec: 5.2, view: 'VIEW_A', pull: 1 },
      { id: 2, shortLabel: '2. Green', stageTag: 'MEMORY · 0x12', title: 'The Green Padlock Stays Shut', storyExcerpt: 'The same key goes into the green padlock, but it does not turn.', technicalParallel: 'Ticket in powershell.exe, PID 5324: A0 03 02 01 12 means type 0x12, AES-256.', accentHex: '#2F9E6B', startSec: 5.2, endSec: 10, view: 'VIEW_C', pull: 1 },
      { id: 3, shortLabel: '3. Compare', stageTag: 'MEMORY · PASSWORD', title: 'A Few Teeth Against Very Many', storyExcerpt: 'The green key is a little longer than the golden one and has fine teeth on both edges. It opens the green padlock, and the examiner takes the padlock off the box.', technicalParallel: 'AES makes each guess about 1,357 times slower. The random password is what makes guessing hopeless.', accentHex: '#10B981', startSec: 10, endSec: 19.5, view: 'VIEW_B', pull: 1 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0, 2.05, 1.75], target: [0, 1.15, -0.4] },
      { id: 'VIEW_A', label: 'Orange padlock', position: [-0.38, 1.88, 1.12], target: [-0.13, 1.22, -0.5] },
      { id: 'VIEW_B', label: 'Two keys', position: [0.15, 1.7, 0.04], target: [0.14, 0.88, -0.18] },
      { id: 'VIEW_C', label: 'Green padlock', position: [0.405, 1.845, 1.04], target: [0.13, 1.22, -0.5] },
    ],
  },
};
