import dgram from 'node:dgram';
import { ROOT } from '../lib.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
// The Luminex way of finding devices (core/netwatch.js): an Art-Net poll per ticked adapter, the reply of a node in another IP range read over
// its IPv6 link-local address (made from the MAC, EUI-64), the search mode (luminex / range), and the Windows Firewall commands.
// The numbers come from a real LumiNode 4 (fw v2.9.1) measured on the user's laptop. Here everything runs on 127.0.0.1 with a stand-in for the
// device check: no real device, no IPv6 route and no Windows. Fails on the old code (no eui64, no per-adapter socket, no mode, no firewall).
export default { name:'discovery: Art-Net per adapter, IPv6 from MAC, search mode, firewall rules', kind:'node', timeout:60000, async run(t){
  const imp = f => import(pathToFileURL(path.join(ROOT, f)).href);
  const nw = await imp('core/netwatch.js'), lh = await imp('core/luminex-http.js'), { buildPollReply } = await imp('core/artnet.js');
  const { eui64, createWatcher } = nw;

  t.ok(typeof eui64 === 'function' && eui64('d0:69:9e:9f:c9:cd') === 'fe80::d269:9eff:fe9f:c9cd', 'EUI-64: the MAC of the measured LumiNode 4 gives its IPv6 link-local address');
  t.ok(typeof eui64 === 'function' && eui64('') === '' && eui64('00:00:00:00:00:00') === '' && eui64('zz:69:9e:9f:c9:cd') === '' && eui64('D0-69-9E-9F-C9-CD') === 'fe80::d269:9eff:fe9f:c9cd', 'EUI-64: an empty or bad MAC gives nothing, dashes and capitals are fine');

  const reply = ({ ip = '2.164.201.205', mac = 'd0:69:9e:9f:c9:cd', shortName = 'LumiNode4', longName = 'LumiNode4', oem = 10716 } = {}) => { const b = buildPollReply({ ip, mac, shortName, longName }); b[20] = oem >> 8; b[21] = oem & 255; return b; };
  const watch = async ({ mode, pkt, identify, zones = ['9'] }) => {
    const seen = [], states = [];
    const w = createWatcher({ mode, getAdapters:async () => [{ name:'lo', label:'x', kind:'ethernet', addresses:[{ address:'127.0.0.1', netmask:'255.0.0.0', prefix:8 }] }], range:'127.0.0.1', zonesOf:() => zones, identify, onSeen:d => seen.push(d), onState:s => states.push(s) });
    w.start(); await new Promise(r => setTimeout(r, 1200));
    const s = dgram.createSocket('udp4'); await new Promise(r => s.send(pkt, 6454, '127.0.0.1', r));
    await new Promise(r => setTimeout(r, 1500)); const st = { ...w.state(), heard:[...(w.state().heard || [])] }; w.stop(); s.close();
    return { seen, st, states };
  };

  // a node in another IP range (laptop 169.254.x / here 127.x, node 2.164.x) answers the poll: read over IPv6 with the zone of the ticked adapter
  const tried = [];
  const a = await watch({ mode:'luminex', pkt:reply(), identify:async ({ ip, v6 }) => { tried.push(v6); return v6 === 'fe80::d269:9eff:fe9f:c9cd%9' ? { ip, v6, kind:'lumi', name:'LumiNode4', longName:'LumiNode4', model:'', version:'v2.9.1', auth:false } : null; } });
  const n = a.seen.find(x => x.ip === '2.164.201.205');
  t.ok(!!n && n.via.includes('artnet') && n.reach === true && n.v6 === 'fe80::d269:9eff:fe9f:c9cd%9' && n.mac === 'd0:69:9e:9f:c9:cd', 'Art-Net reply from another IP range: found, read over the IPv6 address made from its MAC, reachable');
  t.ok(tried.includes('fe80::d269:9eff:fe9f:c9cd%9'), 'the IPv6 address was asked with the zone of the adapter');
  t.ok(a.st.mode === 'luminex' && a.st.heard.includes('lo'), 'the state says the mode and the adapter a Luminex answer came in on');

  // the same node renamed to "ID:24" and not reachable over IPv6: still shown (recognised by its OEM code), as not reachable
  const b = await watch({ mode:'luminex', pkt:reply({ shortName:'ID:24', longName:'ID:24' }), identify:async () => null });
  const m = b.seen.find(x => x.ip === '2.164.201.205');
  t.ok(!!m && m.kind === 'lumi' && m.reach === false && m.name === 'ID:24' && m.mac === 'd0:69:9e:9f:c9:cd', 'a renamed node that cannot be read is still listed (OEM code), with its MAC, as not reachable');

  // IP range only: no Art-Net socket, so the reply is not seen
  const c = await watch({ mode:'range', pkt:reply(), identify:async ({ ip, v6 }) => ({ ip, v6, kind:'lumi', name:'x', longName:'', model:'', version:'', auth:false }) });
  t.ok(!c.seen.some(x => (x.via || []).includes('artnet')) && c.st.mode === 'range' && !c.st.heard.length, 'mode "IP range": the devices are not asked, only the range is scanned');

  // Windows Firewall: the inbound rules for this program (UDP 6454 Art-Net, 5353 mDNS)
  const exe = 'C:\\Users\\Kevin van Setten\\AppData\\Local\\Programs\\lk-veam-tool\\DimCity PatchLab.exe';
  const cmds = typeof lh.firewallCommands === 'function' ? lh.firewallCommands(exe) : [];
  t.ok(cmds.length === 2 && cmds.every(x => x.includes(`program="${exe}"`) && /dir=in action=allow/.test(x) && /protocol=UDP/.test(x) && /profile=any/.test(x)) && /localport=6454/.test(cmds[0]) && /localport=5353/.test(cmds[1]), 'firewall: an inbound UDP rule for 6454 and 5353, for this program, all profiles');
  let bad = false; try { lh.firewallCommands('C:\\x" & del *.* & ".exe'); } catch { bad = true; }
  t.ok(bad, 'firewall: a program path with quotes or & is refused');
  const st = typeof lh.firewallStatus === 'function' ? await lh.firewallStatus(exe, 'linux') : null;
  t.ok(st && st.applies === false, 'firewall: nothing to do outside Windows');
} };
