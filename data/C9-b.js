/* C9-b 폐기 출고하기 — 목록 열 stg 확인 12/02, 나머지는 가이드 8.3(11/12 실행) 기준 */
(function () {
  const L = LIB.center, K = L.K, DSP = 'DISP2612020001';
  const cols = [{ h: '', w: '36px' }, { h: 'Requested Date', w: '120px' }, { h: 'Client', w: '120px' }, { h: 'Status', w: '100px' }, { h: 'SKU, Product Description' }, { h: 'Work No', w: '150px' }, { h: 'Total Qty', w: '80px' }, { h: 'Complete Date', w: '130px' }, { h: 'Cancel', w: '60px' }];
  const row = (st, on, done) => L.chkRow('r1', ['2026-12-02', K.CL, { id: 'r1_st', html: st }, K.SKU + ' · ' + K.NAME, DSP, '2', done || '-', 'ⓧ'], on);
  const acts = [{ id: 'a_new', label: 'Disposal Work Create' }, { id: 'a_work', label: 'Worker Assignment' }];
  const mk = { id: 'mk', title: 'Disposal Work Create', w: 1000, y: 30, blocks: [
    { type: 'form', cols: 4, fields: [{ label: 'Client', value: K.CL }, { label: 'Order Request Day', value: '2026-12-03' }, { label: 'Shipping Method', value: 'DISPOSAL' }, { label: 'Recipient Name', req: true, value: 'Disposal' }] },
    { type: 'cols', items: [{ title: 'Selected', blocks: [{ type: 'table', cols: [{ h: 'SKU' }, { h: 'Location' }, { h: 'Disposal Qty' }], rows: [{ cells: [{ id: 'mk_s', html: '' }, { id: 'mk_l', html: '' }, { id: 'mk_q', html: '' }] }] }] }, { id: 'mk_r', title: 'Disposal Zone Stock', blocks: [{ type: 'table', cols: [{ h: 'SKU' }, { h: 'Location' }, { h: 'Qty' }], rows: [{ id: 'mk_p', cells: [K.SKU, 'ZN-DISP-1', '2'] }] }] }] }],
    footer: [{ id: 'mk_ok', label: 'SAVE', kind: 'p' }] };
  const wk = { id: 'wk', title: 'Worker Assignment', w: 520, y: 160, blocks: [{ type: 'select', id: 'wk_w', ph: 'Worker' }, { type: 'list', radio: false, items: [{ k: DSP, v: K.SKU + ' · 2' }] }], footer: [{ id: 'wk_ok', label: 'SAVE', kind: 'p' }] };
  const det = { id: 'det', title: 'Work Detail', w: 640, y: 120, blocks: [{ type: 'kv', items: [['Work No', DSP], ['Status', 'PACK'], ['SKU', K.SKU], ['Qty', '2']] }], footer: [{ label: 'SAVE' }, { id: 'det_ok', label: 'APPROVE', kind: 'p' }] };
  const lst = (r, m) => L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 4, title: 'Disposal Work List', filters: [{ label: 'Requested Date', value: '2026-12-02 - 2026-12-03' }, { label: 'Client', value: K.CL }, { label: 'Status' }], cols, rows: r, pops: [L.act(acts)], modals: m });
  SCN({
    screens: {
      pc: lst([], [mk]),
      pc2: lst([row(H.badge('warn', 'WAIT'), true)], [wk]),
      t1: L.tab('Disposal Picking', [{ type: 'dtitle', text: 'Scan Location QR Code', sub: DSP }, { type: 'scan', id: 't1_s', ph: 'Scan Your Code' }, { type: 'infos', rows: [['Location', 'ZN-DISP-1'], ['SKU', K.SKU], ['Qty', '2']] }, { type: 'choices', items: [{ label: 'TAKE PICTURE' }, { label: 'SKIP' }] }, { type: 'big', id: 't1_ok', label: 'COMPLETE' }]),
      pc3: lst([row(H.badge('info', 'PACK'))], [det]),
      pc4: lst([row(H.badge('ok', 'DONE'), false, '2026-12-03 10:12')]),
    },
    steps: [
      { screen: 'pc', t: '이 시나리오: 폐기 출고하기', d: '폐기 존(ZN-DISP-…)에 모인 재고를 실제로 내보내 재고에서 빼요. 일반 로케이션 재고는 먼저 재고 이동(Move for Disposal)으로 폐기 존에 옮겨요. 메뉴는 Outbound > Shipment Order > Order Disposal이에요.', hl: ['side_4'] },
      { screen: 'pc', t: 'Action > Disposal Work Create', d: '화주 · 요청일(오늘 이후)을 고르고 Recipient Name을 넣어요. Shipping Method는 DISPOSAL로 고정이에요.', do: { show: ['act'] }, hl: ['act'], cur: 'a_new', click: true },
      { screen: 'pc', t: '폐기할 재고를 골라 SAVE', d: '오른쪽 폐기 존 재고에서 행을 체크해 왼쪽으로 옮기고 Disposal Qty를 넣은 뒤 SAVE를 눌러요. WAIT 상태의 폐기 작업(DISP…)이 생겨요.', do: { show: ['mk'], sel: ['mk_p'], html: { mk_s: K.SKU, mk_l: 'ZN-DISP-1', mk_q: '<b>2</b>' } }, cam: { el: 'mk', pad: 20 }, hl: ['mk_p'], cur: 'mk_ok', click: true },
      { screen: 'pc2', t: '작업자를 배정해요', d: '요청일을 내일로 넣었다면 Requested Date 끝 날짜를 늘려야 보여요. 작업을 체크하고 Action > Worker Assignment에서 작업자를 골라 SAVE를 눌러요. PICK 상태가 돼요.', do: { show: ['wk'], set: { wk_w: 'worker01' } }, cam: { el: 'wk', pad: 60 }, hl: ['wk'], cur: 'wk_ok', click: true },
      { screen: 't1', t: '태블릿 Disposal Picking', d: 'PICKING > Disposal Picking에서 폐기 슬립(DISP…), 폐기 존, 상품을 스캔하고 「Please check qty.」에서 CONFIRM, 사진을 찍거나 SKIP한 뒤 COMPLETE를 눌러요. 상태가 PACK이 돼요.', do: { set: { t1_s: 'ZN-DISP-1' } }, hl: ['t1_s'], cur: 't1_ok', click: true },
      { screen: 'pc3', t: 'PC에서 APPROVE', d: '태블릿에서 끝내도 아직 PACK이에요. 행을 두 번 눌러 Work Detail에서 APPROVE를 눌러요. SAVE는 내용만 저장해요.', do: { show: ['det'] }, cam: { el: 'det', pad: 60 }, hl: ['det_ok'], cur: 'det_ok', click: true },
      { screen: 'pc4', t: 'DONE이면 끝', d: '상태가 DONE이 되고 재고에서 빠져요.', hl: ['r1_st'] },
    ],
  });
})();
