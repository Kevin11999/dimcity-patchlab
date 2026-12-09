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
  // ---- QR test: can a phone open a PAGE that sits inside the QR itself (no internet, nothing hosted)? ----
  // Four test codes to scan with the phones of the crew: A plain text (as now), B a small page, C a page with compressed data and a tiny program, D an almost full code.
  const enc = new TextEncoder();
  const b64 = bytes => { let s = ''; for(const b of bytes) s += String.fromCharCode(b); return btoa(s); };
  async function deflate(text){ const st = new Blob([enc.encode(text)]).stream().pipeThrough(new CompressionStream('deflate-raw')); return new Uint8Array(await new Response(st).arrayBuffer()); }
  const KIND_COLOR = { LK:'#3b82f6', V:'#22c55e', N:'#f59e0b', SW:'#14b8a6', FI:'#a855f7', RA:'#94a3b8' };
  const kindOf = l => (/^LK/.test(l) ? 'LK' : /^V\d/.test(l) ? 'V' : /^SW/.test(l) ? 'SW' : /^FIBRE/.test(l) ? 'FI' : /^RACK/.test(l) ? 'RA' : /^(ID:|N\d|Node)/.test(l) ? 'N' : '');
  const escH = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const CSS = 'body{font:16px system-ui;margin:0;padding:12px;background:#fff;color:#111}@media(prefers-color-scheme:dark){body{background:#111;color:#eee}}h1{font-size:20px;margin:0 0 8px}.r{border-left:5px solid var(--c,#888);padding:4px 8px;margin:3px 0;background:#8881;border-radius:4px;font-size:14px;word-break:break-word}';
  const pageHtml = (title, body, script) => `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${escH(title)}</title><style>${CSS}</style>${body}${script ? `<script>${script}</script>` : ''}`;
  // the shorter of the two ways to put a page in a link
  function dataUrl(html){ const a = 'data:text/html;base64,' + btoa(unescape(encodeURIComponent(html))), p = 'data:text/html,' + encodeURIComponent(html); return p.length < a.length ? { url:p, how:'percent' } : { url:a, how:'base64' }; }
  // the tiny program: unpack the compressed lines and draw them with a colour per kind
  const unpackScript = payload => `(async()=>{try{const u=Uint8Array.from(atob("${payload}"),c=>c.charCodeAt(0)),t=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text(),L=t.split("\\n"),C=${JSON.stringify(KIND_COLOR)},K=l=>/^LK/.test(l)?"LK":/^V\\d/.test(l)?"V":/^SW/.test(l)?"SW":/^FIBRE/.test(l)?"FI":/^RACK/.test(l)?"RA":/^(ID:|N\\d|Node)/.test(l)?"N":"";h.textContent=L[0];o.innerHTML=L.slice(1).map(l=>'<div class=r style="--c:'+(C[K(l)]||'#888')+'">'+l.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</div>').join("")}catch(e){h.textContent="Cannot unpack: "+e}})()`;
  async function pageFromText(text){ const lines = String(text).split('\n'), payload = b64(await deflate(text)); return pageHtml(lines[0] || 'PatchLab', '<h1 id=h></h1><div id=o></div>', unpackScript(payload)); }
  function qrMeta(text){
    const bytes = enc.encode(text).length, qr = window.qrcode;
    if(!qr) return { bytes, svg:'', version:0, n:0, error:'no QR library' };
    const sv = svg(text); if(!sv) return { bytes, svg:'', version:0, n:0, tooBig:true };
    qr.stringToBytes = qr.stringToBytesFuncs?.['UTF-8'] || qr.stringToBytes; const q = qr(0, 'L'); q.addData(text); q.make(); const n = q.getModuleCount();
    return { bytes, svg:sv, n, version:(n - 17) / 4 };
  }
  const SAMPLE = ['DB01 · Voorbeeld', 'LK101 LK1>N1 U1-4 Truss 1 SL+', 'LK102 LK2>N2 U5-9 Floor SL+', 'V103 Veam10>N4 U10 Audience blinders L+', 'ID:01 LumiNode 12 10.40.101.11: U1-4 U5 U6', 'SW DB01-SW1 GigaCore 20t 10.90.101.1', 'FIBRE F1 SW1:17-SW2:17'].join('\n');
  async function openTest(){
    const dc = App.sortedDims?.()[0], real = dc ? dbText(dc) : '', text = real || SAMPLE, lines = text.split('\n');
    const d = App.ui.openDialog({ title:t('QR test', 'QR-test'), subtitle:t('Does a page inside the QR open on your phones? No internet needed', 'Opent een pagina die in de QR zelf zit op je telefoons? Geen internet nodig'), width:'900px', body:'<div class="hint">…</div>', footer:'<button class="primary" data-a="ok">Done</button>' });
    d.footer.querySelector('[data-a=ok]').onclick = () => d.close();
    // A · plain text, as now
    const A = text.slice(0, 380);
    // B · a small page, no program: a coloured list
    const B = dataUrl(pageHtml(lines[0], `<h1>${escH(lines[0])}</h1>` + lines.slice(1, 8).map(l => `<div class=r style="--c:${KIND_COLOR[kindOf(l)] || '#888'}">${escH(l)}</div>`).join('')));
    // C · a page with the whole DB compressed inside and a tiny program that unpacks it
    const C = dataUrl(await pageFromText(text));
    // D · an almost full code: more lines of the same kind until the link is about 2.8 KB
    const words = ['Truss', 'Floor', 'Wall', 'Strobes', 'Hazer', 'Pit', 'Bridge', 'Stairs'];
    let extra = [], Dd = C;
    for(let i = 0; i < 400; i += 4){
      const more = [...extra]; for(let k = 0; k < 4; k++){ const j = i + k; more.push(`LK${200 + j} LK${j}>N${1 + j % 9} U${20 + j * 2}-${21 + j * 2} ${words[j % words.length]} ${(j * 37) % 97}`); }
      const cand = dataUrl(await pageFromText(text + '\n' + more.join('\n'))); if(cand.url.length > 2850) break; extra = more; Dd = cand;
    }
    const items = [
      { id:'A', title:t('A · Plain text', 'A · Platte tekst'), link:A, what:t('Phone shows the text (as now). Always works.', 'De telefoon toont de tekst (zoals nu). Werkt altijd.'), html:null },
      { id:'B', title:t('B · Small page', 'B · Kleine pagina'), link:B.url, what:t('Phone opens a coloured list. No program inside, so it should be the safest page.', 'De telefoon opent een gekleurde lijst. Geen programma erin, dus dit hoort de veiligste pagina te zijn.'), html:decodePage(B.url) },
      { id:'C', title:t('C · Page with packed data', 'C · Pagina met ingedrukte gegevens'), link:C.url, what:t('Same list, but unpacked by a tiny program (needs a recent phone: iPhone iOS 16.4+, Android Chrome 103+).', 'Dezelfde lijst, maar uitgepakt door een klein programma (nieuwere telefoon nodig: iPhone iOS 16.4+, Android Chrome 103+).'), html:decodePage(C.url) },
      { id:'D', title:t('D · Almost full code', 'D · Bijna volle code'), link:Dd.url, what:t('Tests whether the camera reads such a dense code. Hold the phone 20–30 cm away and steady.', 'Test of de camera zo’n dichte code leest. Houd de telefoon 20–30 cm weg en stil.'), html:decodePage(Dd.url) }
    ];
    const figs = items.map(it => { const m = qrMeta(it.link); return `<figure style="max-width:300px"><div class="qr-big">${m.svg || `<div style="padding:20px;color:#a00">${t('Too big for one QR', 'Te groot voor één QR')}</div>`}</div>
      <figcaption style="text-align:left"><b>${it.title}</b><br><small>${m.bytes} bytes · QR ${t('version', 'versie')} ${m.version || '–'}${m.n ? ` (${m.n}×${m.n})` : ''}</small><br><small>${escH(it.what)}</small>${it.html ? `<details><summary>${t('How the page looks', 'Zo ziet de pagina eruit')}</summary><iframe sandbox="allow-scripts" srcdoc="${it.html.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" style="width:100%;height:200px;border:1px solid #8884;border-radius:6px;background:#fff"></iframe></details>` : ''}</figcaption></figure>`; }).join('');
    d.body.innerHTML = `<div class="hint" style="margin-bottom:10px">${t('Scan every code with the normal camera of an <b>iPhone</b> and of an <b>Android</b> phone, with <b>airplane mode on</b> (no internet). Write down for each code: opens a page / shows text / nothing happens / an error. That tells us how much we can put in a QR.', 'Scan elke code met de gewone camera van een <b>iPhone</b> en van een <b>Android</b>-telefoon, met <b>vliegtuigmodus aan</b> (geen internet). Noteer per code: opent een pagina / toont tekst / er gebeurt niets / een foutmelding. Zo zien we hoeveel we in een QR kunnen zetten.')}</div><div class="qr-dlg qr-test">${figs}</div>`;
    return { A, B, C, D:Dd, items };
  }
  function decodePage(url){ try { return url.startsWith('data:text/html;base64,') ? decodeURIComponent(escape(atob(url.slice(22)))) : decodeURIComponent(url.slice(15)); } catch { return ''; } }
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-qr-open]'); if(b) openDialog(b.dataset.qrOpen === '*' ? null : b.dataset.qrOpen); });
  window.QrInfo = { dbText, sysText, parts, svg, openDialog, openTest, qrMeta, dataUrl };
})();
