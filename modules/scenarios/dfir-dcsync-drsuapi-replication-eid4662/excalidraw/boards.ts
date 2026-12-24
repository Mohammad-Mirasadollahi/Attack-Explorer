import type { Section3DKey } from '@/lib/section-3d-registry';
import type { TechnicalBoardDescriptor } from '@/lib/section-excalidraw-registry';
import { Board } from '@/components/excalidraw/board-kit';

const ID = 'dfir-dcsync-drsuapi-replication-eid4662';

/** A triangle of callers around one server: the honest partner on the right, the attacker on the left, the evidence below. */
const briefing = () =>
  new Board('dcb', 'DCSync: two callers, one question')
    .box('ws', 'attacker', [40, 100, 330, 120], 'WKS-ADMIN-07\n10.20.14.88\naccount svc_dirsync', ['network', 'WKS-ADMIN-07', 'Workstation of the attacker', { program: 'mimikatz.exe, PID 7312', account: 'CORP\\svc_dirsync' }, 'An ordinary computer. The stolen account holds two replication rights, and that is enough.'])
    .box('dc1', 'victim', [560, 100, 260, 120], 'CORP-DC01\n10.20.10.10', ['network', 'CORP-DC01', 'Domain controller', { interface: 'drsuapi', port: '49668' }, 'Holds the password data of the domain. It checks the rights of the account and not the kind of computer.'])
    .box('dc2', 'evidence', [1010, 100, 300, 120], 'CORP-DC02\n10.20.10.11\nexpected partner', ['network', 'CORP-DC02', 'Domain controller', { account: 'CORP-DC02$' }, 'Asks the same question every day. This is normal replication.'])
    .link('ws', 'dc1', '1  asks', { at: 0.3, tone: 'attacker' })
    .link('dc1', 'ws', '2  krbtgt key', { at: 0.8, tone: 'attacker' })
    .link('dc2', 'dc1', 'asks too', { at: 0.5, tone: 'evidence' })
    .box('acl', 'gate', [560, 310, 260, 90], 'permission list:\nboth rights? yes', ['detect', 'Permission list of the domain', 'DC=corp,DC=example', { first: 'Replicating Directory Changes', second: 'Replicating Directory Changes All' }, 'The only question that the server asks. The entry for svc_dirsync is left over from a retired tool.'])
    .link('dc1', 'acl', 'checks', { tone: 'gate' })
    .box('gold', 'attacker', [40, 310, 330, 90], 'forged tickets for\nany account', ['network', 'Golden Ticket', 'Made on the attacker’s computer', { needs: 'the krbtgt key' }, 'The key of krbtgt protects all ticket-granting tickets. Whoever has it can make such tickets.'])
    .link('ws', 'gold', '3  later', { tone: 'attacker' })
    .box('ev', 'evidence', [410, 480, 560, 90], '4662: who  +  4624: from where\nZeek: DRSGetNCChanges', ['detect', 'Evidence', 'Security log and network sensor', { join: 'Logon ID 0x5d2a91', address: '10.20.14.88' }, 'Each record has one part. Joined, they show that the caller is no domain controller.'])
    .link('acl', 'ev', 'leaves a trace', { tone: 'evidence' })
    .note([40, 480, 330, 90], 'no exploit, no patch:\nonly a right too many', 'The function is needed for normal operation. The repair is to control who holds the two rights.')
    .done(ID, 'briefing', 'BOARD · OVERVIEW', 'Two callers, one question', 'The server gives the same answer to a partner and to a stranger with the same rights.', 'Compare the left caller with the right one.');

/** A table like the permission list itself: one row per holder. */
const step1 = () => {
  const b = new Board('dc1', 'Step #1: who may replicate this domain?')
    .text('h1', 40, 72, 'holder', 20).text('h2', 420, 72, 'both rights?', 20).text('h3', 690, 72, 'reason today', 20);
  const row = (id: string, y: number, tone: 'evidence' | 'gate' | 'attacker', who: string, why: string, tip: string) =>
    b
      .box(id, tone, [40, y, 350, 66], who, ['detect', who.replace('\n', ' '), 'Entry in the permission list', { rights: '1131f6aa-… and 1131f6ad-…' }, tip])
      .box(`${id}y`, 'plain', [420, y, 200, 66], 'yes', ['detect', 'Both replication rights', who.replace('\n', ' '), { first: 'Get-Changes', second: 'Get-Changes-All' }, 'The first right allows replication. The second one adds secret data such as password hashes.'])
      .box(`${id}w`, tone, [690, y, 620, 66], why, ['note', 'Reason', who.replace('\n', ' '), { checked: why }, tip]);
  row('dcs', 104, 'evidence', 'domain controllers\n(through two groups)', 'they copy changes from each other', 'ENTERPRISE DOMAIN CONTROLLERS has the first right, Domain Controllers has the second. A domain controller is a member of both groups. This is the purpose of the rights.');
  row('adm', 186, 'evidence', 'Administrators', 'set by default', 'Members of the admin groups have the rights by default. The groups must stay small.');
  row('svc', 268, 'attacker', 'CORP\\svc_dirsync', 'none: the tool was retired', 'The attacker has the password of this account. It is in no admin group, so a check of groups does not find it.');
  return b
    .box('cmd', 'code', [40, 400, 350, 80], 'dsacls "DC=corp,DC=example"\nprints this list', ['api', 'dsacls', 'Windows command line tool', { reads: 'permission list of the domain object' }, 'Look for entries with Replicating Directory Changes and ask for a reason for each.'])
    .note([690, 400, 480, 80], 'Entra Connect also needs both\nrights for password hash sync', 'Such an account is legitimate. Name its owner, protect it like a domain controller, and expect its requests only from its own server.')
    .link('svc', 'cmd', 'found only by reading the list', { at: 0.1, tone: 'code' })
    .done(ID, 'step-1', 'BOARD · STEP #1', 'The permission list as a table', 'Three holders of the same two rights. One of them has no reason any more.', 'Read the last column.');
};

/** A sequence between two lifelines, read from top to bottom. */
const step2 = () =>
  new Board('dc2', 'Step #2: the talk between the two computers')
    .box('w0', 'attacker', [40, 80, 270, 74], 'mimikatz.exe\n10.20.14.88', ['process', 'mimikatz.exe, PID 7312', 'WKS-ADMIN-07', { order: 'lsadump::dcsync /user:krbtgt' }, 'It speaks the replication protocol like a domain controller would.'])
    .box('s0', 'victim', [1010, 80, 300, 74], 'CORP-DC01\nlsass.exe', ['process', 'lsass.exe, PID 712', 'CORP-DC01', { interface: 'drsuapi 4.0' }, 'The normal service of a domain controller. No new program is started here.'])
    .box('w1', 'attacker', [40, 200, 270, 64], 'connect', ['network', 'DRSBind', 'RPC over TCP', { source: 'port 50412', target: 'port 49668' }, 'Opens a session with the interface drsuapi. The protocol demands encryption.'])
    .box('s1', 'victim', [1010, 200, 300, 64], 'session is open', ['network', 'Answer to DRSBind', 'CORP-DC01', { account: 'CORP\\svc_dirsync' }, 'The logon behind this session is event 4624 with Logon ID 0x5d2a91.'])
    .link('w1', 's1', 'DRSBind', { tone: 'attacker' })
    .box('w2', 'attacker', [40, 300, 270, 64], 'ask for krbtgt', ['network', 'DRSGetNCChanges', 'drsuapi, operation 3', { object: 'krbtgt' }, 'Asks for the replication data of one account, including the secret attributes.'])
    .box('s2', 'gate', [1010, 300, 300, 64], 'both rights? yes', ['api', 'Access check', 'CORP-DC01', { rights: 'Get-Changes and Get-Changes-All' }, 'If a right is missing, the server answers with an access error. The kind of computer is not checked.'])
    .link('w2', 's2', 'DRSGetNCChanges for krbtgt', { tone: 'attacker' })
    .box('w3', 'attacker', [40, 400, 270, 64], 'krbtgt key', ['memory', 'Received key', 'mimikatz.exe and console window', { account: 'krbtgt, RID 502' }, 'The program decrypts the secret attributes with the session key and prints the result.'])
    .box('s3', 'victim', [1010, 400, 300, 64], 'read and reply', ['process', 'Reply', 'CORP-DC01', { 'ntds.dit': 'not copied as a file' }, 'The directory reads the values itself. The attacker never touches the database file.'])
    .link('s3', 'w3', 'password data, encrypted for the session', { tone: 'victim' })
    .note([40, 500, 620, 72], 'Zeek sees the operation, not the account:\nthe content is encrypted', 'The log dce_rpc.log shows DRSGetNCChanges and the source address. That is enough to see that the caller is no domain controller.')
    .done(ID, 'step-2', 'BOARD · STEP #2', 'The talk as a sequence', 'Connect, ask, check, reply. Every line is a regular part of the protocol.', 'Read from top to bottom.');

/** Two records left and right, the shared number in the middle, the statement below. */
const step3 = () =>
  new Board('dc3', 'Step #3: one number joins two events')
    .box('e1', 'gate', [40, 80, 400, 200], '4662 on CORP-DC01\n\nsvc_dirsync\nmask 0x100, both GUIDs\naddress: no such field', ['detect', 'Event 4662', 'Security log, Directory Service Access', { SubjectUserName: 'svc_dirsync', AccessMask: '0x100', SubjectLogonId: '0x5d2a91' }, 'Shows which account used which right. It exists only with the right audit setting and a SACL on the domain object.'])
    .box('id', 'code', [590, 100, 230, 160], 'Logon ID\n0x5d2a91', ['detect', 'Logon ID', 'Valid on one computer', { computer: 'CORP-DC01' }, 'The number of the session. Always join it together with the name of the computer.'])
    .box('e2', 'victim', [970, 80, 340, 200], '4624 on CORP-DC01\n\nlogon type 3\n10.20.14.88\nport 50412', ['detect', 'Event 4624', 'Security log, Logon', { TargetLogonId: '0x5d2a91', IpAddress: '10.20.14.88', IpPort: '50412' }, 'Written a moment earlier, at the network logon. It has the address.'])
    .link('e1', 'id', 'has', { tone: 'gate' })
    .link('e2', 'id', 'has too', { tone: 'victim' })
    .box('say', 'attacker', [470, 330, 470, 80], 'svc_dirsync used both rights\nfrom 10.20.14.88', ['detect', 'Joined statement', 'SIEM', { result: 'no domain controller' }, 'Neither event says this alone.'])
    .link('id', 'say', 'join', { tone: 'code' })
    .box('zeek', 'evidence', [1010, 330, 300, 80], 'Zeek: same address\nand port', ['network', 'dce_rpc.log', 'Network sensor', { 'id.orig_h': '10.20.14.88', 'id.orig_p': '50412' }, 'A second, independent source. It works even if the audit settings are missing.'])
    .box('ok', 'evidence', [40, 330, 340, 80], 'expected callers:\nCORP-DC01, CORP-DC02', ['detect', 'Baseline', 'List of names and addresses', { also: 'approved sync servers' }, 'Everything outside this list is an alarm.'])
    .note([40, 470, 900, 90], 'an empty search for 4662 proves nothing if the SACL is missing:\ncheck the audit setting first', 'The event needs the subcategory Directory Service Access and an audit entry for both rights on the domain object.')
    .done(ID, 'step-3', 'BOARD · STEP #3', 'Who plus where', 'Two events of the same server, joined by the number of the session.', 'Find the number that both sides share.');

/** Three states of the same two places, from left to right. */
const step4 = () => {
  const b = new Board('dc4', 'Step #4: the two passwords that krbtgt remembers');
  const col = (id: string, x: number, head: string, now: string, before: string, stolenAt: 'now' | 'before' | null, result: string) => {
    b.text(`${id}h`, x, 74, head, 22, '#4338ca')
      .box(`${id}n`, stolenAt === 'now' ? 'attacker' : 'evidence', [x, 112, 330, 74], `current: ${now}`, ['memory', 'Current password', 'krbtgt', { key: now }, 'New tickets are made with this key.'])
      .box(`${id}b`, stolenAt === 'before' ? 'attacker' : 'plain', [x, 204, 330, 74], `before: ${before}`, ['memory', 'Password before', 'krbtgt', { key: before }, 'Tickets with this key are still accepted.'])
      .box(`${id}r`, stolenAt ? 'attacker' : 'evidence', [x, 350, 330, 74], result, ['detect', 'Forged ticket', 'CORP-DC01', { result }, stolenAt ? 'One of the two keys fits, so the ticket is accepted.' : 'No key fits. Event 4769 shows failure code 0x1F.'])
      .link(`${id}b`, `${id}r`, 'forged ticket?', { at: 0.2, tone: stolenAt ? 'attacker' : 'evidence' });
  };
  col('a', 40, 'after the theft', 'stolen key', 'older key', 'now', 'accepted');
  col('b', 510, 'after reset 1', 'new key 1', 'stolen key', 'before', 'still accepted');
  col('c', 980, 'after reset 2', 'new key 2', 'new key 1', null, 'refused, 0x1F');
  return b
    .link('an', 'bn', '06:55:20', { tone: 'evidence' })
    .link('bn', 'cn', '17:29:58', { tone: 'evidence' })
    .box('first', 'gate', [40, 470, 420, 90], 'before all this: remove the\nrights of svc_dirsync', ['api', 'Remove the cause', 'Permission list of the domain', { command: 'dsacls "DC=corp,DC=example" /R CORP\\svc_dirsync' }, 'Otherwise the attacker can ask for the new key as well.'])
    .note([510, 470, 640, 90], 'wait at least 10 hours between the resets,\nso that regular tickets can run out', 'Ten hours are the default maximum lifetime of a ticket. The first change must also have reached all domain controllers.')
    .done(ID, 'step-4', 'BOARD · STEP #4', 'Three states of one account', 'The stolen key moves from the first place to the second, and only then out.', 'Follow the red box from left to right.');
};

/** A search in three memories: a column of places, one hit pattern, one real finding. */
const memory = () =>
  new Board('dcm', 'Memory: the same bytes, but not the same meaning')
    .box('uuid', 'code', [40, 90, 500, 90], '35 42 51 E3 06 4B D1 11\nAB 04 00 C0 4F C2 DC D2', ['memory', 'UUID of drsuapi', '16 bytes as Windows stores them', { text: 'e3514235-4b06-11d1-ab04-00c04fc2dcd2' }, 'The first three parts are stored with the lowest byte first, so the text and the bytes look different.'], 24)
    .box('ls', 'evidence', [780, 70, 530, 74], 'lsass.exe, CORP-DC01: expected', ['memory', 'lsass.exe, PID 712', 'ntdsai.dll', { address: '0x00007FFB3C2A6E40' }, 'A domain controller offers this interface, so the bytes belong here.'])
    .box('mk', 'attacker', [780, 205, 530, 74], 'mimikatz.exe, WKS-ADMIN-07: a clue', ['memory', 'mimikatz.exe, PID 7312', 'Program image', { address: '0x00007FF6A1D84C10' }, 'The program contains the same description in order to call the interface. Normal tools can contain it as well.'])
    .link('uuid', 'ls', 'found in', { at: 0.4, tone: 'evidence' })
    .link('ls', 'mk', 'and also in', { at: 0.2, tone: 'attacker' })
    .box('con', 'attacker', [40, 330, 500, 100], 'conhost.exe, PID 6920\n48 00 61 00 73 00 68 00 = "Hash"', ['memory', 'Screen text of the console', 'conhost.exe', { address: '0x000001E4B7C31A80' }, 'The text of the console window, two bytes per letter. It shows the account and the received key.'])
    .box('res', 'attacker', [780, 330, 530, 100], 'names the copied account:\nkrbtgt', ['detect', 'What the text proves', 'WKS-ADMIN-07', { account: 'krbtgt' }, 'The network traffic is encrypted, so it does not name the account. This text shows the account together with the received key. The command line in Sysmon event 1 names the account too, but not the key.'])
    .link('con', 'res', 'readable', { tone: 'attacker' })
    .note([40, 480, 760, 80], 'the text is there only while the window is open:\nsave the memory before you turn the computer off', 'conhost.exe ends together with the window, and its memory is released.')
    .done(ID, 'memory-forensics', 'BOARD · MEMORY', 'Where the bytes are found', 'One pattern in two programs, and one text that only the workstation has.', 'Ask at every hit: does it belong here?');

export const DCSYNC_TECHNICAL_BOARDS: Partial<Record<Section3DKey, TechnicalBoardDescriptor>> = {
  briefing: briefing(),
  'step-1': step1(),
  'step-2': step2(),
  'step-3': step3(),
  'step-4': step4(),
  'memory-forensics': memory(),
};
