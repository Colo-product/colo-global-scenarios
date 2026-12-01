/* CGS 눌러 보는 시나리오 — 공통 엔진
   시나리오 파일(data/<ID>.js)은 화면 구성과 단계만 적고, 그리는 방법은 모두 여기서 정해요.
   SCN({...}) 로 등록. 문구 번역은 i18n/<lang>.js 의 I18N({...}) 사전(한국어 → 번역). */
(function () {
  const W = 1280, HT = 720, VW = 960, VH = 540;
  let DICT = {};
  const T = (s) => (s == null ? '' : (DICT[s] != null ? DICT[s] : s));
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const tx = (s) => esc(T(s));
  const idA = (id) => (id ? ` id="${id}"` : '');

  // ---- 셀 도우미 (데이터 파일에서 H.badge('ok','Normal') 처럼 씀) ----
  const H = {
    badge: (tone, s) => `<span class="badge ${tone}">${tx(s)}</span>`,
    pill: (tone, s) => `<span class="pill ${tone}">${tx(s)}</span>`,
    chk: (on) => `<span class="chk${on ? ' on' : ''}"></span>`,
    bar: (w) => `<span class="bar" style="width:${w || 60}px"></span>`,
    two: (a, b) => `<div style="line-height:1.3">${a}<div style="font-weight:600;font-size:12px">${tx(b)}</div></div>`,
    icons: (list) => `<div class="icons">${list.map((x) => typeof x === 'string' ? `<span class="ic">${x}</span>` : `<span class="ic${x.dis ? ' dis' : ''}"${idA(x.id)}>${x.s}</span>`).join('')}</div>`,
    red: (s) => `<span style="color:var(--err);font-size:11px">${tx(s)}</span>`,
    b: (s) => `<b>${tx(s)}</b>`,
  };
  window.H = H;
  const cell = (c) => (c == null ? '' : typeof c === 'object' ? c : { html: /^</.test(c) ? c : tx(c) });

  // ---- 블록 그리기 ----
  const B = {
    cards: (b) => `<div class="cards"${idA(b.id)}>${b.items.map((c) => `<div class="card ${c.tone || ''}"${idA(c.id)}>${tx(c.label)}<b${idA(c.id && c.id + '_v')}>${tx(c.value)}</b></div>`).join('')}</div>`,
    toolbar: (b) => `<div class="toolbar"${idA(b.id)}>${(b.items || [['Download', '⤓'], ['Print', '⎙'], ['Clear', '⌫'], ['Action', '✓', 'act'], ['Cancel', '✕', 'cxl']]).map((x) => { const [l, i, k, id] = Array.isArray(x) ? x : [x.label, x.icon, x.tone, x.id]; return `<div class="tbtn ${k || ''}"${idA(id || (b.id ? b.id + '_' + l.toLowerCase() : ''))}><i>${i}</i>${tx(l)}</div>`; }).join('')}</div>`,
    filters: (b) => `<div class="filters"${idA(b.id)}>${b.items.map((f) => `<div class="f"${idA(f.id)}>${tx(f.label)}<div>${tx(f.value || 'All')}</div></div>`).join('')}${b.button ? `<span class="btn p ml"${idA(b.button.id)}>${tx(b.button.label || 'Search')}</span>` : ''}</div>`,
    table: (b) => { const g = b.cols.map((c) => c.w || '1fr').join(' ');
      const row = (r, head) => `<div class="tr${head ? ' head' : ''}${r.sel ? ' sel' : ''}"${idA(r.id)} style="grid-template-columns:${g}">${r.cells.map((c, k) => { const x = head ? { html: tx(c) } : cell(c); return `<div${idA(x.id || (r.id ? r.id + '_' + k : ''))}>${x.html}</div>`; }).join('')}</div>`;
      return `<div class="table"${idA(b.id)}>${row({ cells: b.cols.map((c) => c.h) }, true)}${b.rows.map((r) => row(r)).join('')}</div>`; },
    form: (b) => `<div class="form"${idA(b.id)} style="grid-template-columns:repeat(${b.cols || 2},1fr)">${b.fields.map((f) => `<div class="fld"${idA(f.id && f.id + '_f')}${f.span ? ` style="grid-column:span ${f.span}"` : ''}>${tx(f.label)}${f.req ? '<span class="req"> *</span>' : ''}<div class="v${f.value ? '' : ' ph'}"${idA(f.id)}>${tx(f.value || f.ph || '')}</div></div>`).join('')}</div>`,
    note: (b) => `<div class="note"${idA(b.id)}>${tx(b.text)}</div>`,
    buttons: (b) => `<div style="display:flex;gap:8px;justify-content:${b.align === 'left' ? 'flex-start' : 'flex-end'}"${idA(b.id)}>${b.items.map((x) => `<span class="btn ${x.kind || ''}"${idA(x.id)}>${tx(x.label)}</span>`).join('')}</div>`,
    split: (b) => `<div class="row">${(b.side || []).map(blk).join('')}<div class="col">${b.main.map(blk).join('')}</div></div>`,
    // 모달 블록
    lab: (b) => `<div class="lab"${idA(b.id)}>${tx(b.text)}</div>`,
    kv: (b) => `<div class="kv${b.hi ? ' hi' : ''}"${idA(b.id)}>${b.items.map(([k, v], n) => `<div>${tx(k)}<b${idA(b.id && b.id + '_' + n)}>${tx(v)}</b></div>`).join('')}</div>`,
    search: (b) => `<div class="search"${idA(b.id)}><div class="sel">${tx(b.sel || 'SKU')} ▾</div><div class="inp"${idA(b.id && b.id + '_in')}>${tx(b.ph || 'Enter search keyword')}</div><div class="btn p"${idA(b.id && b.id + '_go')}>${tx('Search')}</div></div>`,
    list: (b) => `<div class="list"${idA(b.id)}>${b.items.map((x) => `<div class="li${x.sel ? ' sel' : ''}"${idA(x.id)}>${b.radio === false ? '' : '<div class="r"></div>'}<div class="k">${tx(x.k)}</div>${tx(x.v || '')}<div class="s">${tx(x.s || '')}</div></div>`).join('')}</div>`,
    warn: (b) => `<div class="warnb"${idA(b.id)}><b>⚠ ${tx(b.title)}</b>${b.text ? '<br>' + tx(b.text) : ''}</div>`,
    info: (b) => `<div class="infob"${idA(b.id)}>${tx(b.text)}</div>`,
    select: (b) => `<div class="selbox${b.value ? ' set' : ''}"${idA(b.id)}>${tx(b.value || b.ph || 'Select')}</div>`,
    check: (b) => `<div class="checkline"${idA(b.id)}><span class="chk"${idA(b.id && b.id + '_c')}></span>${tx(b.text)}</div>`,
    html: (b) => `<div${idA(b.id)}>${b.html}</div>`,
    group: (b) => `<div${idA(b.id)} style="display:flex;flex-direction:column;gap:${b.gap || 8}px">${b.blocks.map(blk).join('')}</div>`,

    // 신규 목록 디자인 툴바
    tbar: (b) => `<div class="tbar"${idA(b.id)}>${(b.tabs || []).map((t, i) => `<span class="tab${i === (b.on || 0) ? ' on' : ''}"${idA(b.id ? b.id + '_tab' + i : '')}>${tx(t)}</span>`).join('')}${(b.counts || []).map(([l, n, e]) => `<span class="cnt${e ? ' err' : ''}">${tx(l)} <b>${n}</b></span>`).join('')}<span class="sp"></span>${(b.items || ['Download', 'Print', 'Clear', 'Action ▾', 'Cancel']).map((l) => `<span class="tb${/^Action/.test(l) ? ' act' : l === 'Cancel' ? ' cxl' : ''}"${idA(b.id ? b.id + '_' + l.replace(/\W/g, '').toLowerCase() : '')}>${tx(l)}</span>`).join('')}</div>`,
    status: (b) => `<span class="status ${b.tone}">${tx(b.text)}</span>`,
    // 작업 공정 화면 블록
    skuhead: (b) => `<div class="skuhead"${idA(b.id)}><b>${tx(b.sku)}</b><small>${tx(b.name || '')}</small><span class="r">${(b.btns || []).map((x) => `<span class="btn"${idA(x.id)}>${tx(x.label)}</span>`).join('')}</span></div>`,
    illus: (b) => `<div class="illus"${idA(b.id)}>${tx(b.text || '')}</div>`,
    hint: (b) => `<div class="hint"${idA(b.id)}>ⓘ ${tx(b.text)}</div>`,
    seg: (b) => `<div class="seg"${idA(b.id)}>${b.items.map((x) => `<div class="${x.sel ? 'sel' : ''}"${idA(x.id)}>${tx(x.label)}</div>`).join('')}</div>`,
    qtyrow: (b) => `<div class="qtyrow"${idA(b.id)}><div class="in${b.value ? ' set' : ''}"${idA(b.id && b.id + '_in')}>${tx(b.value || 'QTY')}</div><div class="after"${idA(b.id && b.id + '_af')}>${tx('After save')} ${tx(b.after || '0')}</div><div class="clr">CLEAR</div><div class="go"${idA(b.id && b.id + '_go')}>${tx(b.go || 'ENTER COMPLETED')}</div></div>`,
    lblrow: (b) => `<div class="lblrow"${idA(b.id)}><span class="bc">||||||||||||</span><b>${tx(b.code)}</b>${tx(b.qty || '')}<span class="r">⎙ PRINT ✕</span></div>`,
    wide: (b) => `<div class="wide ${b.kind || ''}"${idA(b.id)}>${tx(b.label)}</div>`,
    grow: (b) => `<div class="grow"${idA(b.id)}>${b.blocks.map(blk).join('')}</div>`,
    scanbar: (b) => `<div class="scanbar"${idA(b.id && b.id + '_w')}>${b.add ? `<div class="add"${idA(b.id && b.id + '_add')}>+ ${tx(b.add)}</div>` : ''}<div class="in${b.value ? ' set' : ''}"${idA(b.id)}>${tx(b.value || b.ph)}</div><div class="go"${idA(b.id && b.id + '_go')}>${tx(b.btn || 'CONFIRM')}</div></div>`,
    // 태블릿 보강
    dtitle: (b) => `<div class="dtitle"${idA(b.id)}>${tx(b.text)}${b.sub ? `<small>${tx(b.sub)}</small>` : ''}</div>`,
    choices: (b) => `<div class="choices"${idA(b.id)}>${b.items.map((x) => `<div${idA(x.id)}>${tx(x.label)}</div>`).join('')}</div>`,
    tablerow: (b) => `<div class="tablerow"${idA(b.id)}>${b.items.map(([k, v], n) => `<div><div class="h">${tx(k)}</div><b${idA(b.id && b.id + '_' + n)}>${tx(v)}</b></div>`).join('')}</div>`,
    tilebig: (b) => `<div class="tiles"${idA(b.id)}>${b.items.map((x) => `<div class="tilebig"${idA(x.id)}>${tx(x.label)}</div>`).join('')}</div>`,
    menubtns: (b) => `<div style="display:flex;flex-direction:column;gap:10px"${idA(b.id)}>${b.items.map((x) => `<div class="menuBtn"${idA(x.id)}>${tx(x.label)}</div>`).join('')}</div>`,
    // 화주 화면 보강: 좌우 칸 · 파일 끌어놓기 · 켜고 끄기
    cols: (b) => `<div class="cols2"${idA(b.id)} style="grid-template-columns:${b.items.map((x) => x.w || '1fr').join(' ')}">${b.items.map((x) => `<div class="pane${x.plain ? ' plain' : ''}"${idA(x.id)}>${x.title ? `<div class="ph">${tx(x.title)}${x.req ? '<span class="req"> *</span>' : ''}${(x.chips || []).map((c) => `<span class="chip">${tx(c)}</span>`).join('')}</div>` : ''}${(x.blocks || []).map(blk).join('')}</div>`).join('')}</div>`,
    drop: (b) => `<div class="drop"${idA(b.id)}>${tx(b.text || 'Drag the file here')}${b.sub ? `<small>${tx(b.sub)}</small>` : ''}</div>`,
    toggle: (b) => `<div class="toggle${b.on ? ' on' : ''}"${idA(b.id)}><i></i>${tx(b.label)}${b.req ? '<span class="req"> *</span>' : ''}</div>`,
    logos: (b) => `<div class="logos"${idA(b.id)}>${b.items.map((x) => `<div class="logo${x.sel ? ' sel' : ''}${x.dim ? ' dimmed' : ''}"${idA(x.id)}>${tx(x.label)}</div>`).join('')}</div>`,
    // 태블릿 블록
    scan: (b) => `<div class="scan${b.value ? ' set' : ''}"${idA(b.id)}>${tx(b.value || b.ph)}</div>`,
    infos: (b) => `<div class="info"${idA(b.id)}>${b.rows.map(([k, v], n) => `<span>${tx(k)}</span><div${idA(b.id && b.id + '_' + n)}>${tx(v)}</div>`).join('')}</div>`,
    tiles: (b) => `<div class="tiles"${idA(b.id)}>${b.items.map((x) => `<div class="tile"${idA(x.id)}>${tx(x.label)}</div>`).join('')}</div>`,
    qty: (b) => `<div class="qty"${idA(b.id && b.id + '_w')}><span>${tx(b.label)}</span><div class="n${b.set ? ' set' : ''}"${idA(b.id)}>${tx(b.value)}</div>${b.after ? `<span class="note">${tx(b.after)}</span>` : ''}</div>`,
    big: (b) => `<div class="bigbtn ${b.kind || ''}"${idA(b.id)}>${tx(b.label)}</div>`,
  };
  function blk(b) { if (!B[b.type]) throw new Error('unknown block ' + b.type); return B[b.type](b); }

  function buildScreen(key, d) {
    const el = document.createElement('div');
    el.className = 'screen'; el.dataset.key = key; el.dataset.kind = d.type;
    let h = '';
    if (d.type === 'pc') {
      const NAV = d.navItems || ['Reports', 'Inventory', 'Inbound', 'Outbound', 'Admin', 'Integration', 'Etc'];
      h += `<div class="nav">${NAV.map((n) => `<span class="${n === d.nav ? 'on' : ''}"${idA('nav_' + n)}>${tx(n)}</span>`).join('')}</div>`;
      if (d.tabs) h += `<div class="tabs">${d.tabs.map((t, i) => `<span class="${i === d.tabs.length - 1 ? 'on' : ''}">${tx(t)} ✕</span>`).join('')}</div>`;
      if (d.side) h += `<div class="sidenav">${d.side.map((x, i) => `<div class="${i === (d.sideOn || 0) ? 'on' : ''}"${idA('side_' + i)}>${tx(x)}</div>`).join('')}</div>`;
      h += `<div class="main${d.side ? ' withside' : ''}">${d.title ? `<div class="ptitle">${tx(d.title)}${d.sub ? `<small>${tx(d.sub)}</small>` : ''}</div>` : ''}${(d.body || []).map(blk).join('')}</div>`;
      (d.pops || []).forEach((m) => { h += `<div class="menu-pop"${idA(m.id)} style="left:${m.x}px;top:${m.y}px">${m.items.map((x) => `<div${idA(x.id)}>${tx(x.label)}</div>`).join('')}</div>`; });
      if (d.modals) { h += '<div class="dim"></div>'; d.modals.forEach((m) => {
        h += `<div class="modal"${idA(m.id)} style="left:${m.x != null ? m.x : (W - m.w) / 2}px;top:${m.y != null ? m.y : 60}px;width:${m.w}px${m.h ? `;height:${m.h}px` : ""}"><div class="mh">${tx(m.title)}</div><div class="mb">${m.blocks.map(blk).join('')}</div>${m.footer ? `<div class="mf">${m.footer.map((x) => `<span class="btn ${x.kind || ''}"${idA(x.id)}>${tx(x.label)}</span>`).join('')}</div>` : ''}</div>`; }); }
    } else if (d.type === 'process') {
      const p = d.panel;
      h += `<div class="proc"><div class="ppanel"${idA('pp')}><div class="timer">${tx(p.timer || '00:01:05')}</div><div class="k">${tx(p.k || 'INBOUND PROCESS')}</div><h3${idA('pp_t')}>${tx(p.title)}</h3><div class="ds"${idA('pp_d')}>${tx(p.desc || '')}</div><div class="rows"${idA('pp_rows')}>${(p.rows || []).map(([k, v], n) => `<span>${tx(k)}</span><b${idA('pp_r' + n)}>${tx(v)}</b>`).join('')}</div><div class="sp"></div>${p.warn ? `<div class="warn"${idA('pp_warn')}>△ ${tx(p.warn)}</div>` : ''}${p.cs === false ? '' : `<div class="cs"${idA('pp_cs')}>⊘ CREATE CS</div>`}<div class="end"${idA('pp_end')}>⏻ END WORK</div></div><div class="parea">${(d.body || []).map(blk).join('')}</div></div>`;
      if (d.modals) { h += '<div class="dim"></div>'; d.modals.forEach((m) => {
        h += `<div class="modal"${idA(m.id)} style="left:${m.x != null ? m.x : (W - m.w) / 2}px;top:${m.y != null ? m.y : 60}px;width:${m.w}px${m.h ? `;height:${m.h}px` : ''}"><div class="mh">${tx(m.title)}</div><div class="mb">${m.blocks.map(blk).join('')}</div>${m.footer ? `<div class="mf">${m.footer.map((x) => `<span class="btn ${x.kind || ''}"${idA(x.id)}>${tx(x.label)}</span>`).join('')}</div>` : ''}</div>`; }); }
    } else if (d.type === 'tablet') {
      h += `<div class="device"><div class="dscreen"><div class="dhead"><span class="back">‹</span>${tx(d.title || 'colo')}</div><div class="dbody">${(d.body || []).map(blk).join('')}</div>${d.modals ? '<div class="dim"></div>' : ''}${(d.modals || []).map((m) => `<div class="modal"${idA(m.id)} style="left:24px;right:24px;top:${m.y || 140}px"><div class="mh">${tx(m.title)}</div><div class="mb" style="padding-bottom:70px">${m.blocks.map(blk).join('')}</div><div class="mf">${(m.footer || []).map((x) => `<span class="btn ${x.kind || ''}"${idA(x.id)}>${tx(x.label)}</span>`).join('')}</div></div>`).join('')}</div></div>`;
    }
    h += `<div class="alert"><div class="at"></div><div class="ad"></div><div class="ab"><span class="btn p">Confirm</span></div></div>`;
    h += '<div class="hl"></div><div class="cursor"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 2l7 19 2.5-7.5L20 11z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg></div>';
    el.innerHTML = h;
    return el;
  }

  // ---- 플레이어 ----
  function play(S, root, opts) {
    DICT = opts.dict || {};
    const stage = root.querySelector('.stage');
    const screens = {};
    Object.entries(S.screens).forEach(([k, d]) => { const e = buildScreen(k, d); stage.appendChild(e); screens[k] = e; });
    const $$ = (id) => [...stage.querySelectorAll('#' + CSS.escape(id))];
    let curSc = null;
    const $ = (id) => (curSc && curSc.querySelector('#' + CSS.escape(id))) || stage.querySelector('#' + CSS.escape(id));
    // 상태 변화 대상 기록(되돌리기용). 같은 id가 여러 화면에 있으면 모두 기록
    const touched = new Map();
    const remember = (id) => $$(id).forEach((e) => { if (!touched.has(e)) touched.set(e, { html: e.innerHTML, cls: e.className }); });
    S.steps.forEach((st) => { const o = st.do || {};
      ['show', 'sel', 'hide', 'press'].forEach((k) => (o[k] || []).forEach(remember));
      Object.keys(o.set || {}).forEach(remember); Object.keys(o.html || {}).forEach(remember); Object.keys(o.cls || {}).forEach(remember); });
    const each = (id, f) => $$(id).forEach(f);
    const applyOps = (o) => {
      (o.show || []).forEach((id) => each(id, (e) => { e.classList.add('on'); if (e.classList.contains('modal')) { e.parentNode.querySelector('.dim').classList.add('on'); e.parentNode.querySelectorAll('.menu-pop.on').forEach((p) => { if (!(o.show || []).includes(p.id)) p.classList.remove('on'); }); } }));
      (o.hide || []).forEach((id) => each(id, (e) => { e.classList.remove('on'); if (e.classList.contains('modal')) { const sc = e.parentNode; if (!sc.querySelector('.modal.on')) sc.querySelector('.dim').classList.remove('on'); } }));
      (o.sel || []).forEach((id) => each(id, (e) => e.classList.add('sel')));
      Object.entries(o.set || {}).forEach(([id, v]) => each(id, (e) => { e.textContent = T(v); e.classList.add('set'); e.classList.remove('ph'); }));
      Object.entries(o.html || {}).forEach(([id, v]) => each(id, (e) => { e.innerHTML = v; }));
      Object.entries(o.cls || {}).forEach(([id, v]) => each(id, (e) => { e.className = v; }));
    };
    const rectOf = (e, sc) => { let x = 0, y = 0; const w = e.offsetWidth, h = e.offsetHeight; while (e && e !== sc) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w, h }; };
    const union = (ids, sc, p) => { const rs = ids.map((id) => rectOf($(id), sc)); const x = Math.min(...rs.map((r) => r.x)) - p, y = Math.min(...rs.map((r) => r.y)) - p; return { x, y, w: Math.max(...rs.map((r) => r.x + r.w)) + p - x, h: Math.max(...rs.map((r) => r.y + r.h)) + p - y }; };
    function camera(sc, c) {
      let s, tx0, ty0;
      if (!c || c === 'full') { s = VW / W; tx0 = 0; ty0 = 0; }
      else { const r = c.sel ? (() => { const q = rectOf(sc.querySelector(c.sel), sc); const p = c.pad != null ? c.pad : 10; return { x: q.x - p, y: q.y - p, w: q.w + 2 * p, h: q.h + 2 * p }; })() : union([].concat(c.el), sc, c.pad != null ? c.pad : 24);
        if (c.fit === 'width') { s = Math.min(VW / r.w, 1.7); tx0 = VW / 2 - (r.x + r.w / 2) * s; ty0 = c.align === 'bottom' ? VH - (r.y + r.h) * s : -r.y * s; }
        else { s = Math.min(VW / r.w, VH / r.h, 1.7); tx0 = VW / 2 - (r.x + r.w / 2) * s; ty0 = VH / 2 - (r.y + r.h / 2) * s; }
        tx0 = Math.min(0, Math.max(VW - W * s, tx0)); ty0 = Math.min(0, Math.max(VH - HT * s, ty0)); }
      sc.style.transform = `translate(${tx0}px,${ty0}px) scale(${s})`;
    }
    let i = 0, timer;
    const cap = root.querySelector('.cap'), dots = root.querySelector('.dots'), more = root.querySelector('.more');
    function render() {
      clearTimeout(timer);
      const st = S.steps[i];
      touched.forEach((v, e) => { e.innerHTML = v.html; e.className = v.cls; });
      Object.values(screens).forEach((e) => { e.querySelectorAll('.dim').forEach((d) => d.classList.remove('on')); e.querySelectorAll('.alert').forEach((a) => a.classList.remove('on')); });
      for (let k = 0; k <= i; k++) applyOps(S.steps[k].do || {});
      const key = st.screen || Object.keys(S.screens)[0];
      Object.entries(screens).forEach(([k, e]) => e.classList.toggle('active', k === key));
      const sc = screens[key]; curSc = sc;
      camera(sc, st.cam || (S.screens[key].type === 'tablet' ? { sel: '.device' } : 'full'));
      if (st.alert) { const a = sc.querySelector('.alert'); a.className = 'alert on ' + (st.alert.tone || 'ok'); a.querySelector('.at').textContent = T(st.alert.title || (st.alert.tone === 'err' ? 'Error!' : 'Success!')); a.querySelector('.ad').textContent = T(st.alert.text || ''); }
      const hl = sc.querySelector('.hl');
      if (st.hl && st.hl.length) { const r = union(st.hl, sc, 6); Object.assign(hl.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }); hl.classList.add('on'); } else hl.classList.remove('on');
      const cur = sc.querySelector('.cursor'); cur.classList.toggle('touch', S.screens[key].type === 'tablet');
      if (st.cur) { const r = rectOf($(st.cur), sc); cur.style.opacity = 1; cur.style.left = (r.x + Math.min(r.w / 2, 40)) + 'px'; cur.style.top = (r.y + r.h / 2) + 'px';
        if (st.click) timer = setTimeout(() => { cur.classList.add('down'); const t = $(st.cur); t.classList.add('pressed'); const rp = document.createElement('div'); rp.className = 'ripple'; rp.style.left = cur.style.left; rp.style.top = cur.style.top; sc.appendChild(rp);
          setTimeout(() => { cur.classList.remove('down'); t.classList.remove('pressed'); }, 180); setTimeout(() => rp.remove(), 700); }, 850); }
      else cur.style.opacity = 0;
      cap.querySelector('.stepno').textContent = i + 1;
      cap.querySelector('.t').textContent = T(st.t); cap.querySelector('.d').textContent = T(st.d);
      cap.querySelector('.prev').disabled = i === 0;
      cap.querySelector('.next').textContent = T(i === S.steps.length - 1 ? '처음으로' : '다음');
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
      const last = i === S.steps.length - 1 && opts.more && opts.more.length;
      more.classList.toggle('on', !!last);
    }
    S.steps.forEach((_, k) => { const d = document.createElement('i'); d.onclick = () => { i = k; render(); }; dots.appendChild(d); });
    cap.querySelector('.next').onclick = () => { i = i === S.steps.length - 1 ? 0 : i + 1; render(); };
    cap.querySelector('.prev').onclick = () => { if (i > 0) { i--; render(); } };
    document.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') cap.querySelector('.next').click(); if (e.key === 'ArrowLeft') cap.querySelector('.prev').click(); });
    if (opts.more && opts.more.length) more.innerHTML = `<div class="h">${tx('이럴 땐')}</div>` + opts.more.map((m) => `<a href="${m.href}">${tx(m.title)}</a>`).join('');
    requestAnimationFrame(render);
    return { go: (k) => { i = k; render(); }, count: S.steps.length };
  }
  window.CGSScenario = { play, T: (s) => T(s), setDict: (d) => { DICT = d || {}; } };
})();
