import http from 'node:http';
import { ROOT } from '../lib.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
// An IP address changed by hand (not by PatchLab): the watcher sees the same MAC address at a new address while it still knows the old one.
// It checks the old address at once: no answer = marked gone (the window then makes one entry of the two); still answering = two addresses
// (a node can have one per network group). Two stand-in LumiNode web pages on 127.0.0.5 / 127.0.0.6 (port 80), no real device.
// Fails on the old code: the old address stayed (and with an IPv6 address the heartbeat kept it alive for good).
export default { name:'same device at a new IP (changed by hand): old address marked gone at once, two live addresses stay', kind:'node', timeout:60000, async run(t){
  const { createWatcher } = await import(pathToFileURL(path.join(ROOT, 'core/netwatch.js')).href);
  const MAC = 'd0:69:9e:9f:c9:cd';
  const node = ip => new Promise((res, rej) => { const s = http.createServer((q, r) => { r.setHeader('content-type', 'application/json'); r.end(JSON.stringify(q.url === '/api/software/version' ? { current:'v2.9.1' } : q.url === '/api/deviceinfo' ? { short_name:'LumiNode4', long_name:'LumiNode4', mac_address:MAC, serial:'LUM071011159' } : {})); }); s.once('error', rej); s.listen(80, ip, () => res(s)); });
  const run = async liveOld => {
    const servers = [await node('127.0.0.6')]; if(liveOld) servers.push(await node('127.0.0.5'));
    const seen = [], gone = [];
    const w = createWatcher({ mode:'range', range:'127.0.0.6', getAdapters:async () => [{ name:'lo', label:'x', kind:'ethernet', addresses:[{ address:'127.0.0.1', netmask:'255.0.0.0', prefix:8 }] }],
      seed:[{ ip:'127.0.0.5', kind:'lumi', name:'LumiNode4', mac:MAC.toUpperCase(), v6:'fe80::d269:9eff:fe9f:c9cd%1', via:['sweep'] }], onSeen:d => seen.push(d), onGone:ip => gone.push(ip) });
    w.start(); await new Promise(r => setTimeout(r, 3000)); w.stop(); for(const s of servers) s.close();
    return { seen, gone };
  };
  let a;
  try { a = await run(false); } catch(e){ t.ok(false, `could not start the stand-in devices on port 80: ${e.message}`); return; }
  t.ok(a.seen.some(d => d.ip === '127.0.0.6' && d.mac === MAC), 'the device is found at its new address');
  t.ok(a.gone.includes('127.0.0.5'), 'the old address no longer answers: marked gone at once (within 3 s, not after the heartbeat), so the window merges the two');
  const b = await run(true);
  t.ok(b.seen.some(d => d.ip === '127.0.0.6') && !b.gone.includes('127.0.0.5'), 'the old address still answers: both stay (a node with an address in two network groups)');
} };
