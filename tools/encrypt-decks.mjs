// Builds the password-protected Decks page data (public/vault/).
// Only encrypted files are written, so nothing readable ends up in the repo.
//
//   New content:      DECKS_PASSWORD=... node tools/encrypt-decks.mjs decks.json
//     decks.json = [{ "title": "...", "dir": "/abs/path/to/slide/jpgs" }, ...]
//     (slides are read in file-name order; keep the source folders outside the repo)
//   Add decks:        DECKS_PASSWORD=... node tools/encrypt-decks.mjs --add more.json
//     (same format as decks.json; an optional "at": n inserts that deck at position n, counting from 0)
//   Reorder decks:    DECKS_PASSWORD=... node tools/encrypt-decks.mjs --order 1,2,0,...
//     (current positions, counting from 0, in the new order; positions left out keep their order at the end)
//   Change password:  OLD_PASSWORD=... DECKS_PASSWORD=... node tools/encrypt-decks.mjs --rekey
//
// Scheme: one random AES-256-GCM key encrypts every slide and the manifest;
// that key is itself encrypted with a key derived from the password (PBKDF2-SHA256),
// stored in public/vault/lock.json. The browser reverses this in /decks.
import { webcrypto as wc } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'public/vault';
const ITER = 600000;
const b64 = (u8) => Buffer.from(u8).toString('base64');
const unb64 = (s) => new Uint8Array(Buffer.from(s, 'base64'));
const rand = (n) => wc.getRandomValues(new Uint8Array(n));

async function passKey(password, salt) {
  const base = await wc.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return wc.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function seal(key, data) {
  const iv = rand(12);
  const ct = new Uint8Array(await wc.subtle.encrypt({ name: 'AES-GCM', iv }, key, data));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return out;
}
async function writeLock(password, rawKey) {
  const salt = rand(16);
  const wrapped = await seal(await passKey(password, salt), rawKey);
  writeFileSync(join(OUT, 'lock.json'), JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), key: b64(wrapped) }) + '\n');
}
function jpegSize(buf) {
  for (let i = 2; i < buf.length;) {
    const m = buf[i + 1], len = buf.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
    i += 2 + len;
  }
  return [16, 9];
}

const pw = process.env.DECKS_PASSWORD;
if (!pw) throw new Error('Set DECKS_PASSWORD');

async function unlock(password) {
  const lock = JSON.parse(readFileSync(join(OUT, 'lock.json'), 'utf8'));
  const blob = unb64(lock.key);
  return new Uint8Array(await wc.subtle.decrypt({ name: 'AES-GCM', iv: blob.slice(0, 12) }, await passKey(password, unb64(lock.salt)), blob.slice(12)));
}
async function encryptDeck(key, d, n) {
  const pages = [];
  for (const f of readdirSync(d.dir).filter((x) => /\.jpe?g$/i.test(x)).sort()) {
    const buf = readFileSync(join(d.dir, f));
    const [w, h] = jpegSize(buf);
    const name = `${String(++n.i).padStart(3, '0')}.bin`;
    writeFileSync(join(OUT, name), await seal(key, buf));
    pages.push([name, w, h]);
  }
  return { title: d.title, pages };
}

if (process.argv[2] === '--rekey') {
  await writeLock(pw, await unlock(process.env.OLD_PASSWORD || ''));
  console.log('Password changed.');
} else if (process.argv[2] === '--order') {
  const key = await wc.subtle.importKey('raw', await unlock(pw), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const mb = new Uint8Array(readFileSync(join(OUT, 'manifest.bin')));
  const manifest = JSON.parse(new TextDecoder().decode(await wc.subtle.decrypt({ name: 'AES-GCM', iv: mb.slice(0, 12) }, key, mb.slice(12))));
  const order = process.argv[3].split(',').map(Number);
  const next = [...order.map((i) => manifest[i]), ...manifest.filter((_, i) => !order.includes(i))];
  writeFileSync(join(OUT, 'manifest.bin'), await seal(key, new TextEncoder().encode(JSON.stringify(next))));
  console.log(next.map((d) => d.title).join(' | '));
} else if (process.argv[2] === '--add') {
  const raw = await unlock(pw);
  const key = await wc.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
  const mb = new Uint8Array(readFileSync(join(OUT, 'manifest.bin')));
  const manifest = JSON.parse(new TextDecoder().decode(await wc.subtle.decrypt({ name: 'AES-GCM', iv: mb.slice(0, 12) }, key, mb.slice(12))));
  const n = { i: Math.max(0, ...readdirSync(OUT).filter((f) => /^\d+\.bin$/.test(f)).map((f) => parseInt(f, 10))) };
  for (const d of JSON.parse(readFileSync(process.argv[3], 'utf8'))) {
    const deck = await encryptDeck(key, d, n);
    if (Number.isInteger(d.at)) manifest.splice(d.at, 0, deck); else manifest.push(deck);
  }
  writeFileSync(join(OUT, 'manifest.bin'), await seal(key, new TextEncoder().encode(JSON.stringify(manifest))));
  console.log(`Now ${manifest.length} decks: ${manifest.map((d) => d.title).join(' | ')}`);
} else {
  const decks = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
  const raw = rand(32);
  const key = await wc.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt']);
  const manifest = [];
  const n = { i: 0 };
  for (const d of decks) manifest.push(await encryptDeck(key, d, n));
  writeFileSync(join(OUT, 'manifest.bin'), await seal(key, new TextEncoder().encode(JSON.stringify(manifest))));
  await writeLock(pw, raw);
  console.log(`Encrypted ${n.i} slides in ${decks.length} decks.`);
}
