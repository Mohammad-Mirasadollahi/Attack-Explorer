import type { Section3DKey } from '@/lib/section-3d-registry';
import type { TechnicalBoardDescriptor } from '@/lib/section-excalidraw-registry';
import { Board } from '@/components/excalidraw/board-kit';

const ID = 'dns-tunneling-exfil';

/** A line from the workstation to the attacker, the way back below it, evidence and repair at the bottom. */
const briefing = () =>
  new Board('dtb', 'DNS tunneling: the question is the parcel')
    .box('client', 'attacker', [40, 100, 290, 110], 'dnscat2.exe\nWKSTN-FIN-14', ['process', 'dnscat2.exe, PID 6120', 'WKSTN-FIN-14, 10.10.44.14', { version: '0.07', domain: 'cdn-status.example' }, 'Writes data into the front part of a name and asks the company resolver for this name.'])
    .box('res', 'victim', [520, 100, 300, 110], 'DNS-INT-01\ncompany resolver', ['network', 'DNS-INT-01', 'BIND 9.18, 10.10.2.53', { serves: 'every computer', asks: 'name servers on the internet' }, 'Does its normal work. It has no stored answer for a new name, so it asks outside.'])
    .box('ns', 'attacker', [1030, 100, 290, 110], 'name server\n198.51.100.77', ['network', 'Name server of the attacker', 'Internet', { 'responsible for': 'cdn-status.example' }, 'Receives every question for its domain, decrypts the labels and answers.'])
    .box('txt', 'code', [1030, 290, 290, 86], 'TXT answer\nwith a command', ['network', 'TXT record', 'DNS answer', { content: 'hexadecimal text', TTL: '60 seconds' }, 'TXT records contain free text. The tool puts its encrypted commands there.'])
    .box('file', 'victim', [40, 290, 290, 86], 'payments-q4.csv\n42,992 bytes', ['memory', 'File that leaves', 'C:\\Finance', { questions: '500', 'per question': '86 bytes' }, 'The client loads the file into memory and sends it piece by piece in new names.'])
    .box('zeek', 'evidence', [520, 440, 300, 86], 'Zeek dns.log\n500 long names', ['detect', 'Network evidence', 'Sensor in front of the resolver', { length: '228 characters', type: 'TXT' }, 'Counts different names per computer and domain. This works although the content is encrypted.'])
    .note([40, 440, 420, 86], 'No packet runs directly\nbetween the two red boxes', 'A firewall rule that blocks the workstation does not help, because the resolver does the transport.')
    .box('rpz', 'gate', [880, 440, 290, 86], 'policy zone\nrefuses the domain', ['detect', 'Response policy zone', 'DNS-INT-01', { answer: 'NXDOMAIN' }, 'The resolver says that the name does not exist and does not ask outside.'])
    .link('client', 'res', '1  long name', { tone: 'attacker' })
    .link('res', 'ns', '2  passes on', { tone: 'attacker' })
    .link('ns', 'txt', '3  answers', { tone: 'attacker' })
    .link('txt', 'file', '4  the answer returns through the resolver: DOWNLOAD', { tone: 'code' })
    .link('file', 'client', '5  500 pieces', { tone: 'attacker' })
    .done(ID, 'briefing', 'BOARD · OVERVIEW', 'The whole way on one page', 'Data goes out in names, commands come back in TXT answers, and the resolver carries both.', 'Follow the numbers 1 to 5.');

/** A name taken apart: one long row of labels with the calculation below. */
const step1 = () => {
  const b = new Board('dt1', 'Step #1: anatomy of a name with 228 characters');
  const labels = [['l1', 60, '3fa9017c1eefe5…'], ['l2', 60, '63407df189fd38…'], ['l3', 60, '097a45370e0f9c…'], ['l4', 26, '86f1441556f9…']] as const;
  labels.forEach(([id, n, text], i) =>
    b.box(id, 'code', [40 + i * 250, 100, 235, 90], `${text}\n${n} characters`, ['network', `Label ${i + 1}`, 'Name of the question', { length: String(n), limit: '63 octets' }, i ? 'Encrypted bytes, two hexadecimal characters for each byte.' : 'The first 26 characters are 13 readable bytes: packet number, type, session number, signature and counter.']));
  return b
    .box('dom', 'attacker', [1040, 100, 280, 90], 'cdn-status.example\n18 characters', ['network', 'Domain of the attacker', 'End of the name', { 'name server': '198.51.100.77' }, 'The end of a name decides which name server receives the question.'])
    .box('sum', 'plain', [147, 270, 520, 90], '206 characters = 103 bytes\n17 bytes overhead + 86 bytes of data', ['memory', 'Calculation', 'dnscat2 0.07', { header: '5 bytes', 'signature and counter': '8 bytes', 'sequence numbers': '4 bytes', data: '86 bytes' }, 'Hexadecimal text needs two characters per byte, so half of the space is lost.'])
    .box('lim', 'gate', [860, 270, 460, 90], '206 + 4 dots + 18 = 228 characters\nlimit for a name: 255 octets', ['note', 'RFC 1035, section 2.3.4', 'IETF', { label: '63 octets or less', name: '255 octets or less' }, 'On the wire this name has 230 octets, because each label has a length octet and the name ends with a zero.'])
    .note([40, 430, 640, 90], 'The first question is shorter: 73 bytes\nwith the public key make 167 characters', 'Both sides exchange public keys first. From then on only the first 13 bytes of a packet are readable: header 5, signature 6 and counter 2. The rest is encrypted.')
    .box('find', 'evidence', [860, 430, 460, 90], 'typical: labels with exactly\n60 hexadecimal characters', ['detect', 'What to search for', 'Zeek dns.log, field query', { pattern: '[0-9a-f]{60}' }, 'This pattern fits dnscat2. Other tools use other alphabets and lengths.'])
    .link('l2', 'sum', 'count all four', { tone: 'code' })
    .link('sum', 'lim', 'add the domain', { tone: 'attacker' })
    .done(ID, 'step-1', 'BOARD · STEP #1', 'How data fits into a name', 'Four labels carry the data. The domain at the end leads the question to the attacker.', 'Read the top row from left to right.');
};

/** One column per program. Both lead to the resolver in the middle, and the evidence is in the bottom row. */
const step2 = () =>
  new Board('dt2', 'Step #2: the same resolver, two ways to it')
    .text('h1', 40, 70, 'normal program', 22, '#0369a1')
    .text('h2', 980, 70, 'tunnel client', 22, '#be123c')
    .box('out', 'victim', [40, 104, 300, 80], 'OUTLOOK.EXE\nPID 7764', ['process', 'OUTLOOK.EXE', 'WKSTN-FIN-14', { asks: 'mail.corp.example' }, 'Leaves the DNS work to Windows, like most programs.'])
    .box('dll', 'code', [40, 240, 300, 80], 'dnsapi.dll\nDnsQuery', ['api', 'DnsQuery', 'dnsapi.dll', { 'feeds': 'Sysmon event 22' }, 'Windows function that asks the resolver. The data for event 22 comes from here.'])
    .box('e22', 'evidence', [40, 390, 300, 80], 'event 22\nname + process', ['detect', 'Sysmon event 22', 'Host log', { QueryName: 'mail.corp.example', Image: 'OUTLOOK.EXE' }, 'Records names that programs ask through Windows, also failed ones and ones from the cache.'])
    .box('tun', 'attacker', [980, 104, 300, 80], 'dnscat2.exe\nPID 6120', ['process', 'dnscat2.exe', 'WKSTN-FIN-14', { calls: 'sendto()' }, 'Builds the DNS packet itself. It only reads the address of the resolver from Windows.'])
    .box('sock', 'attacker', [980, 240, 300, 80], 'own UDP socket\nport 53412', ['api', 'UDP socket', 'dnscat2.exe', { target: '10.10.2.53:53' }, 'The finished packet goes straight to the resolver. No Windows DNS function sees the name.'])
    .box('e3', 'evidence', [980, 390, 300, 80], 'event 3\nprocess, no name', ['detect', 'Sysmon event 3', 'Host log', { ProcessId: '6120', DestinationPort: '53' }, 'Names the process and the port. It is disabled by default and does not contain the name.'])
    .box('res', 'victim', [500, 240, 320, 80], 'DNS-INT-01\nport 53', ['network', 'DNS-INT-01', '10.10.2.53', { log: 'Zeek dns.log in front of it' }, 'Both ways end here. This is why the network log is complete and event 22 is not.'])
    .box('zeek', 'evidence', [500, 390, 320, 80], 'Zeek dns.log\nboth names', ['detect', 'Zeek dns.log', 'Sensor in front of the resolver', { 'id.orig_h': '10.10.44.14' }, 'Contains the names of both programs, but not which program asked.'])
    .note([40, 500, 1130, 50], 'No event 22 does not mean: no question', 'Compare the names in dns.log with event 22 of the same computer. The difference leads to programs with their own DNS code.')
    .link('out', 'dll', 'asks Windows', { tone: 'victim' })
    .link('dll', 'e22', 'recorded', { tone: 'evidence' })
    .link('dll', 'res', 'question', { tone: 'victim' })
    .link('tun', 'sock', 'builds a packet', { tone: 'attacker' })
    .link('sock', 'e3', 'recorded', { tone: 'evidence' })
    .link('res', 'zeek', 'recorded', { tone: 'evidence' })
    .link('sock', 'res', 'question', { tone: 'attacker' })
    .done(ID, 'step-2', 'BOARD · STEP #2', 'Why event 22 misses the tunnel', 'Event 22 is recorded inside Windows functions. The client does not use them.', 'Compare the left and the right column. Both end at the resolver in the middle.');

/** Numbers on the left, honest look-alikes on the right, the rule between them. */
const step3 = () =>
  new Board('dt3', 'Step #3: one name says little, 500 names say a lot')
    .box('cmd', 'attacker', [40, 84, 380, 86], 'TXT answer, 104 characters\nDOWNLOAD payments-q4.csv', ['network', 'Command in a TXT record', '198.51.100.77', { size: '52 bytes', idle: '34 characters' }, 'The answer is longer than usual, because it contains a path. The content is encrypted.'])
    .box('calc', 'code', [40, 250, 380, 100], '42,992 + 8 = 43,000 bytes\n÷ 86 = 500 questions', ['memory', 'Size of the transfer', 'dnscat2 0.07', { time: 'about 24 s', 'round trip': '48 ms' }, 'Each answer releases the next question, so the client does not wait a second between them.'])
    .box('sig', 'evidence', [560, 250, 320, 130], 'count per computer\nand domain: names,\nlength, record type,\nvolume', ['detect', 'Four signs together', 'SIEM, from Zeek dns.log', { window: '15 minutes', limit: '200 names' }, 'No sign is enough alone. The combination on one computer is what counts.'], 21)
    .box('cdn', 'plain', [560, 74, 320, 110], 'delivery network\ne11290.dspg.\nakamaiedge.net', ['network', 'Content delivery network', 'False alarm', { reason: 'many unusual names' }, 'Large websites are reached through names that look random. Put known networks on a list of exceptions.'], 20)
    .box('rep', 'plain', [1000, 250, 320, 100], 'reputation lookup\nof a security product', ['network', 'Lookup in a reputation list', 'False alarm', { reason: 'a new name for each check' }, 'Some services answer by DNS whether an address or domain is known to be bad. Each check is a new name.'], 20)
    .note([40, 440, 470, 90], 'Entropy is a weak sign: tunnel 3.90,\ndelivery network 3.80 bits per character', 'Hexadecimal text cannot exceed 4 bits per character. Both values are calculated from the names shown in this scenario.')
    .box('hit', 'attacker', [530, 440, 400, 90], '10.10.44.14: 1336 names\n500 of them over 150 characters', ['detect', 'Result of the rule', 'cdn-status.example, TXT', { window: '09:30 to 09:45 UTC' }, 'The other 836 names are short idle questions, one per second.'])
    .link('cmd', 'calc', 'the client obeys', { tone: 'attacker' })
    .link('calc', 'sig', 'dns.log', { tone: 'evidence' })
    .link('cdn', 'sig', 'similar', { tone: 'plain' })
    .link('rep', 'sig', 'similar', { tone: 'plain' })
    .link('sig', 'hit', 'reports', { tone: 'evidence' })
    .done(ID, 'step-3', 'BOARD · STEP #3', 'What the count shows', 'The tunnel is found by its amount and form. Honest services look similar, so exceptions are needed.', 'Start with the green box in the middle.');

/** Steps of the responders from left to right on two levels. */
const step4 = () =>
  new Board('dt4', 'Step #4: close the way in the right order')
    .box('mem', 'evidence', [40, 90, 260, 100], '1  save memory\nof PID 6120', ['memory', 'Memory image', 'WKSTN-FIN-14', { contains: 'plain file and session keys' }, 'First, because the client ends its session after more than 20 questions without a valid answer and clears its buffers.'])
    .box('zone', 'gate', [380, 90, 400, 100], '2  cdn-status.example CNAME .\n*.cdn-status.example CNAME .', ['api', 'Response policy zone', 'rpz.corp.example on DNS-INT-01', { 'CNAME .': 'NXDOMAIN' }, 'The first entry covers the domain itself, the second one all names below it.'], 20)
    .box('opt', 'gate', [860, 90, 460, 100], '3  qname-wait-recurse no', ['api', 'Option of response-policy', 'BIND 9.18', { default: 'yes: ask outside first' }, 'With the default the question still reaches the attacker, and the data in the name is lost.'])
    .box('fw', 'victim', [40, 270, 360, 100], '4  FW-EDGE-01: port 53 only\nfor DNS-INT-01, 853 closed', ['network', 'Firewall rule', 'FW-EDGE-01', { log: 'DNS-DENY' }, 'Without this rule a client could ask a server on the internet directly.'], 20)
    .box('doh', 'victim', [480, 270, 360, 100], '5  browsers: DNS over HTTPS\nswitched off by policy', ['note', 'DNS over HTTPS', 'Group policy', { port: '443, like any website' }, 'This traffic looks like normal web traffic, so a port rule does not stop it.'], 20)
    .box('host', 'attacker', [920, 270, 400, 100], '6  isolate and rebuild\nWKSTN-FIN-14', ['process', 'Affected computer', 'WKSTN-FIN-14', { process: 'dnscat2.exe, PID 6120' }, 'The policy zone stops the names and not the program. Change the passwords that were used on this computer.'])
    .note([40, 440, 540, 90], 'Proof: Zeek at the internet link shows\nno more questions for this domain', 'An NXDOMAIN at the client is not enough as proof. With the wrong option the client gets the same answer.')
    .box('log', 'evidence', [650, 440, 520, 90], 'rpz log: 10.10.44.14, NXDOMAIN rewrite\n677b017c1e….cdn-status.example', ['detect', 'BIND log, category rpz', 'DNS-INT-01', { shows: 'client address and full name' }, 'Each hit names a computer on which a tunnel client may still be running.'], 20)
    .link('mem', 'zone', 'then', { tone: 'evidence' })
    .link('zone', 'opt', 'with', { tone: 'gate' })
    .link('fw', 'doh', 'and', { tone: 'victim' })
    .link('doh', 'host', 'then', { tone: 'victim' })
    .done(ID, 'step-4', 'BOARD · STEP #4', 'Six actions and their order', 'Save the evidence, refuse the domain before asking outside, and close the ways around the resolver.', 'Follow the numbers 1 to 6.');

/** The record passes the key and becomes readable. The buffer from the memory confirms it from below. */
const memory = () =>
  new Board('dtm', 'Memory: what the network record cannot show')
    .box('rec', 'attacker', [40, 90, 380, 130], 'recorded name\n3fa9017c1eefe5f5…\nencrypted', ['network', 'Record of the question', 'Zeek dns.log', { length: '228 characters' }, 'The first 13 bytes are readable: header, signature and the counter that is needed for decryption. The rest needs the key.'])
    .box('key', 'code', [540, 90, 290, 130], 'encryptor_t\nmy_write_key\n32 bytes', ['memory', 'Session keys', 'Heap of PID 6120', { address: '0x00000000028F3C60', 'first bytes': 'B1 4E 07 9C' }, 'Both sides calculate the keys from their key exchange. They are never written to the disk.'])
    .box('same', 'evidence', [940, 90, 380, 130], 'decrypted name\ninvoice;supplier;iban;…\n86 bytes', ['detect', 'Proof', 'Comparison', { method: 'Salsa20 with my_write_key and the counter of the packet' }, 'The first 8 bytes are the command header, then the file begins. The match connects this process, this file and this network record.'])
    .box('buf', 'evidence', [940, 300, 380, 110], 'outgoing_buffer\ninvoice;supplier;iban;…\nplain, whole file', ['memory', 'outgoing_buffer', 'Heap of PID 6120', { address: '0x000000000295A048', bytes: '69 6E 76 6F 69 63 65 3B' }, 'The client loads the whole file at once. Reading only moves a position, so sent pieces stay until the session ends.'])
    .box('need', 'plain', [40, 300, 790, 110], 'The record alone stays unreadable. The memory alone\ndoes not prove that the whole file left.', ['detect', 'Why both are needed', 'Two sources', { memory: 'content and key', network: 'time, size and number of questions' }, 'The key joins the two sources. This is why the memory is saved first.'])
    .note([40, 450, 1130, 76], 'Save the memory before the domain is blocked: the keys disappear with the process', 'The client clears its buffers when a session ends. After that only the encrypted record remains.')
    .link('rec', 'key', 'input', { tone: 'attacker' })
    .link('key', 'same', 'decrypts', { tone: 'code' })
    .link('buf', 'same', 'same bytes', { tone: 'evidence' })
    .done(ID, 'memory-forensics', 'BOARD · MEMORY', 'Three pieces, one proof', 'Plain text and keys exist only in the process. The record exists only in the network log.', 'Read the top row from left to right, then compare with the box below.');

export const DNS_TUNNEL_TECHNICAL_BOARDS: Partial<Record<Section3DKey, TechnicalBoardDescriptor>> = {
  briefing: briefing(),
  'step-1': step1(),
  'step-2': step2(),
  'step-3': step3(),
  'step-4': step4(),
  'memory-forensics': memory(),
};
