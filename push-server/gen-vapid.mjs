// node gen-vapid.mjs  -> writes vapid-private.jwk.json (SECRET, never commit) and prints only the public key.
import fs from 'fs';
import { publicKeyOf } from './webpush.js';
const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']);
const jwk = await crypto.subtle.exportKey('jwk', k.privateKey);
fs.writeFileSync('vapid-private.jwk.json', JSON.stringify(jwk), { mode: 0o600 });
console.log('public key:', publicKeyOf(jwk));
