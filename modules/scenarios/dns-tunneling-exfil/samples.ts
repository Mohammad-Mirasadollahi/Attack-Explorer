/**
 * Example names of the scenario. They have the exact layout of dnscat2 0.07 with invented contents.
 * Text, log lines, clips and boards all read them from here, so lengths and entropy values belong to the names shown.
 */
export const DOMAIN = 'cdn-status.example';

/**
 * Layout of an encrypted packet: header 5, signature 6, counter 2 (these 13 bytes are readable), then the encrypted body.
 * The body begins with 4 bytes of sequence numbers. The counter rises by one per packet, and the server counts its answers
 * in the same way. An idle client asks every 1.05 s: 1 s of waiting, checked every 50 ms. The start of the session is packet 0,
 * so the command at 17:05.210 meets packet 977 (0x03d1), and the file leaves in the packets 978 to 1477.
 * On Windows rand() gives at most 0x7fff, so packet numbers and DNS transaction numbers stay below this value.
 * The server does not repeat the packet number of a question. Each answer has its own random number of two bytes.
 */
/** First question of the client: 73 bytes with its public key, 146 hexadecimal characters. */
export const HELLO_NAME = `1d52037c1e00000000352d6c864f72082ed72aabeeb30b788475ab408c28.347f9d74b79df0abd93fddab95ae8449c92615661bdb76ee70b0bce445c2.efbd72b556c9a5587a6af68afb.${DOMAIN}`;
/** Its answer: the public key of the server in the same layout. */
export const HELLO_ANSWER = 'b3e1037c1e0000000070750adcc16f8cb9164bd4fd94a0c3d849b97359d9951cd9047ad226364325e33fff2ed6ec869eb1070307ba5e1b7ba1738b1a5dcd316abe918cc4651f691ad8';
/** Idle question: 17 bytes, 34 characters. Its answer carries the command. */
export const IDLE_NAME = `11c4017c1e9c27ac63166c03d1e314dfd5.${DOMAIN}`;
/** First of the 500 questions with the file: 103 bytes, 206 characters. */
export const DATA_NAME = `3fa9017c1eefe5f5344d9003d26dbe77de465df0969709c5f3847d6ec041.63407df189fd382ebe04a37339ee7ebdfcadc0ca48849f677e94de9ab47d.097a45370e0f9cbbf3aac93a4f9652dcc69d06d76b50cfddbf543d87cae0.86f1441556f9370e5e4643c651.${DOMAIN}`;
/** TXT answer with the encrypted command: 52 bytes, 104 characters. */
export const COMMAND_ANSWER = 'd86a017c1e8de8cd75798a03d14a7022839972eeb8ba57bafa0249f68411fee4f3f34de6566804c333b023934870df6eccb4a513';
/** The first 86 bytes of the file. */
export const FILE_START = 'invoice;supplier;iban;amount_eur\r\n2026-1107;Nordwerk GmbH;XX00 TEST 0000 0001;18450.00';
/** What DATA_NAME contains after decryption: 8 bytes of command header (length, number, type), then the first 78 bytes of the file. */
export const DATA_PLAIN = `\x00\x00\xa7\xf4\x80\x01\x00\x03${FILE_START.slice(0, 78)}`;
/** Name with the same look that belongs to a content delivery network. */
export const CDN_NAME = 'e11290.dspg.akamaiedge.net';

/** Entropy in bits per character: how evenly the characters of a text are spread. */
export function entropy(text: string): number {
  const count = new Map<string, number>();
  for (const c of text) count.set(c, (count.get(c) ?? 0) + 1);
  return [...count.values()].reduce((sum, n) => sum - (n / text.length) * Math.log2(n / text.length), 0);
}

/** The labels in front of the domain, without dots. */
export const dataPart = (name: string): string => name.slice(0, -DOMAIN.length - 1).replaceAll('.', '');
/** Idle question that the policy zone answers, packet 4629 (0x1215) of the session. */
export const BLOCKED_NAME = `677b017c1e4f19a2cc0b5d1215a3e08f26.${DOMAIN}`;
