// core/luminex-http.js — one HTTP call to a Luminex device (GigaCore gen 2 WebApi / LumiNode WebApi), run in the main process.
// Only /api/ paths on a plain IPv4 address, GET/PUT/POST, Basic auth when a user name is given, short time-out.
// an IPv6 link-local address with its zone (the network adapter it is reached through): fe80::d269:9eff:fe11:1f0c%17 (Windows: the number, else the name)
export const V6_LINK_LOCAL = /^fe80(?::[0-9a-f]{0,4}){2,7}%[A-Za-z0-9_.\-]{1,40}$/i;
export async function luminexHttp(req = {}){
  const { ip, v6, method = 'GET', path: apiPath = '', body, bodyBase64, contentType, asBase64, user, pass, https: useTls, timeoutMs = 6000 } = req;
  if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(ip || '')) throw new Error('Bad IP');
  if(v6 != null && !V6_LINK_LOCAL.test(v6)) throw new Error('Bad IPv6 address');
  if(!/^\/api\/(?:[A-Za-z0-9_\-\/{}.]|%[0-9A-Fa-f]{2})*(\?[A-Za-z0-9_=&%]*)?$/.test(apiPath) || apiPath.includes('..')) throw new Error('Bad path');
  if(!['GET', 'PUT', 'POST', 'DELETE'].includes(method)) throw new Error('Bad method');
  const mod = await import(useTls ? 'node:https' : 'node:http');
  // JSON by default; a binary body (an image) comes in as base64 and goes out as raw bytes
  if(bodyBase64 != null && (typeof bodyBase64 !== 'string' || bodyBase64.length > 8e6)) throw new Error('Bad body');
  const payload = bodyBase64 != null ? Buffer.from(bodyBase64, 'base64') : body === undefined ? null : JSON.stringify(body);
  const headers = { Accept: asBase64 ? '*/*' : 'application/json' };
  if(payload != null){ headers['Content-Type'] = bodyBase64 != null ? 'application/octet-stream' : 'application/json'; headers['Content-Length'] = Buffer.byteLength(payload); }
  if(user) headers.Authorization = 'Basic ' + Buffer.from(`${user}:${pass || ''}`).toString('base64');
  return await new Promise((resolve, reject) => {
    const r = mod.request({ host: v6 || ip, port: useTls ? 443 : 80, path: apiPath, method, headers, timeout: Math.min(10000, Math.max(300, Number(timeoutMs) || 6000)), rejectUnauthorized: false }, res => {
      const chunks = []; let size = 0; res.on('data', c => { size += c.length; if(size < 6e6) chunks.push(c); });
      res.on('end', () => {
        const buf = Buffer.concat(chunks), data = buf.toString('utf8');
        if(res.statusCode === 401) return reject(Object.assign(new Error('401 Wrong user name or password'), { status: 401 }));
        if(res.statusCode === 403) return reject(Object.assign(new Error('403 Not allowed — check the user name and password, and that this user may change settings on the device'), { status: 401 }));
        if(res.statusCode < 200 || res.statusCode >= 300) return reject(Object.assign(new Error(`${res.statusCode} ${data.slice(0, 200)}`), { status: res.statusCode }));
        if(asBase64) return resolve({ base64: buf.toString('base64'), contentType: String(res.headers['content-type'] || '') });
        if(!data.trim()) return resolve(null);
        try { resolve(JSON.parse(data)); } catch { resolve(data); }
      });
    });
    r.on('timeout', () => r.destroy(Object.assign(new Error('Timeout — no answer from ' + ip), { status: 0 })));
    r.on('error', e => reject(e));
    if(payload != null) r.write(payload);
    r.end();
  });
}

// "10.0.0.5", "10.0.0.0/24", "10.0.0.20-60" or "10.0.0.20-10.0.0.60" -> list of addresses (at most `max`)
export function expandRanges(text, max = 1024){
  const out = new Set(), ip2n = s => s.split('.').reduce((n, o) => n * 256 + Number(o), 0), n2ip = n => [24, 16, 8, 0].map(b => (n >>> b) & 255).join('.');
  const isIp = s => /^\d{1,3}(\.\d{1,3}){3}$/.test(s) && s.split('.').every(o => Number(o) <= 255);
  for(const part of String(text || '').split(/[\s,;]+/).filter(Boolean)){
    let m;
    if(isIp(part)) out.add(part);
    else if((m = part.match(/^(\S+)\/(\d{1,2})$/)) && isIp(m[1]) && Number(m[2]) >= 16 && Number(m[2]) <= 32){
      const bits = Number(m[2]), size = 2 ** (32 - bits), base = Math.floor(ip2n(m[1]) / size) * size;
      for(let i = size > 2 ? 1 : 0; i < (size > 2 ? size - 1 : size); i++) out.add(n2ip(base + i));
    } else if((m = part.match(/^(\d{1,3}(?:\.\d{1,3}){2})\.(\d{1,3})-(\d{1,3})$/))) { for(let i = Number(m[2]); i <= Math.min(255, Number(m[3])); i++) out.add(`${m[1]}.${i}`); }
    else if((m = part.match(/^(\S+)-(\S+)$/)) && isIp(m[1]) && isIp(m[2])) { for(let n = ip2n(m[1]); n <= ip2n(m[2]) && out.size <= max; n++) out.add(n2ip(n)); }
    if(out.size > max) break;
  }
  return [...out].slice(0, max);
}

// What is at this address? GET /api/software/version with a "current" field is a LumiNode / LumiCore, GET /api/device with a model is a GigaCore.
// A device that asks for a login answers 401: "unknown", login needed. Anything else (a router, a printer, nothing) gives null.
export async function luminexIdentify({ ip, v6, user, pass, https: useTls, timeoutMs = 1500 } = {}){
  const base = { ip, ...(v6 ? { v6 } : {}), user, pass, https: useTls, timeoutMs };
  let auth = false;
  try {
    const v = await luminexHttp({ ...base, path: '/api/software/version' });
    if(v && typeof v === 'object' && v.current != null){
      let info = {}; try { info = (await luminexHttp({ ...base, path: '/api/deviceinfo' })) || {}; } catch {}
      return { ip, ...(v6 ? { v6 } : {}), kind: 'lumi', name: info.short_name || '', longName: info.long_name || '', mac: info.mac_address || '', model: '', version: String(v.current), auth: false };
    }
  } catch(e) { if(e.status === 401) auth = true; }
  try {
    const d = await luminexHttp({ ...base, path: '/api/device' });
    if(d && typeof d === 'object' && (d.model != null || d.name != null)) return { ip, ...(v6 ? { v6 } : {}), kind: 'gigacore', name: d.name || '', longName: d.description || '', model: d.model || '', mac: d.mac_address || '', version: '', auth: false };
  } catch(e) { if(e.status === 401) auth = true; }
  return auth ? { ip, ...(v6 ? { v6 } : {}), kind: 'unknown', name: '', longName: '', model: '', version: '', auth: true } : null;
}

// Find LumiNodes / LumiCores and GigaCores. Step 1: which addresses have port 80 open (fast, many at once). Step 2: ask those (luminexIdentify).
// Things with port 80 open that are neither (routers, printers) are left out.
export async function luminexScan({ ips = [], user, pass, https: useTls, timeoutMs = 1500, tcpMs = 400, concurrency = 400, onDevice = null } = {}){
  const net = await import('node:net');
  const list = (ips || []).filter(x => /^\d{1,3}(\.\d{1,3}){3}$/.test(x)).slice(0, 262144), open = [];
  let i = 0;
  const probePort = ip => new Promise(res => {
    const sock = net.connect({ host: ip, port: useTls ? 443 : 80 }); let done = false;
    const end = ok => { if(done) return; done = true; sock.destroy(); res(ok); };
    sock.setTimeout(tcpMs); sock.on('connect', () => end(true)); sock.on('timeout', () => end(false)); sock.on('error', () => end(false));
  });
  const found = [];
  const add = d => { found.push(d); try { onDevice?.(d); } catch {} };
  const one = async ip => { const d = await luminexIdentify({ ip, user, pass, https: useTls, timeoutMs }); if(d) add(d); };
  // a device is identified the moment its port answers (no waiting for the whole sweep), so it can be shown at once
  const w = async () => { while(i < list.length){ const ip = list[i++]; if(await probePort(ip)){ open.push(ip); try { await one(ip); } catch {} } } };
  await Promise.all(Array.from({ length: Math.min(concurrency, list.length || 1) }, w));
  const n = a => a.split('.').reduce((x, o) => x * 256 + +o, 0);
  return found.sort((a, b) => n(a.ip) - n(b.ip));
}

// ---- the addresses of this computer (so a device that moves to another address can be checked against them) ----
export async function localNets(){
  const os = await import('node:os'), out = [];
  for(const [name, list] of Object.entries(os.networkInterfaces())) for(const a of list || []) if(a.family === 'IPv4' && !a.internal) out.push({ name, address: a.address, netmask: a.netmask || '255.255.255.0' });
  return out;
}
const ip2n = s => s.split('.').reduce((n, o) => n * 256 + Number(o), 0) >>> 0;
export const sameNet = (a, b, mask) => ((ip2n(a) & ip2n(mask)) >>> 0) === ((ip2n(b) & ip2n(mask)) >>> 0);
export const prefixOf = mask => mask.split('.').reduce((n, o) => n + (Number(o) >>> 0).toString(2).replace(/0/g, '').length, 0);
// Give this computer an extra address in the range of a device (needs the operating system's permission prompt).
// Windows: netsh in an elevated cmd · macOS: ifconfig alias via osascript · Linux: ip addr add via pkexec
export async function addLocalAddresses({ adds = [], adapter = '' } = {}){
  const { execFile } = await import('node:child_process'), os = await import('node:os');
  const ok4 = s => /^\d{1,3}(\.\d{1,3}){3}$/.test(s) && s.split('.').every(o => Number(o) <= 255);
  const list = adds.filter(x => ok4(x.ip) && ok4(x.mask || '255.255.0.0'));
  if(!list.length) throw new Error('No valid address to add');
  const nets = await localNets(); const pick = (adapter && nets.find(n => n.name === adapter)) || nets.find(n => /^(192\.168|10\.|172\.(1[6-9]|2\d|3[01])|2\.)/.test(n.address)) || nets[0];
  if(!pick) throw new Error('This computer has no network adapter with an address');
  const name = pick.name; if(!/^[\w .()\-]+$/.test(name)) throw new Error('Unusual adapter name: ' + name);
  const run = (cmd, args) => new Promise((res, rej) => execFile(cmd, args, { timeout: 90000 }, (e, so, se) => (e ? rej(new Error((se || e.message || '').toString().trim() || 'The command was refused')) : res(so))));
  const plat = os.platform();
  if(plat === 'win32'){
    const cmds = list.map(x => `netsh interface ip add address name="${name}" ${x.ip} ${x.mask || '255.255.0.0'}`).join(' & ');
    await run('powershell', ['-NoProfile', '-Command', `Start-Process cmd -Verb RunAs -Wait -WindowStyle Hidden -ArgumentList '/c ${cmds.replace(/'/g, "''")}'`]);
  } else if(plat === 'darwin'){
    const sh = list.map(x => `ifconfig ${name} alias ${x.ip} ${x.mask || '255.255.0.0'}`).join('; ');
    await run('osascript', ['-e', `do shell script "${sh}" with administrator privileges`]);
  } else {
    const sh = list.map(x => `ip addr add ${x.ip}/${prefixOf(x.mask || '255.255.0.0')} dev ${name}`).join('; ');
    await run('pkexec', ['sh', '-c', sh]);
  }
  return { adapter: name, added: list };
}

// ---- Windows Firewall: the answers to an Art-Net poll / mDNS question come from another address than the one asked (a broadcast),
// so the firewall does not see them as answers and drops them unless the app has an inbound rule (measured on a laptop with profile Public).
export const FIREWALL_RULES = [{ name: 'DimCity PatchLab Art-Net', port: 6454 }, { name: 'DimCity PatchLab mDNS', port: 5353 }];
export function firewallCommands(exe){
  if(!/^[a-z]:\\[^"&|<>^%!\r\n]+\.exe$/i.test(String(exe || ''))) throw new Error('Unusual program path: ' + exe);
  return FIREWALL_RULES.map(r => `netsh advfirewall firewall delete rule name="${r.name}" >nul 2>&1 & netsh advfirewall firewall add rule name="${r.name}" dir=in action=allow program="${exe}" protocol=UDP localport=${r.port} profile=any`);
}
// { applies: false } outside Windows; else whether every rule is there for this program
export async function firewallStatus(exe, platform = process.platform){
  if(platform !== 'win32') return { applies: false, ok: true };
  const { execFile } = await import('node:child_process');
  const show = name => new Promise(res => execFile('netsh', ['advfirewall', 'firewall', 'show', 'rule', `name="${name}"`, 'verbose'], { timeout: 8000, windowsHide: true, windowsVerbatimArguments: true }, (e, so) => res(e ? '' : String(so || ''))));
  const missing = [];
  for(const r of FIREWALL_RULES){ const out = (await show(r.name)).toLowerCase(); if(!out.includes(String(exe).toLowerCase())) missing.push(r.port); }
  return { applies: true, ok: !missing.length, missing };
}
// add the rules (Windows asks permission: an administrator account is needed)
export async function addFirewallRules(exe, platform = process.platform){
  if(platform !== 'win32') throw new Error('Only needed on Windows');
  const { execFile } = await import('node:child_process'), cmds = firewallCommands(exe).join(' & ');
  await new Promise((res, rej) => execFile('powershell', ['-NoProfile', '-Command', `Start-Process cmd -Verb RunAs -Wait -WindowStyle Hidden -ArgumentList '/c ${cmds.replace(/'/g, "''")}'`], { timeout: 90000, windowsHide: true }, (e, so, se) => (e ? rej(new Error((se || e.message || '').toString().trim() || 'The command was refused')) : res(so))));
  return firewallStatus(exe, platform);
}
