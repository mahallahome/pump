import { DatabaseSync } from 'node:sqlite';
import fs from 'fs';
import worker from './index.js';
const sql = new DatabaseSync(':memory:');
sql.exec(fs.readFileSync('./schema.sql','utf8'));
const mk = (q, args=[]) => ({ bind: (...a) => mk(q, a),
  first: async () => sql.prepare(q).get(...args) ?? null,
  all: async () => ({ results: sql.prepare(q).all(...args) }),
  run: async () => { sql.prepare(q).run(...args); return {}; } });
const DB = { prepare: (q) => mk(q), batch: async (xs) => { for (const x of xs) await x.run(); } };
const env = { DB, ALLOW_ORIGIN: 'http://localhost:8098', VAPID_SUBJECT: 'mailto:mohamedelmasry129129@gmail.com', VAPID_PRIVATE_JWK: fs.readFileSync('/tmp/vapid-test.json','utf8') };
const sub = JSON.parse(fs.readFileSync('/tmp/sub.json','utf8'));
const call = async (path, body, origin='http://localhost:8098') => { const r = await worker.fetch(new Request('https://x'+path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)}), env); return r.status+' '+(await r.text()); };
const p = (n)=>new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(Date.now()+n*1000));
console.log('wrong origin  ->', await call('/v1/sync',{sub},'https://evil.example'));
console.log('bad host      ->', await call('/v1/sync',{sub:{endpoint:'https://evil.example/x',keys:{p256dh:'a',auth:'b'}}}));
console.log('test push     ->', await call('/v1/test',{sub,lang:'ar'}));
const t = p(75);
console.log('sync workout',t,'->', await call('/v1/sync',{sub,tz:'Africa/Cairo',lang:'ar',rules:{workout:{on:true,time:t}},trained:false}));
console.log('rows', JSON.stringify(sql.prepare('SELECT kind,hhmm,next_at,skip_day FROM rules').all()));
console.log('wrong-auth off ->', await call('/v1/off',{sub:{...sub,keys:{...sub.keys,auth:'AAAA'}}}), '| subs left', sql.prepare('SELECT count(*) c FROM subs').get().c);
const until = Date.now()+110000; let fired=false;
while (Date.now()<until) { await worker.scheduled({}, env, {waitUntil:(p)=>p.then?.(()=>{})}); await new Promise(r=>setTimeout(r,1500)); const r=sql.prepare('SELECT last_sent,next_at FROM rules').get(); if(r.last_sent){fired=true;console.log('cron sent at',new Date(r.last_sent*1000).toISOString(),'next reminder',new Date(r.next_at*1000).toLocaleString('en-GB',{timeZone:'Africa/Cairo'}));break;} }
console.log('fired',fired);
