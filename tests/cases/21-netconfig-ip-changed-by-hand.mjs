import { openDemo, discover } from '../lib.mjs';
// Network config, the list side of an IP address changed by hand: a scan finds the device (same MAC) at a new address and the entry moves there
// with its link to the plan and what was changed; while listening, the old entry is merged when it goes offline, also while the new entry is
// still being read (that read used to wipe the edits that came over). Simulated devices only.
export default { name:'device list: IP changed by hand keeps the entry (scan) and the edits (merge during a read)', timeout:200000, async run(t){
  const { page } = t; await openDemo(t); await discover(t);
  const r = await page.evaluate(async () => {
    const NC = window.NetConfig, C = NC.state, out = {};
    const d = [...C.dev.values()].find(x => x.kind === 'lumi' && x.link), oldIp = d.ip, link = d.link;
    d.mac = 'aa:bb:cc:00:11:22'; d.E.set(0, { name:'keep me' }); C.open.add(oldIp);
    // a scan starts a new list (old = what was there)
    const old = new Map(C.dev); C.dev = new Map();
    NC.addFound({ ip:'10.66.66.6', kind:'lumi', name:'ID:01', mac:'AA:BB:CC:00:11:22', via:['sweep'], reach:true }, old);
    const n = C.dev.get('10.66.66.6');
    out.scan = n === d && d.ip === '10.66.66.6' && d.link === link && d.E.get(0)?.name === 'keep me' && C.open.has('10.66.66.6') && !C.open.has(oldIp) && !old.has(oldIp);
    for(const [ip, x] of old) if(!C.dev.has(ip)) C.dev.set(ip, x);
    for(let i = 0; i < 50 && d.busy; i++) await new Promise(res => setTimeout(res, 100));          // the moved entry is read at its new address first
    // listening: the same device comes up at another address and is still being read when the old entry goes offline
    NC.addSeen({ ip:'10.66.66.7', kind:'lumi', name:'ID:01', mac:'AA:BB:CC:00:11:22', via:['mdns'], reach:true });
    const nw = C.dev.get('10.66.66.7'); nw.busy = true; nw.E = new Map();
    NC.markGone('10.66.66.6');
    out.why = JSON.stringify({ oldThere:C.dev.has('10.66.66.6'), link:nw.link === link, e:nw.E.get(0)?.name, keep:nw.keepEdits, dBusy:d.busy });
    out.merge = !C.dev.has('10.66.66.6') && nw.link === link && nw.E.get(0)?.name === 'keep me' && nw.keepEdits === true;
    nw.busy = false; return out;
  });
  t.ok(r.scan, 'scan: the same MAC at a new address takes over the entry (link, edits, open card), not a new device');
  if(!r.merge) console.log('      ' + r.why);
  t.ok(r.merge, 'listening: the old entry goes offline while the new one is being read: one entry, link and edits kept, the running read keeps them');
} };
