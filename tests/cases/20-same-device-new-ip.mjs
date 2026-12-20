import http from 'node:http';
import dgram from 'node:dgram';
import { ROOT } from '../lib.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
// An IP address changed by hand (not by PatchLab): the watcher sees the same MAC address at a new address while it still knows the old one.
// It checks the old address at once: no answer = marked gone (the window then makes one entry of the two); still answering = two addresses
// (a node can have one per network group). Two stand-in LumiNode web pages on 127.0.0.5 / 127.0.0.6 (port 80), no real device.
// Fails on the old code: the old address stayed (and with an IPv6 address the heartbeat kept it alive for good).
// Also in another IP range (the user's laptop has no address, 169.254.x; the node changed from 2.164.201.205 to 2.164.201.99 on its display):
// the old address cannot be asked, so the device is asked over IPv6 which addresses it has now (a stand-in for GET /api/network_config).
// Failed on 0.24.1 (only the own subnet was checked).
export default { name:'same device at a new IP (changed by hand): old address taken out at once (own subnet and another range), two live addresses stay', kind:'node', timeout:60000, async run(t){
  const { createWatcher, addressesIn } = await import(pathToFileURL(path.join(ROOT, 'core/netwatch.js')).href);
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

  // another IP range: the new address comes in with an Art-Net reply (MAC → IPv6), the old one is known from before
  const { buildPollReply } = await import(pathToFileURL(path.join(ROOT, 'core/artnet.js')).href);
  t.ok(typeof addressesIn === 'function' && JSON.stringify(addressesIn({ groups:[{ id:1, name:'Management', vid:1, addresses:[{ ip:'2.164.201.99/8', mode:'static' }] }, { id:2, addresses:[{ ip:'10.0.0.4/24' }] }] })) === '["2.164.201.99","10.0.0.4"]', 'the addresses a LumiNode reports in /api/network_config are read');
  const far = async addressesOf => {
    const seen = [], gone = [], asked = [];
    const w = createWatcher({ mode:'luminex', getAdapters:async () => [{ name:'lo', label:'x', kind:'ethernet', addresses:[{ address:'127.0.0.1', netmask:'255.0.0.0', prefix:8 }] }], range:'127.0.0.1',
      seed:[{ ip:'2.164.201.205', kind:'lumi', name:'LumiNode4', mac:MAC, v6:'fe80::d269:9eff:fe9f:c9cd%9', via:['mdns'] }], zonesOf:() => ['9'],
      identify:async ({ ip, v6 }) => (/%9$/.test(v6) ? { ip, v6, kind:'lumi', name:'LumiNode4', longName:'', model:'', mac:MAC, version:'v2.9.1', auth:false } : null),
      addressesOf:async q => { asked.push(q); return addressesOf(q); }, onSeen:d => seen.push(d), onGone:ip => gone.push(ip) });
    w.start(); await new Promise(r => setTimeout(r, 1200));
    const s = dgram.createSocket('udp4'); await new Promise(r => s.send(buildPollReply({ ip:'2.164.201.99', mac:MAC, shortName:'LumiNode4', longName:'LumiNode4' }), 6454, '127.0.0.1', r));
    await new Promise(r => setTimeout(r, 1500)); const known = w.state().found; w.stop(); s.close();
    return { seen, gone, asked, known };
  };
  const c = await far(async () => ['2.164.201.99']);
  t.ok(c.seen.some(d => d.ip === '2.164.201.99') && c.gone.includes('2.164.201.205') && c.known === 1 && c.asked.some(q => /^fe80::d269:9eff:fe9f:c9cd%9$/.test(q.v6 || '')), 'another range, the device says it only has the new address (asked over IPv6): the old one is taken out, one device left');
  const d = await far(async () => ['2.164.201.99', '2.164.201.205']);
  t.ok(d.seen.some(x => x.ip === '2.164.201.99') && !d.gone.includes('2.164.201.205') && d.known === 2, 'another range, the device still has the old address too (two network groups): both stay');
  const e = await far(async () => { throw new Error('404'); });
  t.ok(e.gone.includes('2.164.201.205') && e.known === 1, 'another range, the device cannot be asked: the newest address it reported wins');
} };
