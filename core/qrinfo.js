// core/qrinfo.js — QR codes with the whole picture: one DB, or the whole system, as plain text any phone can read.
// The text is compact and structured (header, LK/Veam → socket → node, racks, nodes with IP, switches, fibres).
// A long text is cut into numbered parts "[DB01 2/3]" so each QR stays readable; scan them in order.
(function(){
  'use strict';
  const App = new Proxy({}, { get: (_, k) => window.LKApp?.[k] });
  const M = () => App.getMODEL();
  const t = (en, nl) => (window.I18n?.language === 'nl' ? nl : en);
  const short = ty => (window.ShortName ? window.ShortName.of(ty) : [ty?.brand, ty?.name].filter(Boolean).join(' ') || ty?.id || '');
  const nd = () => M().networkDevices || {};
  const find = (key, id) => (nd()[key] || []).find(x => x.id === id) || null;
  const uniRanges = list => { const u = [...new Set(list)].filter(x => x != null).sort((a, b) => a - b), out = []; for(let i = 0; i < u.length; i++){ let j = i; while(u[j + 1] === u[j] + 1) j++; out.push(j > i ? `${u[i]}-${u[j]}` : `${u[i]}`); i = j; } return out.join(','); };

  const end = e => (e ? (e.free ? e.free : `${e.sw}:${String(window.Fibers?.portName(e.dc, e.sw, e.sfp) || e.sfp).split(' ')[0]}`) : '?');
  function dbText(dc){
    const m = M(), E = window.RackEngine; if(!E || !m.byDim?.get(dc)) return '';
    const P = E.computeRackPlan(m, dc), plan = App.net.getDimPlan(dc), L = [];
    const meta = m.projectMeta || {};
    L.push(`${dc} · ${meta.project || ''}`.trim());
    const lks = [...m.byLK.values()].filter(x => x.dimcity === dc), ves = [...m.byVeam.values()].filter(x => x.dimcity === dc);
    const unis = [...new Set(P.lines.map(l => l.universe))];
    L.push(`LK ${lks.length} · Veam ${ves.length} · U ${uniRanges(unis) || '-'} (${unis.length}) · ${P.lines.length} lines`);
    // every LK / Veam: socket, node, universes, locations
    const owners = [...new Set(P.lines.map(l => l.owner))].sort((a, b) => a.localeCompare(b, undefined, { numeric:true }));
    for(const id of owners){
      const ls = P.lines.filter(l => l.owner === id);
      const nodes = [...new Set(ls.filter(l => l.feed?.node).map(l => l.feed.node))].join('+') || '?';
      L.push(`${id} ${[...new Set(ls.map(l => l.socket))].join('/')}>${nodes} U${uniRanges(ls.map(l => l.universe))}${ls[0]?.dest ? ` ${String(ls[0].dest).slice(0, 22)}${ls.length > 1 ? '+' : ''}` : ''}`);
    }
    // racks
    P.racks.forEach(R => { if(!R.rack) return; const items = (R.rack.items || []).filter(i => i.kind !== 'blind').sort((a, b) => b.u - a.u).map(i => short(find({ node:'nodeTypes', splitter:'splitterTypes', switch:'switchTypes', panel:'panelTypes' }[i.kind], i.typeId))); L.push(`RACK ${R.placement.name || R.rack.name} ${R.rack.heightU}U${R.placement.stack ? ' stacked' : ''}: ${items.join(', ')}`); });
    // nodes with address
    P.nodes.forEach(n => { const inst = (plan.nodes || [])[P.nodes.indexOf(n)]; L.push(`${n.label} ${short(n.type)}${inst?.ip ? ` ${inst.ip}` : ''}${n.loose ? (n.field ? ' (elsewhere)' : ' (loose)') : ''}: ${n.ports.map((p, i) => p ? `${i + 1}=U${p.universe}` : '').filter(Boolean).join(' ')}`); });
    P.splitters.filter(s => s.inputs.length).forEach(s => L.push(`${s.label} ${short(s.type)} in U${s.inputs.join('/')}`));
    // switches
    for(const s of (window.NetSwitches?.list(dc) || [])) L.push(`SW ${s.label} ${short(s.type)}${s.dev?.ip ? ` ${s.dev.ip}` : ''}`);
    // fibres
    if(window.Fibers) for(const f of window.Fibers.links(dc)) L.push(`FIBRE ${f.id} ${end(f.a)}-${end(f.b)}`);
    return L.join('\n');
  }
  function sysText(){
    const m = M(), meta = m.projectMeta || {}, L = [];
    L.push(`${meta.project || 'Project'}${meta.area ? ` · ${meta.area}` : ''}${meta.date ? ` · ${meta.date}` : ''}`);
    const dims = App.sortedDims();
    L.push(`${dims.length} DB · ${m.byLK.size} LK · ${m.byVeam.size} Veam · ${(m.lines?.length || 0) + (m.veamLines?.length || 0) + (m.dmxLoose?.length || 0)} lines`);
    for(const dc of dims){
      let P = null; try { P = window.RackEngine.computeRackPlan(m, dc); } catch {}
      const sws = window.NetSwitches?.list(dc) || [], unis = P ? [...new Set(P.lines.map(l => l.universe))] : [];
      L.push(`${dc}: LK ${[...m.byLK.values()].filter(x => x.dimcity === dc).length} U${uniRanges(unis) || '-'} nodes ${P ? P.nodes.length : 0} sw ${sws.length}${sws[0]?.dev?.ip ? ` ${sws.map(s => s.dev?.ip).filter(Boolean).join(',')}` : ''}`);
    }
    if(window.Fibers) for(const f of window.Fibers.all()) L.push(`FIBRE ${f.id} ${end(f.a)}-${end(f.b)}`);
    return L.join('\n');
  }
  // cut a text into parts of at most `max` characters, on line breaks; every part says what it is and where it sits
  function parts(name, text, max = 320){
    const lines = String(text).split('\n'), out = []; let cur = '';
    const room = max - 14;
    for(const ln of lines){
      let l = ln;
      while(l.length > room){ if(cur){ out.push(cur); cur = ''; } out.push(l.slice(0, room)); l = l.slice(room); }
      if((cur ? cur.length + 1 : 0) + l.length > room){ out.push(cur); cur = l; } else cur = cur ? `${cur}\n${l}` : l;
    }
    if(cur) out.push(cur);
    return out.map((p, i) => (out.length > 1 ? `[${name} ${i + 1}/${out.length}]\n` : `[${name}]\n`) + p);
  }
  function svg(text){
    const qr = window.qrcode; if(!qr) return '';
    try {
      qr.stringToBytes = qr.stringToBytesFuncs?.['UTF-8'] || qr.stringToBytes;
      const q = qr(0, 'L'); q.addData(text); q.make();
      const n = q.getModuleCount(); let d = '';
      for(let r = 0; r < n; r++) for(let c = 0; c < n; c++) if(q.isDark(r, c)) d += `M${c + 1} ${r + 1}h1v1h-1z`;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 2} ${n + 2}" shape-rendering="crispEdges" style="width:100%;height:100%;display:block"><rect width="${n + 2}" height="${n + 2}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
    } catch { return ''; }
  }
  // dialog: the QR codes of one DB (or the whole system when dc is null), large, with the text below
  function openDialog(dc){
    const text = dc ? dbText(dc) : sysText(), name = dc || 'System';
    const ps = parts(name, text, 600);
    const body = `<div class="qr-dlg">${ps.map((p, i) => `<figure><div class="qr-big">${svg(p)}</div><figcaption>${ps.length > 1 ? `${i + 1} / ${ps.length}` : ''}</figcaption></figure>`).join('')}</div>
      <details style="margin-top:12px"><summary>Text in the QR codes</summary><pre class="qr-pre">${text.replace(/[&<>]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;' }[c]))}</pre></details>
      <div class="hint" style="margin-top:8px">Scan with any phone camera: it shows the text. Long DBs are cut into numbered parts — scan them in order. Print them as stickers (Stickers → DB info QR) or in the PDF (section “QR codes”).</div>`;
    const d = App.ui.openDialog({ title:`QR — ${dc ? dc : 'whole system'}`, subtitle:'Everything in one scan', width:'760px', body,
      footer:`<button data-a="copy">${t('Copy text', 'Kopieer tekst')}</button><button data-a="svg">${t('Save as SVG', 'Bewaar als SVG')}</button><button data-a="qrtest" title="${t('Test whether a page inside a QR opens on your phones', 'Test of een pagina in een QR opent op je telefoons')}">${t('QR test', 'QR-test')}</button><button class="primary" data-a="ok">${t('Done', 'Klaar')}</button>` });
    d.footer.querySelector('[data-a=ok]').onclick = () => d.close();
    d.footer.querySelector('[data-a=qrtest]').onclick = () => { d.close(); openTest(); };
    d.footer.querySelector('[data-a=copy]').onclick = () => { navigator.clipboard?.writeText(text); App.ui.toast('Text copied'); };
    d.footer.querySelector('[data-a=svg]').onclick = () => {
      const a = document.createElement('a'); a.download = `QR-${name}.svg`; a.href = URL.createObjectURL(new Blob([ps.map(svg).join('\n')], { type:'image/svg+xml' })); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
  }
  // ---- QR with a page: the QR holds a link to the viewer page (docs/qr, on GitHub Pages) with the data after the # — packed (deflate) and as JSON. ----
  // The viewer draws the page; the data never goes to a server (what follows the # is not sent). A phone opens it like any web link.
  const VIEWER = 'https://kevin11999.github.io/dimcity-patchlab/qr/';
  const escH = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const enc = new TextEncoder();
  const b64 = bytes => { let s = ''; for(const b of bytes) s += String.fromCharCode(b); return btoa(s); };
  const b64u = bytes => b64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function deflate(text){ const st = new Blob([enc.encode(text)]).stream().pipeThrough(new CompressionStream('deflate-raw')); return new Uint8Array(await new Response(st).arrayBuffer()); }
  async function viewerLink(data, base = VIEWER){ return `${base}#1.${b64u(await deflate(JSON.stringify(data)))}`; }
  const KC = { lk:'#3b82f6', v:'#22c55e', node:'#f59e0b', sw:'#14b8a6', fibre:'#a855f7', rack:'#94a3b8', main:'#ff8a1f' };
  const lang = () => (window.I18n?.language === 'nl' ? 'nl' : 'en');
  const hslHex = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))).toString(16).padStart(2, '0'); return `#${f(0)}${f(8)}${f(4)}`; };
  const uniColor = u => (u == null ? '#64748b' : hslHex((Number(u) * 37 + 180) % 360, 55, 44));
  const vlanColor = v => (window.Fent?.vlanById?.(v)?.color || '#64748b');
  // 1-2-3 4 -> "p1–3 · p4" : ports in a row with the same universe, as one piece
  const portRuns = ports => { const out = []; ports.forEach((p, i) => { const u = p && p.universe != null ? p.universe : null; if(u == null) return; const last = out[out.length - 1]; if(last && last.u === u && last.to === i) last.to = i + 1; else out.push({ u, from:i + 1, to:i + 1 }); }); return out.map(r => `U${r.u} p${r.from === r.to ? r.from : `${r.from}–${r.to}`}`).join(' · '); };
  const dateNow = () => new Date().toISOString().slice(0, 10);
  function dbData(dc){
    const m = M(), E = window.RackEngine; if(!E || !m.byDim?.get(dc)) return null;
    const P = E.computeRackPlan(m, dc), plan = App.net.getDimPlan(dc), meta = m.projectMeta || {}, b = [];
    const lks = [...m.byLK.values()].filter(x => x.dimcity === dc), ves = [...m.byVeam.values()].filter(x => x.dimcity === dc), unis = [...new Set(P.lines.map(l => l.universe))];
    b.push({ h:t('Overview', 'Overzicht'), c:KC.main, kv:[['LK', String(lks.length)], ['Veam', String(ves.length)], [t('Lines', 'Lijnen'), String(P.lines.length)], ['Universes', `${uniRanges(unis) || '–'} (${unis.length})`]] });
    const owners = [...new Set(P.lines.map(l => l.owner))].sort((a, c) => a.localeCompare(c, undefined, { numeric:true }));
    b.push({ h:t('Lines', 'Lijnen'), c:KC.lk, n:String(owners.length), head:['LK / Veam', 'Node', 'Universes', t('Place', 'Plek')], rows:owners.map(id => { const ls = P.lines.filter(l => l.owner === id), nodes = [...new Set(ls.filter(l => l.feed?.node).map(l => l.feed.node))].join('+') || '?'; return [[id, /^V/i.test(id) ? KC.v : KC.lk], nodes, uniRanges(ls.map(l => l.universe)), String(ls[0]?.dest || '').slice(0, 30)]; }) });
    b.push({ h:'Nodes', c:KC.node, n:String(P.nodes.length), head:['Node', 'Type', 'IP', t('Ports', 'Poorten')], rows:P.nodes.map(n => { const inst = (plan.nodes || [])[P.nodes.indexOf(n)]; return [[n.label, KC.node], short(n.type), inst?.ip || '', portRuns(n.ports) || '–']; }) });
    const sws = window.NetSwitches?.list(dc) || [];
    if(sws.length) b.push({ h:'Switches', c:KC.sw, n:String(sws.length), head:['Switch', 'Type', 'IP'], rows:sws.map(s => [[s.label, KC.sw], short(s.type), s.dev?.ip || '']) });
    const fl = window.Fibers ? window.Fibers.links(dc) : [];
    if(fl.length) b.push({ h:'Fibers', c:KC.fibre, n:String(fl.length), head:['Fibre', 'A', 'B'], rows:fl.map(f => [[f.id, KC.fibre], end(f.a), end(f.b)]) });
    return { v:1, k:'db', lang:lang(), t:dc, sub:meta.project || '', d:dateNow(), b };
  }
  function nodeData(dc, idx){
    const m = M(), plan = App.net.getDimPlan(dc), inst = (plan.nodes || [])[idx]; if(!inst) return null;
    const ty = find('nodeTypes', inst.typeId) || {}, eth = Math.min(2, Math.max(1, Number(ty.ethernetCount) || 1)), F = window.Fent, b = [], kv = [];
    const ifs = F ? F.ifaces(inst, eth).filter(x => x.ip) : [];
    for(const x of ifs) kv.push([`${x.role === 'management' ? t('Management', 'Beheer') : x.role === 'lighting' ? t('Lighting', 'Licht') : x.role}${x.vlan != null ? ` · VLAN ${x.vlan}` : ''}${eth > 1 && !inst.advanced ? ` · ETH${x.eth}` : ''}`, `${x.ip}${x.mask ? ' / ' + x.mask : ''}`]);
    const ps = F?.portsOf ? F.portsOf(inst, eth, true) : [];
    for(let e = 1; e <= eth; e++){ const q = ps.find(x => x.eth === e), vs = q ? q.vlans : []; kv.push([eth > 1 ? `ETH${e}` : 'ETH', inst.advanced && window.AdvNet?.isIsl?.(inst, e) ? 'Trunk ISL' : !vs.length ? t('not used', 'niet gebruikt') : `${vs.length > 1 ? 'Trunk ' : 'VLAN '}${vs.join(' + ')}`]); }
    b.push({ h:t('Network', 'Netwerk'), c:KC.node, kv });
    const np = window.PortPlan?.ndPorts ? window.PortPlan.ndPorts(dc, inst, idx) : [];
    b.push({ h:t('DMX ports', 'DMX-poorten'), c:KC.main, n:String(np.length), head:[t('Port', 'Poort'), 'Universe', 'Mode', t('Name', 'Naam')], rows:np.map(q => [String(q.n), q.uni == null ? '–' : [`U${q.uni}`, uniColor(q.uni)], `${q.dir === 'output' ? t('out', 'uit') : q.dir === 'input' ? t('in', 'in') : t('off', 'uit')} ${q.klass === 'artnet' ? 'Art-Net' : 'sACN'}`, String(q.name || '').slice(0, 40)]) });
    return { v:1, k:'node', lang:lang(), t:inst.id || inst.name || 'Node', sub:`${short(ty)} · ${dc}`, d:dateNow(), b };
  }
  function switchData(dc, s){
    const meta = M().projectMeta || {}, F = window.Fent, b = [];
    b.push({ h:'Switch', c:KC.sw, kv:[['IP', s.dev?.ip ? `${s.dev.ip}${s.dev.subnet ? ' / ' + s.dev.subnet : ''}` : '–'], ['Type', short(s.type)], [t('Place', 'Plek'), s.where || dc]] });
    const sp = window.PortPlan?.swPorts ? window.PortPlan.swPorts(dc, s) : [], vids = new Set();
    const rows = sp.filter(p => p.name || p.trunk || p.link || p.partner).map(p => { if(!p.trunk && p.vid != null) vids.add(p.vid);
      return [[p.kind === 'sfp' ? `S${p.n}` : String(p.n), p.trunk ? '#38bdf8' : vlanColor(p.vid)], p.trunk ? ['Trunk', '#38bdf8'] : p.vid != null ? [String(p.vid), vlanColor(p.vid)] : '–', String(p.name || '').slice(0, 24)]; });
    b.push({ h:t('Ports', 'Poorten'), c:KC.main, n:`${rows.length} / ${sp.length}`, head:[t('Port', 'Poort'), 'VLAN', t('Device', 'Apparaat')], rows });
    if(vids.size) b.push({ h:'VLAN', c:KC.lk, rows:[...vids].sort((a, c) => a - c).map(v => [[String(v), vlanColor(v)], F?.vlanById?.(v)?.name || `VLAN ${v}`]) });
    return { v:1, k:'sw', lang:lang(), t:s.label, sub:`${meta.project || ''} · ${dc}`.replace(/^ · /, ''), d:dateNow(), b };
  }
  const SAMPLE_DB = { v:1, k:'db', lang:'nl', t:'DB01', sub:'Voorbeeld', d:dateNow(), b:[{ h:'Overzicht', c:KC.main, kv:[['LK', '3'], ['Veam', '6']] }, { h:'Lijnen', c:KC.lk, head:['LK / Veam', 'Node', 'Universes', 'Plek'], rows:[[['LK101', KC.lk], 'N1', '1-4', 'Truss 1 SL'], [['V103', KC.v], 'N4', '10', 'Audience']] }] };
  const linkInfo = link => { const bytes = enc.encode(link).length, sv = svg(link), vb = /viewBox="0 0 (\d+)/.exec(sv), n = vb ? Number(vb[1]) - 2 : 0; return { bytes, svg:sv, n, version:n ? (n - 17) / 4 : 0 }; };
  async function openTest(base){
    base = base || (() => { try { return localStorage.getItem('patchlab.qrViewer') || VIEWER; } catch { return VIEWER; } })();
    const dc = App.sortedDims?.()[0], sw0 = dc ? (window.NetSwitches?.list(dc) || [])[0] : null;
    const d = App.ui.openDialog({ title:t('QR test: a page from the QR', 'QR-test: een pagina uit de QR'), subtitle:t('The layout comes from a page on GitHub, the data from the QR itself', 'De opmaak komt van een pagina op GitHub, de gegevens uit de QR zelf'), width:'940px', body:'<div class="hint">…</div>', footer:`<button class="primary" data-a="ok">${t('Done', 'Klaar')}</button>` });
    d.footer.querySelector('[data-a=ok]').onclick = () => d.close();
    const dbD = (dc && dbData(dc)) || SAMPLE_DB, nodeD = (dc && nodeData(dc, 0)) || null, swD = (dc && sw0 && switchData(dc, sw0)) || null;
    const items = [
      { id:'0', title:t('0 · Open the page (install)', '0 · De pagina openen (installeren)'), link:base, what:t('Scan this first, WITH internet: the page opens and saves itself. Then add it to the home screen.', 'Scan deze eerst, MET internet: de pagina opent en bewaart zichzelf. Zet hem daarna op het beginscherm.') },
      { id:'1', title:t('1 · DB overview', '1 · Overzicht van de DB'), link:await viewerLink(dbD, base), what:t('The whole DB as a page: lines, nodes, switches, fibres, in colour.', 'De hele DB als pagina: lijnen, nodes, switches, fibers, in kleur.') },
      ...(nodeD ? [{ id:'2', title:t('2 · A node', '2 · Een node'), link:await viewerLink(nodeD, base), what:t('IP addresses, what every network port carries, and the DMX ports.', 'IP-adressen, wat elke netwerkpoort draagt en de DMX-poorten.') }] : []),
      ...(swD ? [{ id:'3', title:t('3 · A switch', '3 · Een switch'), link:await viewerLink(swD, base), what:t('IP address and the ports with their VLAN colour and what hangs on them.', 'IP-adres en de poorten met hun VLAN-kleur en wat eraan hangt.') }] : []),
      { id:'T', title:t('T · Plain text (as now)', 'T · Platte tekst (zoals nu)'), link:(dc ? dbText(dc) : '').slice(0, 380) || SAMPLE_DB.t, what:t('For comparison: the phone shows text and offers to search the web.', 'Ter vergelijking: de telefoon toont tekst en biedt zoeken op het web aan.') }
    ];
    const figs = items.map(it => { const m = linkInfo(it.link);
      return `<figure style="max-width:300px"><div class="qr-big">${m.svg || `<div style="padding:20px;color:#a00">${t('Too big for one QR', 'Te groot voor één QR')}</div>`}</div>
      <figcaption style="text-align:left"><b>${it.title}</b><br><small>${m.bytes} bytes · QR ${t('version', 'versie')} ${m.version || '–'}${m.n ? ` (${m.n}×${m.n})` : ''}</small><br><small>${escH(it.what)}</small>${it.id !== 'T' ? `<br><small style="word-break:break-all;opacity:.7">${escH(it.link.length > 90 ? it.link.slice(0, 88) + '…' : it.link)}</small>` : ''}</figcaption></figure>`; }).join('');
    d.body.innerHTML = `<div class="hint" style="margin-bottom:10px">${t('<b>Steps:</b> 1) scan code 0 with internet, add the page to the home screen. 2) Scan codes 1–3: the page shows the data. 3) Airplane mode on, scan again: does it still open? Also try again after a few days.', '<b>Stappen:</b> 1) scan code 0 met internet en zet de pagina op het beginscherm. 2) Scan code 1–3: de pagina toont de gegevens. 3) Vliegtuigmodus aan en opnieuw scannen: opent hij nog? Probeer het ook na een paar dagen.')}</div>
      <label style="display:flex;gap:8px;align-items:center;margin-bottom:10px">${t('Address of the page', 'Adres van de pagina')}<input id="qrBase" value="${escH(base)}" style="flex:1"><button id="qrRe">${t('Make again', 'Opnieuw maken')}</button></label><div class="qr-dlg qr-test">${figs}</div>`;
    d.body.querySelector('#qrRe').onclick = () => { const v = d.body.querySelector('#qrBase').value.trim(); try { localStorage.setItem('patchlab.qrViewer', v); } catch {} d.close(); openTest(v); };
    return { items, base };
  }
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-qr-open]'); if(b) openDialog(b.dataset.qrOpen === '*' ? null : b.dataset.qrOpen); });
  window.QrInfo = { dbText, sysText, parts, svg, openDialog, openTest, viewerLink, dbData, nodeData, switchData };
})();
