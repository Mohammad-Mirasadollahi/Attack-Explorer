import type { Section3DDescriptor, Section3DKey } from '@/lib/section-3d-registry';

const ID = 'dfir-dcsync-drsuapi-replication-eid4662';

/**
 * World: the key office of a company. Branch houses may order copies of all keys, so every house has the same set.
 * The story fields contain no technical words (`findTechnicalJargonInStory() === []`).
 */
export const sections: Partial<Record<Section3DKey, Section3DDescriptor>> = {
  briefing: {
    scenarioId: ID,
    sectionKey: 'briefing',
    sceneKind: 'dcsync-copy-at-the-counter',
    stageBadge: 'OVERVIEW · THE COPY THAT NOBODY MISSES',
    mitreId: 'T1003.006',
    title: 'The Key Office Makes a Copy for a Stranger',
    storyCue:
      'A key office makes copies for the branch houses. A stranger shows an order pass with two gold marks. The first mark allows copies, and the second mark allows copies of secret keys. The clerk checks the marks, copies the master key and hands the copy over. The original stays in its place, so nobody misses anything.',
    technicalCue:
      'DCSync: an account with two replication rights calls DRSGetNCChanges on CORP-DC01 from the workstation 10.20.14.88 and receives the key of krbtgt.',
    storyMappings: [
      { storyTerm: 'Key office', technicalTerm: 'Domain controller CORP-DC01, which holds the password data of all accounts', tone: 'sky' },
      { storyTerm: 'First gold mark', technicalTerm: 'Right Replicating Directory Changes, GUID 1131f6aa-…', tone: 'amber' },
      { storyTerm: 'Second gold mark', technicalTerm: 'Right Replicating Directory Changes All, GUID 1131f6ad-…, for secret data', tone: 'amber' },
      { storyTerm: 'Red copy of the key', technicalTerm: 'Password data of krbtgt in the answer of DRSGetNCChanges', tone: 'rose' },
      { storyTerm: 'Original that stays', technicalTerm: 'The directory database ntds.dit, which the attacker never opens', tone: 'emerald' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#38BDF8',
    durationSec: 22.5,
    callouts: [
      { id: 'dcs-check', tag: 'RIGHTS CHECK', title: 'Checking plate', subtitle: 'Looks at the rights, not at the caller', tone: 'sky' },
      { id: 'dcs-copy', tag: 'REPLICATION', title: 'Copying machine', subtitle: 'The original stays in its place', tone: 'amber' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Pass', stageTag: 'ACT 01 · REQUEST', title: 'A Stranger Shows a Pass', storyExcerpt: 'A stranger walks to the counter and lays down an order pass with two gold marks.', technicalParallel: 'A session of CORP\\svc_dirsync reaches the interface drsuapi on CORP-DC01.', accentHex: '#E11D48', startSec: 0, endSec: 4.2, view: 'DIRECTOR' },
      { id: 2, shortLabel: '2. Check', stageTag: 'ACT 02 · RIGHTS', title: 'Only the Marks Are Checked', storyExcerpt: 'The clerk lays the pass on the checking plate. Both marks are there, and the lamp turns green.', technicalParallel: 'The server checks two rights of the account. It does not check whether the caller is a domain controller.', accentHex: '#38BDF8', startSec: 4.2, endSec: 8.6, view: 'VIEW_B', pull: 0.85 },
      { id: 3, shortLabel: '3. Copy', stageTag: 'ACT 03 · REPLICATION', title: 'The Master Key Is Copied', storyExcerpt: 'The clerk pulls the lever, and the blank gets the teeth of the gold master key.', technicalParallel: 'CORP-DC01 reads the password data of krbtgt and puts it into the answer.', accentHex: '#F59E0B', startSec: 8.6, endSec: 14.2, view: 'VIEW_A', pull: 0.85 },
      { id: 4, shortLabel: '4. Handover', stageTag: 'ACT 04 · ANSWER', title: 'The Copy Crosses the Counter', storyExcerpt: 'The clerk lays the red copy on the counter, and the stranger picks it up.', technicalParallel: 'The encrypted answer goes back to 10.20.14.88 on the same connection.', accentHex: '#E11D48', startSec: 14.2, endSec: 18.4, view: 'VIEW_B', pull: 0.7 },
      { id: 5, shortLabel: '5. Nothing missing', stageTag: 'ACT 05 · RESULT', title: 'The Original Is Still There', storyExcerpt: 'The stranger leaves with the copy. The gold original still lies in the machine.', technicalParallel: 'ntds.dit was not copied and no program ran on the server. On the server, only the log shows the request.', accentHex: '#10B981', startSec: 18.4, endSec: 22.5, view: 'DIRECTOR' },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-0.25, 2.2, 3.1], target: [-0.1, 1.08, -0.4] },
      { id: 'VIEW_A', label: 'Copying machine', position: [0.0, 2.05, 1.15], target: [0.25, 1.15, -0.6] },
      { id: 'VIEW_B', label: 'Counter', position: [-0.1, 2.05, 1.75], target: [0.05, 1.05, -0.15] },
      { id: 'VIEW_C', label: 'Staff side', position: [2.3, 1.95, 2.0], target: [0.3, 1.08, -0.4] },
    ],
  },

  'step-1': {
    scenarioId: ID,
    sectionKey: 'step-1',
    sceneKind: 'dcsync-marks-left-on-the-board',
    stageBadge: 'STEP #1 · THE MARKS ON THE BOARD',
    mitreId: 'T1078.002',
    title: 'The Helper Is Gone, the Marks Stay',
    storyCue:
      'On the board in the office each branch house has two gold marks. A helper gets the same marks for one job: the first allows copies, the second allows copies of secret keys. The job ends and the helper carries the box away, but the marks stay. Later a stranger lays down the pass of the helper, and the lamp of this row turns green.',
    technicalCue:
      'The permission list of DC=corp,DC=example still gives svc_dirsync both replication rights, although the sync tool was retired.',
    storyMappings: [
      { storyTerm: 'Board with rows', technicalTerm: 'Permission list (ntSecurityDescriptor) of the domain object', tone: 'sky' },
      { storyTerm: 'Rows of the branch houses', technicalTerm: 'Domain controllers: first right through ENTERPRISE DOMAIN CONTROLLERS, second through Domain Controllers', tone: 'sky' },
      { storyTerm: 'First gold mark', technicalTerm: 'Replicating Directory Changes, GUID 1131f6aa-…', tone: 'amber' },
      { storyTerm: 'Second gold mark', technicalTerm: 'Replicating Directory Changes All, GUID 1131f6ad-…', tone: 'amber' },
      { storyTerm: 'Helper with the box', technicalTerm: 'Retired sync tool with the service account svc_dirsync', tone: 'emerald' },
      { storyTerm: 'Pass of the helper', technicalTerm: 'Stolen password of CORP\\svc_dirsync', tone: 'rose' },
    ],
    accentHex: '#F59E0B',
    secondaryHex: '#38BDF8',
    durationSec: 17,
    callouts: [
      { id: 'dcs-s1-row', tag: 'SVC_DIRSYNC', title: 'Row of the helper', subtitle: 'Both rights are still set', tone: 'amber' },
      { id: 'dcs-s1-box', tag: 'RETIRED', title: 'Box of the helper', subtitle: 'The tool is gone, the account is not', tone: 'emerald' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Granted', stageTag: 'STEP 01 · GRANT', title: 'Two Marks for One Job', storyExcerpt: 'The office worker puts two gold marks into the row of the helper.', technicalParallel: 'The sync tool needs both replication rights, so an administrator grants them to svc_dirsync.', accentHex: '#F59E0B', startSec: 0, endSec: 5, view: 'VIEW_B', pull: 0.7 },
      { id: 2, shortLabel: '2. Left behind', stageTag: 'STEP 01 · RETIRED', title: 'The Box Goes, the Marks Stay', storyExcerpt: 'The helper picks up the box and leaves. Nobody takes the marks off the board.', technicalParallel: 'The tool is removed. The account and its entries in the permission list remain.', accentHex: '#38BDF8', startSec: 5, endSec: 10.6, view: 'DIRECTOR' },
      { id: 3, shortLabel: '3. Misused', stageTag: 'STEP 01 · STOLEN', title: 'The Board Still Says Yes', storyExcerpt: 'A stranger lays the pass of the helper on the board, and the lamp turns green.', technicalParallel: 'The attacker uses the stolen password of svc_dirsync and gets both rights with it.', accentHex: '#E11D48', startSec: 10.6, endSec: 17, view: 'VIEW_A', pull: 0.75 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.75, 2.3, 3.2], target: [0.85, 0.95, -0.7] },
      { id: 'VIEW_A', label: 'Row of the helper', position: [-0.1, 2.05, 1.3], target: [0.55, 0.95, -0.45] },
      { id: 'VIEW_B', label: 'Board', position: [0.5, 2.0, 1.1], target: [0.6, 1.0, -0.6] },
      { id: 'VIEW_C', label: 'Box', position: [3.6, 1.95, 1.5], target: [2.4, 0.95, -1.2] },
    ],
  },

  'step-2': {
    scenarioId: ID,
    sectionKey: 'step-2',
    sceneKind: 'dcsync-order-card-on-the-belt',
    stageBadge: 'STEP #2 · THE ORDER ON THE BELT',
    mitreId: 'T1003.006',
    title: 'The Order Comes In, the Copy Goes Out',
    storyCue:
      'The stranger stays outside the key office and lays an order card on the belt. The clerk checks the two marks: the first allows copies, the second allows copies of secret keys. She presses the master stamp into a red tile and puts the stamp back. The belt brings the tile to the stranger.',
    technicalCue:
      'mimikatz on 10.20.14.88 calls DRSGetNCChanges (operation 3 of drsuapi) on CORP-DC01 and receives the krbtgt key. Nothing is started on the server.',
    storyMappings: [
      { storyTerm: 'Order card', technicalTerm: 'DRSGetNCChanges request for the account krbtgt', tone: 'rose' },
      { storyTerm: 'Belt through the partition', technicalTerm: 'RPC connection from port 50412 to port 49668 of CORP-DC01', tone: 'sky' },
      { storyTerm: 'Master stamp', technicalTerm: 'Password data of krbtgt in the directory, only read and not changed', tone: 'amber' },
      { storyTerm: 'Tile with the print', technicalTerm: 'Answer with the copied krbtgt key', tone: 'rose' },
      { storyTerm: 'Green lamp for the marks', technicalTerm: 'Check of the two replication rights on the server', tone: 'emerald' },
    ],
    accentHex: '#E11D48',
    secondaryHex: '#38BDF8',
    durationSec: 21,
    callouts: [
      { id: 'dcs-s2-gate', tag: 'RPC DRSUAPI', title: 'Gate of the belt', subtitle: 'The caller never enters the server', tone: 'sky' },
      { id: 'dcs-s2-stamp', tag: 'KRBTGT', title: 'Master stamp', subtitle: 'It is copied and put back', tone: 'amber' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Order', stageTag: 'STEP 02 · REQUEST', title: 'A Card on the Belt', storyExcerpt: 'The stranger lays the order card on the belt, and it rides through the gate to the clerk.', technicalParallel: 'WKS-ADMIN-07 sends DRSGetNCChanges to port 49668 of CORP-DC01.', accentHex: '#E11D48', startSec: 0, endSec: 5.8, view: 'DIRECTOR' },
      { id: 2, shortLabel: '2. Copy', stageTag: 'STEP 02 · COPY', title: 'The Stamp Leaves a Print', storyExcerpt: 'The marks are right, the lamp turns green. The clerk presses the master stamp into a red tile and puts the stamp back.', technicalParallel: 'Both rights are present, so the server reads the krbtgt data and writes it into the answer.', accentHex: '#F59E0B', startSec: 5.8, endSec: 13.4, view: 'VIEW_C', pull: 0.85 },
      { id: 3, shortLabel: '3. Answer', stageTag: 'STEP 02 · ANSWER', title: 'The Belt Brings the Tile Out', storyExcerpt: 'The clerk lays the tile on the belt. The stranger takes it without having entered the office.', technicalParallel: 'The key arrives on the workstation. ntds.dit was not copied, and no program ran on the server.', accentHex: '#E11D48', startSec: 13.4, endSec: 21, view: 'DIRECTOR' },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-0.1, 2.25, 3.1], target: [-0.1, 0.98, -0.4] },
      { id: 'VIEW_A', label: 'Stranger', position: [-2.7, 1.95, 1.9], target: [-1.3, 1.0, -0.3] },
      { id: 'VIEW_B', label: 'Gate', position: [-0.1, 1.95, 2.0], target: [-0.1, 0.98, -0.2] },
      { id: 'VIEW_C', label: 'Stamping bench', position: [1.25, 2.05, 1.2], target: [1.45, 0.98, -0.6] },
    ],
  },

  'step-3': {
    scenarioId: ID,
    sectionKey: 'step-3',
    sceneKind: 'dcsync-two-half-cards',
    stageBadge: 'STEP #3 · TWO HALF CARDS',
    mitreId: 'T1003.006',
    title: 'One Half Says Who, the Other Says Where',
    storyCue:
      'In the control room an investigator holds one half of a card. It shows who used the gold marks, but no place. A colleague brings the other half, which shows a place. The half rings on both edges make one ring. Now the red marker goes onto the plan, and it stands at an ordinary desk and not at a branch house.',
    technicalCue:
      'Event 4662 names svc_dirsync and both rights. Event 4624 with the same Logon ID 0x5d2a91 names the address 10.20.14.88, which is not a domain controller.',
    storyMappings: [
      { storyTerm: 'Half card with the figure', technicalTerm: 'Event 4662 with account, access mask 0x100 and the GUIDs, but no address', tone: 'amber' },
      { storyTerm: 'Half card with the place', technicalTerm: 'Event 4624, logon type 3, with address and port', tone: 'sky' },
      { storyTerm: 'Ring on both edges', technicalTerm: 'Logon ID 0x5d2a91, the same in both events on CORP-DC01', tone: 'sky' },
      { storyTerm: 'Branch houses on the plan', technicalTerm: 'Expected callers: CORP-DC01, CORP-DC02 and approved sync servers', tone: 'emerald' },
      { storyTerm: 'Red marker at a desk', technicalTerm: 'WKS-ADMIN-07, 10.20.14.88, an ordinary workstation', tone: 'rose' },
    ],
    accentHex: '#10B981',
    secondaryHex: '#38BDF8',
    durationSec: 16,
    callouts: [
      { id: 'dcs-s3-join', tag: 'LOGON ID', title: 'Joined card', subtitle: '4662 and 4624 belong together', tone: 'sky' },
      { id: 'dcs-s3-desk', tag: '10.20.14.88', title: 'Ordinary desk', subtitle: 'Not a domain controller', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Who', stageTag: 'STEP 03 · 4662', title: 'The First Half Has No Place', storyExcerpt: 'The investigator reads the first half card. It shows a figure and two gold marks, but no place.', technicalParallel: 'Event 4662 shows the account and the right that was used. It has no address field.', accentHex: '#F59E0B', startSec: 0, endSec: 4.4, view: 'VIEW_A', pull: 0.75 },
      { id: 2, shortLabel: '2. Joined', stageTag: 'STEP 03 · 4624', title: 'The Two Halves Fit', storyExcerpt: 'The colleague pushes the second half against the first. The two half rings become one ring.', technicalParallel: 'Event 4624 has the same Logon ID and adds the address 10.20.14.88 and port 50412.', accentHex: '#38BDF8', startSec: 4.4, endSec: 9.2, view: 'VIEW_B', pull: 0.85 },
      { id: 3, shortLabel: '3. Where', stageTag: 'STEP 03 · BASELINE', title: 'The Marker Stands at a Desk', storyExcerpt: 'The marker passes the branch houses and stops at an ordinary desk.', technicalParallel: 'Only domain controllers and approved sync servers replicate. This address belongs to a workstation.', accentHex: '#E11D48', startSec: 9.2, endSec: 16, view: 'VIEW_C', pull: 0.85 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-1.1, 2.25, 2.75], target: [-0.85, 1.05, -0.45] },
      { id: 'VIEW_A', label: 'First half', position: [-1.5, 2.0, 1.5], target: [-1.0, 1.1, -0.6] },
      { id: 'VIEW_B', label: 'Joined card', position: [-1.05, 2.15, 1.15], target: [-1.1, 1.1, -0.5] },
      { id: 'VIEW_C', label: 'Plan', position: [-0.15, 2.15, 1.25], target: [-0.35, 1.1, -0.5] },
    ],
  },

  'step-4': {
    scenarioId: ID,
    sectionKey: 'step-4',
    sceneKind: 'dcsync-two-pattern-plates',
    stageBadge: 'STEP #4 · THE TESTER REMEMBERS TWO',
    mitreId: 'T1558.001',
    title: 'Only the Second New Plate Stops the False Pass',
    storyCue:
      'The guard tests each pass with two pattern plates, the current one and the one before. The false pass fits the red plate. The guard pushes a new plate in, but the red plate only moves to the second place, and the door stays open. After another new plate the red one falls into the box. The lamp turns red and the door closes.',
    technicalCue:
      'krbtgt keeps two passwords. After the first reset the stolen key is still accepted as the older one. After the second reset a forged ticket fails with event 4769, code 0x1F.',
    storyMappings: [
      { storyTerm: 'Tester with two places', technicalTerm: 'Password history of krbtgt with the length two', tone: 'sky' },
      { storyTerm: 'Red plate', technicalTerm: 'The stolen krbtgt key', tone: 'rose' },
      { storyTerm: 'False pass', technicalTerm: 'Forged ticket-granting ticket, called Golden Ticket', tone: 'rose' },
      { storyTerm: 'New green plates', technicalTerm: 'Two password resets of krbtgt, event 4724', tone: 'emerald' },
      { storyTerm: 'Closed door with red lamp', technicalTerm: 'Event 4769 with failure code 0x1F on CORP-DC01', tone: 'amber' },
    ],
    accentHex: '#10B981',
    secondaryHex: '#E11D48',
    durationSec: 17.5,
    callouts: [
      { id: 'dcs-s4-row', tag: 'KRBTGT', title: 'Two valid places', subtitle: 'The current key and the one before', tone: 'sky' },
      { id: 'dcs-s4-lamp', tag: '4769 · 0x1F', title: 'Lamp of the tester', subtitle: 'Red only after the second reset', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. First plate', stageTag: 'STEP 04 · RESET 1', title: 'The Red Plate Moves to the Second Place', storyExcerpt: 'The guard pushes in the first new plate. The red plate moves on, the oldest one falls out, and the door stays open.', technicalParallel: 'After the first reset the stolen key is the older of two keys. The server still accepts it.', accentHex: '#F59E0B', startSec: 0, endSec: 7.4, view: 'VIEW_A', pull: 0.85 },
      { id: 2, shortLabel: '2. Second plate', stageTag: 'STEP 04 · RESET 2', title: 'The Red Plate Falls Out', storyExcerpt: 'The second new plate pushes the red one into the box. The lamp turns red and the door closes.', technicalParallel: 'The second reset, more than ten hours later, removes the stolen key from the password history.', accentHex: '#10B981', startSec: 7.4, endSec: 12.4, view: 'VIEW_B', pull: 0.8 },
      { id: 3, shortLabel: '3. Refused', stageTag: 'STEP 04 · 0x1F', title: 'The Door Stays Shut', storyExcerpt: 'The stranger tries the handle. The door does not move.', technicalParallel: 'The forged ticket fits no stored key. CORP-DC01 writes event 4769 with failure code 0x1F.', accentHex: '#E11D48', startSec: 12.4, endSec: 17.5, view: 'DIRECTOR' },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [-0.45, 2.2, 2.7], target: [-0.5, 1.05, -0.8] },
      { id: 'VIEW_A', label: 'Tester', position: [-1.75, 2.1, 0.75], target: [-1.3, 0.98, -1.25] },
      { id: 'VIEW_B', label: 'Tester and box', position: [-1.35, 2.0, 1.25], target: [-1.15, 0.88, -1.15] },
      { id: 'VIEW_C', label: 'Door', position: [1.9, 1.95, 2.3], target: [0.2, 1.1, -0.7] },
    ],
  },

  'memory-forensics': {
    scenarioId: ID,
    sectionKey: 'memory-forensics',
    sceneKind: 'dcsync-same-template-two-cases',
    stageBadge: 'MEMORY · SAME PATTERN, OTHER PLACE',
    mitreId: 'T1003.006',
    title: 'The Same Pattern in Two Cases, the Copied Key in One',
    storyCue:
      'Two opened cases lie on the table: one of the key office and one from an ordinary desk. A template fits the pins in both. So the pattern alone proves nothing. Then the examiner opens a small lid in the second case and finds the red copy of the key.',
    technicalCue:
      'The 16 bytes of the drsuapi interface UUID are in lsass.exe on CORP-DC01 and in mimikatz.exe on WKS-ADMIN-07. On the workstation, the console text in conhost.exe also shows the received krbtgt key.',
    storyMappings: [
      { storyTerm: 'Case of the key office', technicalTerm: 'Memory of lsass.exe, PID 712, on CORP-DC01', tone: 'sky' },
      { storyTerm: 'Case from a desk', technicalTerm: 'Memory of mimikatz.exe and conhost.exe on WKS-ADMIN-07', tone: 'amber' },
      { storyTerm: 'Template that fits both', technicalTerm: 'Search for the drsuapi UUID, bytes 35 42 51 E3 06 4B D1 11 …', tone: 'emerald' },
      { storyTerm: 'Red copy under the lid', technicalTerm: 'Console text with the received krbtgt key in conhost.exe, PID 6920', tone: 'rose' },
    ],
    accentHex: '#38BDF8',
    secondaryHex: '#E11D48',
    durationSec: 15.5,
    callouts: [
      { id: 'dcs-mem-dc', tag: 'LSASS.EXE · 712', title: 'Pins of the office', subtitle: 'This pattern belongs here', tone: 'sky' },
      { id: 'dcs-mem-key', tag: 'CONHOST.EXE · 6920', title: 'Copied key', subtitle: 'Only on the workstation', tone: 'rose' },
    ],
    phases: [
      { id: 1, shortLabel: '1. Office', stageTag: 'MEMORY · CORP-DC01', title: 'The Template Fits the First Case', storyExcerpt: 'The examiner puts the template on the pins in the case of the key office. It fits, as expected.', technicalParallel: 'lsass.exe offers the drsuapi interface, so its UUID belongs in this process.', accentHex: '#38BDF8', startSec: 0, endSec: 5.4, view: 'VIEW_A', pull: 0.75 },
      { id: 2, shortLabel: '2. Desk', stageTag: 'MEMORY · WKS-ADMIN-07', title: 'It Also Fits the Second Case', storyExcerpt: 'The same template fits the pins in the case from the desk. That is a clue, but no proof.', technicalParallel: 'mimikatz.exe contains the same UUID. Normal Windows tools can contain it too.', accentHex: '#F59E0B', startSec: 5.4, endSec: 9.6, view: 'VIEW_C', pull: 0.75 },
      { id: 3, shortLabel: '3. Copy', stageTag: 'MEMORY · CONSOLE TEXT', title: 'The Copy Lies Under the Lid', storyExcerpt: 'The examiner opens the small lid and lifts out the red copy of the key.', technicalParallel: 'The console text in conhost.exe shows which account was copied, as long as the window is open.', accentHex: '#E11D48', startSec: 9.6, endSec: 15.5, view: 'VIEW_C', pull: 0.85 },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 1.95, 2.0], target: [0, 0.98, -0.35] },
      { id: 'VIEW_A', label: 'Case of the office', position: [-0.8, 1.95, 1.4], target: [-0.35, 1.08, -0.45] },
      { id: 'VIEW_B', label: 'Both cases', position: [0, 2.1, 1.25], target: [0, 0.86, -0.2] },
      { id: 'VIEW_C', label: 'Case from the desk', position: [0.35, 1.95, 1.4], target: [0.5, 1.08, -0.45] },
    ],
  },
};
