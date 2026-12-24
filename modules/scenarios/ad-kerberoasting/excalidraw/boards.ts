import type { Section3DKey } from '@/lib/section-3d-registry';
import type { TechnicalBoardDescriptor } from '@/lib/section-excalidraw-registry';
import { Board } from '@/components/excalidraw/board-kit';

const ID = 'ad-kerberoasting';

/** A map: the company on the right, the computer of the attacker on the left, and the ticket that crosses the border. */
const briefing = () =>
  new Board('kbb', 'Kerberoasting: a ticket goes out, a password comes back')
    .box('wks', 'victim', [500, 90, 300, 110], 'WKS-OPS-12\nuser j.miller', ['process', 'WKS-OPS-12', '10.20.14.44, Windows 11', { tool: 'Rubeus.exe, PID 4188', rights: 'ordinary user' }, 'The attacker already works in the session of an ordinary user. More is not needed for the first steps.'])
    .box('dc', 'gate', [1020, 90, 300, 110], 'CORP-DC01\nhands out tickets', ['network', 'CORP-DC01', '10.20.10.10, domain controller', { LDAP: 'port 389', Kerberos: 'port 88' }, 'Checks who is asking. It does not check whether this user needs the service.'])
    .box('rig', 'attacker', [40, 90, 260, 110], 'Attacker computer\nhashcat 13100', ['process', 'Own computer of the attacker', 'Outside the company', { speed: '3,478 million guesses per second', card: 'one RTX 4090' }, 'Tests guesses against the saved ticket. The company sees nothing of this.'])
    .box('sql', 'victim', [500, 300, 300, 110], 'FIN-SQL01\nfinance database', ['network', 'FIN-SQL01', '10.20.30.15', { account: 'svc_sql_prod', rights: 'local administrator' }, 'The account of the database has more rights than it needs. Therefore its password opens the whole server.'])
    .box('siem', 'evidence', [1020, 300, 300, 110], 'SIEM\n4769 and 7045', ['detect', 'Evidence', 'Windows event logs', { 4769: 'ticket with type 0x17', 7045: 'service SqlHealthDiag' }, 'The request for the ticket and the logon are visible. The guessing between them is not.'])
    .note([40, 460, 1100, 60], 'A long random password (gMSA) breaks the chain at the guessing step', 'Everybody may still ask for a ticket. But nobody can guess a password that Windows made and changes every 30 days.')
    .link('wks', 'dc', '1  asks for ticket', { tone: 'code', at: 0.72 })
    .link('dc', 'wks', '2  RC4 ticket', { tone: 'gate', at: 0.3 })
    .link('wks', 'rig', '3  saved file', { tone: 'attacker' })
    .link('wks', 'sql', '4  signs in with the found password', { tone: 'attacker' })
    .link('dc', 'siem', '4769', { tone: 'evidence' })
    .link('sql', 'siem', '7045', { tone: 'evidence' })
    .done(ID, 'briefing', 'BOARD · OVERVIEW', 'The whole way on one page', 'One ticket leaves the domain controller, and the password comes back from outside.', 'Point at a box to read what it does.');

/** A sieve from left to right: many accounts, two conditions, two results. */
const step1 = () =>
  new Board('kb1', 'Step #1: two conditions, two accounts')
    .box('all', 'plain', [40, 84, 280, 330], 'all accounts\n\na.novak\nm.ortiz\nFIN-SQL01$\nsvc_sql_prod\nsvc_backup_adm', ['network', 'Accounts in Active Directory', 'CORP-DC01, LDAP port 389', { readable: 'for every signed-in user' }, 'The directory contains persons, services and computers. All of them can be read with an ordinary account.'])
    .box('c1', 'code', [470, 84, 320, 90], 'user account?\n805306368', ['api', 'samAccountType=805306368', 'First condition of the filter', { removes: 'FIN-SQL01$ and other computers' }, 'Computers also have service names. Their passwords are long and random, so they are not worth the effort.'])
    .box('c2', 'code', [470, 264, 320, 90], 'has a service name?\nservicePrincipalName=*', ['api', 'servicePrincipalName=*', 'Second condition of the filter', { removes: 'a.novak, m.ortiz' }, 'The star means: any value. Ordinary persons have no service name and are left out here.'])
    .box('r1', 'plain', [960, 84, 360, 90], 'FIN-SQL01$\nis a computer, left out', ['network', 'FIN-SQL01$', 'Computer account', { type: 'computer', 'service name': 'yes' }, 'It has a service name, but it is no user account. The filter leaves it out.'])
    .box('r2', 'attacker', [960, 264, 360, 90], 'svc_sql_prod\nsvc_backup_adm (decoy)', ['process', 'The two accounts that are left', 'Answer of the directory', { svc_sql_prod: 'MSSQLSvc/FIN-SQL01.corp.local:1433', svc_backup_adm: 'the service does not exist' }, 'One is a real service account whose password was chosen by a person. The attacker cannot see that the other one is a trap.'])
    .note([470, 424, 690, 90], 'The search needs no special rights and no flaw.\nIt is a normal function of the directory.', 'Therefore this step cannot be forbidden without breaking other programs. It can only be watched.')
    .link('all', 'c1', 'filter', { tone: 'code' })
    .link('c1', 'c2', 'yes', { tone: 'code' })
    .link('c2', 'r2', 'yes', { tone: 'attacker' })
    .link('c1', 'r1', 'no', { tone: 'plain' })
    .done(ID, 'step-1', 'BOARD · STEP #1', 'How two accounts are left over', 'The filter leaves out computers and persons. What remains are service accounts.', 'Follow the list from left to right.');

/** The ticket cut open: a big box with its parts, and the reason for the encryption type below. */
const step2 = () =>
  new Board('kb2', 'Step #2: what is inside the answer')
    .box('tgt', 'plain', [40, 90, 360, 100], 'request\nof j.miller', ['network', 'Service ticket request', 'Kerberos port 88', { service: 'MSSQLSvc/FIN-SQL01.corp.local:1433' }, 'The user proves the sign-in and names the service. No reason is asked for.'])
    .box('tkt', 'attacker', [560, 90, 420, 100], 'ticket for the service\ntype 0x17, RC4', ['memory', 'Protected part of the ticket', 'Encrypted with the key of svc_sql_prod', { content: 'name, groups, session key', key: 'made from the service password' }, 'Only the service should be able to read it. For the attacker it is a test for password guesses.'])
    .box('ses', 'victim', [560, 240, 420, 90], 'session key for the user\ntype 0x12, AES', ['memory', 'Part for the user', 'Encrypted for j.miller', { content: 'session key' }, 'The user needs this part to talk to the service. It is of no use for guessing the service password.'])
    .box('def', 'gate', [40, 380, 360, 110], 'svc_sql_prod has no\nown setting, so the\ndefault 0x27 applies', ['note', 'DefaultDomainSupportedEncTypes', 'KB5021131, November 2022', { '0x27': 'DES, RC4, AES session keys', 'from April 2026': '0x18, AES only' }, 'With this default the ticket uses RC4, although the session key already uses AES.'])
    .box('evt', 'evidence', [1100, 90, 220, 100], 'event 4769\nticket 0x17', ['detect', 'Event 4769', 'Security log of CORP-DC01', { TicketEncryptionType: '0x17', ServiceName: 'svc_sql_prod' }, 'This value tells that the ticket can be guessed quickly.'])
    .box('evs', 'evidence', [1100, 240, 220, 90], 'event 4769\nsession 0x12', ['detect', 'Event 4769, another field', 'Security log of CORP-DC01', { SessionKeyEncryptionType: '0x12' }, 'It stands in the same event. An AES session key does not mean that the ticket uses AES.'])
    .note([560, 400, 610, 90], 'After April 2026 accounts with an explicit\nRC4 setting still get RC4 tickets.', 'KB5073381 changes only the value for accounts without an own setting. An old entry at the account wins over the default.')
    .link('tgt', 'tkt', 'DC answers', { tone: 'gate' })
    .link('def', 'tgt', 'decides the type', { tone: 'gate' })
    .link('tkt', 'evt', 'logged', { tone: 'evidence' })
    .link('ses', 'evs', 'logged', { tone: 'evidence' })
    .done(ID, 'step-2', 'BOARD · STEP #2', 'One answer with two locked parts', 'The part for the service is locked with the password of the service.', 'Compare the two types of encryption.');

/** A loop: four boxes in a square, and the arrow that goes round again. */
const step3 = () =>
  new Board('kb3', 'Step #3: the loop that nobody sees')
    .box('word', 'plain', [40, 90, 330, 100], 'take the next guess\nWinter + 2024 + ! + SQL', ['note', 'Word list with rules', 'words.txt, variants.rule', { idea: 'people build passwords from parts' }, 'The program does not try all combinations. It begins with what people like to use.'])
    .box('key', 'code', [560, 90, 330, 100], 'make the key\nMD4 of the password', ['api', 'RC4 key', 'RFC 4757', { salt: 'none', rounds: '1' }, 'The key is the NT hash of the password. Without salt and repetition this is very quick.'])
    .box('dec', 'code', [560, 310, 330, 100], 'open the ticket\nwith this key', ['api', 'Decrypt the ticket', 'hashcat mode 13100', { input: '$krb5tgs$23$*svc_sql_prod$…' }, 'The saved ticket is all that is needed. No server is asked.'])
    .box('sum', 'gate', [40, 310, 330, 100], 'checksum right?', ['api', 'Checksum of the ticket', 'HMAC-MD5', { wrong: 'next guess', right: 'password found' }, 'The checksum in the ticket shows whether the guess was right.'])
    .box('hit', 'attacker', [40, 490, 330, 60], 'Winter2024!SQL', ['process', 'Found password', 'svc_sql_prod', { 'run time': '6 min 41 s in this example' }, 'With the password itself the attacker can sign in like the service.'])
    .box('log', 'evidence', [1060, 90, 260, 320], 'company logs\n\n4625: none\n\nlocked: none\n\npackets: none', ['detect', 'Nothing to detect', 'CORP-DC01', { 4625: 'no failed logon', policy: 'the lockout rule never applies' }, 'The lockout rule counts failed logons at the domain controller. Here nobody signs in.'])
    .note([560, 480, 600, 70], 'AES makes each round 1,357 times slower.\nA weak password only lasts longer.', '3,478.0 MH/s against 2.5629 MH/s on one RTX 4090. Less than seven minutes become about six days.')
    .link('word', 'key', 'one word', { tone: 'code' })
    .link('key', 'dec', 'use the key', { tone: 'code' })
    .link('dec', 'sum', 'check', { tone: 'gate' })
    .link('sum', 'word', 'no: again', { tone: 'gate' })
    .link('sum', 'hit', 'yes', { tone: 'attacker' })
    .done(ID, 'step-3', 'BOARD · STEP #3', 'A round takes less than a millionth of a second', 'Four small actions in a circle, on a computer that does not belong to the company.', 'Follow the arrows round the square.');

/** Two columns: what an attacker can do with a password, and with a hash only. Below: attack and repair. */
const step4 = () =>
  new Board('kb4', 'Step #4: password or hash?')
    .text('h1', 40, 76, 'This attack: the password is known', 22, '#be123c')
    .box('pw', 'attacker', [40, 110, 280, 80], 'Winter2024!SQL', ['process', 'Password in plain text', 'Found in step 3', { gives: 'all keys, RC4 and AES' }, 'Windows makes every key it needs from the password.'])
    .box('aes', 'code', [520, 110, 300, 80], 'sign-in with an\nAES key, 0x12', ['network', 'Event 4768', 'CORP-DC01', { PreAuthEncryptionType: '0x12' }, 'A normal sign-in. It looks exactly like the real service.'])
    .box('srv', 'victim', [1020, 110, 300, 80], 'FIN-SQL01\nevent 4624, type 3', ['network', 'Network logon', 'SMB port 445, ADMIN$', { from: '10.20.14.44' }, 'The address is the only thing that is wrong.'])
    .text('h2', 40, 226, 'Pass the Hash, a different attack', 22, '#475569')
    .box('nt', 'plain', [40, 260, 280, 80], 'stolen NT hash\npassword unknown', ['memory', 'NT hash', 'Taken from the memory of a computer', { needs: 'administrator rights on that computer' }, 'The attacker has the hash but does not know the password.'])
    .box('ntlm', 'plain', [520, 260, 300, 80], 'NTLM logon with\nthe hash itself', ['network', 'NTLM', 'No AES key possible', { 'MITRE ATT&CK': 'T1550.002' }, 'NTLM accepts a proof that is made with the hash. The password stays unknown.'])
    .box('svc', 'attacker', [1020, 300, 300, 80], 'event 7045\nSqlHealthDiag', ['detect', 'New service', 'System log of FIN-SQL01', { path: 'C:\\Windows\\Temp\\SqlHealthDiag.exe', account: 'LocalSystem' }, 'The attacker has a program running with the highest rights of the server.'])
    .box('fix', 'evidence', [40, 430, 780, 86], 'Repair: gmsa_sql01$, AES only, no administrator rights,\nservice name removed from svc_sql_prod', ['detect', 'What the defenders change', 'Active Directory and FIN-SQL01', { password: 'made by Windows, new every 30 days', server: 'rebuilt' }, 'The old password was known to a stranger, so the old account is disabled.'])
    .note([860, 430, 310, 86], 'A right password is no\nproof of the right person', 'Watch from where a service account signs in. A workstation is the wrong place for it.')
    .link('pw', 'aes', 'makes keys', { tone: 'attacker' })
    .link('aes', 'srv', 'opens ADMIN$', { tone: 'attacker' })
    .link('srv', 'svc', 'installs', { tone: 'attacker' })
    .link('nt', 'ntlm', 'uses directly')
    .done(ID, 'step-4', 'BOARD · STEP #4', 'Why this is not Pass the Hash', 'The attacker knows the password and signs in like everybody else.', 'Compare the upper and the lower row.');

/** The bytes of two tickets, field by field, in three rows. */
const memory = () => {
  const b = new Board('kbm', 'Memory: the byte that names the lock');
  b.text('c1', 330, 76, 'svc_sql_prod, PID 4188', 22, '#be123c').text('c2', 850, 76, 'gmsa_sql01$, PID 5324', 22, '#047857');
  const rows = [
    ['type', 'encryption\ntype', 'A0 03 02 01 17', 'A0 03 02 01 12', '0x17 = RC4', '0x12 = AES-256', 'The field etype. It tells how the protected part is encrypted.'],
    ['kvno', 'key\nversion', 'A1 03 02 01 05', 'A1 03 02 01 01', 'password no. 5', 'first password', 'The field kvno. It grows by one with each change of the password.'],
    ['data', 'encrypted\npart', 'A2 82 04 12 04 82 …', 'A2 82 04 2A 04 82 …', 'guessable', 'not guessable', 'The secret bytes begin after the length. They are what the guessing program tests.'],
  ] as const;
  rows.forEach(([id, name, left, right, l2, r2, why], i) => {
    const y = 112 + i * 118;
    b.box(id, 'plain', [40, y, 180, 84], name, ['memory', name.replace('\n', ' '), 'EncryptedData, RFC 4120', { left, right }, why], 20);
    b.box(`${id}l`, i === 1 ? 'plain' : 'attacker', [330, y, 400, 84], `${left}\n${l2}`, ['memory', 'Ticket for svc_sql_prod', 'Rubeus.exe, PID 4188', { bytes: left }, why]);
    b.box(`${id}r`, i === 1 ? 'plain' : 'evidence', [850, y, 400, 84], `${right}\n${r2}`, ['memory', 'Ticket for gmsa_sql01$', 'powershell.exe, PID 5324', { bytes: right }, why]);
    b.link(id, `${id}l`).link(`${id}l`, `${id}r`);
  });
  return b
    .note([40, 474, 1120, 50], 'AES slows the guessing down. The long random password is what stops it.', 'With AES alone the password Winter2024!SQL would still fall after about six days in this example.')
    .done(ID, 'memory-forensics', 'BOARD · MEMORY', 'Two tickets, field by field', 'The fifth byte tells the type of encryption. The password behind the key tells whether guessing works.', 'Read each row from left to right.');
};

export const AD_KERBEROASTING_TECHNICAL_BOARDS: Partial<Record<Section3DKey, TechnicalBoardDescriptor>> = {
  briefing: briefing(),
  'step-1': step1(),
  'step-2': step2(),
  'step-3': step3(),
  'step-4': step4(),
  'memory-forensics': memory(),
};
