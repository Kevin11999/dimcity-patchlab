import dgram from 'node:dgram';
import { ROOT } from '../lib.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
// The Luminex way of finding devices (core/netwatch.js): an Art-Net poll per ticked adapter, the reply of a node in another IP range read over
// its IPv6 link-local address (made from the MAC, EUI-64), the search mode (luminex / range), and the Windows Firewall commands.
// The numbers come from a real LumiNode 4 (fw v2.9.1) measured on the user's laptop. Here everything runs on 127.0.0.1 with a stand-in for the
// device check: no real device, no IPv6 route and no Windows. Fails on the old code (no eui64, no per-adapter socket, no mode, no firewall).
// mDNS over IPv6 (ff02::fb from the adapter's fe80:: address: the only answer that reached a plain program on the measured laptop): the
// choice of the address per adapter is checked as a function; the question / answer itself runs over 127.0.0.1 (no IPv6 in this container).
export default { name:'discovery: Art-Net per adapter, IPv6 from MAC, mDNS over IPv6, search mode, firewall rules', kind:'node', timeout:60000, async run(t){
  const imp = f => import(pathToFileURL(path.join(ROOT, f)).href);
  const nw = await imp('core/netwatch.js'), lh = await imp('core/luminex-http.js'), { buildPollReply } = await imp('core/artnet.js');
  const { eui64, createWatcher, v6Sources, dnsParse, luminexAnswer } = nw;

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

  // mDNS over IPv6: per ticked adapter its own fe80:: address, the question to ff02::fb on that link
  const ifs = { 'Ethernet':[{ family:'IPv4', address:'169.254.61.232', internal:false }, { family:'IPv6', address:'fe80::1c2d:3e4f:5a6b:7c8d', scopeid:30, internal:false }], 'Wi-Fi':[{ family:'IPv6', address:'fe80::2', scopeid:9, internal:false }], lo:[{ family:'IPv6', address:'::1', internal:true }] };
  const w6 = typeof v6Sources === 'function' ? v6Sources(['Ethernet'], ifs, 'win32') : [], l6 = typeof v6Sources === 'function' ? v6Sources(['Ethernet'], ifs, 'linux') : [];
  t.ok(w6.length === 1 && w6[0].bind === 'fe80::1c2d:3e4f:5a6b:7c8d%30' && w6[0].to === 'ff02::fb%30' && w6[0].iface === '::%30' && w6[0].adapter === 'Ethernet', 'mDNS IPv6 on Windows: bound to the fe80:: address of the ticked adapter with its interface number, asked on ff02::fb');
  t.ok(l6.length === 1 && l6[0].bind === 'fe80::1c2d:3e4f:5a6b:7c8d%Ethernet' && l6[0].to === 'ff02::fb%Ethernet', 'mDNS IPv6 elsewhere: the zone is the adapter name; an adapter that is not ticked is left out');

  // the answer of the measured LumiNode 4 over IPv6: PTR / SRV / TXT / AAAA, no A record (the IPv4 address is in TXT ip_address)
  const nm = n => Buffer.concat([...n.split('.').map(q => Buffer.concat([Buffer.from([q.length]), Buffer.from(q)])), Buffer.from([0])]);
  const rr = (name, type, data) => Buffer.concat([nm(name), Buffer.from([0, type, 0x80, 1, 0, 0, 0, 10]), Buffer.from([data.length >> 8, data.length & 255]), data]);
  const txt = list => Buffer.concat(list.map(x => Buffer.concat([Buffer.from([x.length]), Buffer.from(x)])));
  const svc = 'LUM071011159._luminex._tcp.local', aaaa = Buffer.alloc(16); 'fe80:0:0:0:d269:9eff:fe9f:c9cd'.split(':').forEach((g, i) => aaaa.writeUInt16BE(parseInt(g, 16), i * 2));
  const recs = [rr('_luminex._tcp.local', 12, nm(svc)), rr(svc, 33, Buffer.concat([Buffer.from([0, 0, 0, 0, 0x2c, 0xc5]), nm('LUM071011159.local')])), rr(svc, 16, txt(['txtvers=1', 'product_type=LumiNode4', 'mac=d0:69:9e:9f:c9:cd', 'firmware_version=v2.9.1', 'serial=LUM071011159', 'device_name=LumiNode4', 'ip_address=2.164.201.205/8', 'ip_address_info=input+output+config_allowed'])), rr('LUM071011159.local', 28, aaaa)];
  const ans = Buffer.concat([Buffer.from([0, 0, 0x84, 0, 0, 0, 0, recs.length, 0, 0, 0, 0]), ...recs]);
  const la = luminexAnswer(dnsParse(ans));
  t.ok(la && la.ipv4 === '2.164.201.205' && la.serial === 'LUM071011159' && la.v6 === 'fe80:0:0:0:d269:9eff:fe9f:c9cd' && la.product === 'LumiNode4', 'an answer without A record: IPv4 from the TXT field, IPv6 from AAAA');

  // the question per adapter and its answer, through the watcher (a stand-in source on 127.0.0.1 instead of fe80::…%30)
  const resp = dgram.createSocket('udp4'); let asked = '';
  await new Promise(r => resp.bind(0, '127.0.0.1', r));
  resp.on('message', (q, ri) => { asked = q.toString('latin1'); resp.send(ans, ri.port, ri.address); });
  const seen6 = [], tried6 = [];
  const w = createWatcher({ mode:'luminex', getAdapters:async () => [{ name:'lo', label:'x', kind:'ethernet', addresses:[{ address:'127.0.0.1', netmask:'255.0.0.0', prefix:8 }] }], range:'127.0.0.1',
    v6Of:() => [{ adapter:'lo', zone:'9', bind:'127.0.0.1', to:'127.0.0.1', port:resp.address().port, iface:null }], zonesOf:() => ['9'],
    identify:async ({ ip, v6 }) => { tried6.push(v6); return v6 === 'fe80:0:0:0:d269:9eff:fe9f:c9cd%9' ? { ip, v6, kind:'lumi', name:'LumiNode4', longName:'LumiNode4', model:'', version:'v2.9.1', auth:false } : null; }, onSeen:d => seen6.push(d) });
  w.start(); await new Promise(r => setTimeout(r, 2000)); const s6 = { ...w.state(), answers:{ ...(w.state().answers || {}) }, heard:[...(w.state().heard || [])] }; w.stop(); resp.close();
  const d6 = seen6.find(x => x.ip === '2.164.201.205');
  t.ok(/_luminex/.test(asked), 'the watcher asks for _luminex._tcp.local on the IPv6 source of the adapter');
  t.ok(!!d6 && d6.via.includes('mdns') && d6.reach === true && d6.serial === 'LUM071011159' && /%9$/.test(d6.v6), 'the IPv6 answer: the node in another IP range is found and read over IPv6, with its serial number');
  t.ok(s6.answers && s6.answers.v6 === 1 && s6.answers.v4 === 0 && s6.heard.includes('lo'), 'the state counts the answer as IPv6 (for the firewall hint) and marks the adapter');

  // Windows Firewall: the inbound rules for this program (UDP 6454 Art-Net, 5353 mDNS)
  const exe = 'C:\\Users\\Kevin van Setten\\AppData\\Local\\Programs\\lk-veam-tool\\DimCity PatchLab.exe';
  const cmds = typeof lh.firewallCommands === 'function' ? lh.firewallCommands(exe) : [];
  t.ok(cmds.length === 2 && cmds.every(x => x.includes(`program="${exe}"`) && /dir=in action=allow/.test(x) && /protocol=UDP/.test(x) && /profile=any/.test(x)) && /localport=6454/.test(cmds[0]) && /localport=5353/.test(cmds[1]), 'firewall: an inbound UDP rule for 6454 and 5353, for this program, all profiles');
  let bad = false; try { lh.firewallCommands('C:\\x" & del *.* & ".exe'); } catch { bad = true; }
  t.ok(bad, 'firewall: a program path with quotes or & is refused');
  const st = typeof lh.firewallStatus === 'function' ? await lh.firewallStatus(exe, 'linux') : null;
  t.ok(st && st.applies === false, 'firewall: nothing to do outside Windows');
} };
