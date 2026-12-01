/* C4 재고 이동(PC 지시 → 태블릿) — 목록 열 stg 확인 12/02, 창 · 태블릿은 가이드 5.3 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const mv = { id: 'mv', title: 'Creat Moving Task', w: 1000, y: 30, blocks: [
    { type: 'lab', text: 'Select Client' }, { type: 'select', id: 'mv_cl', value: K.CL },
    { type: 'lab', text: 'Move Product List' },
    { type: 'table', id: 'mv_list', cols: [{ h: 'Location No.' }, { h: 'Product Description' }, { h: 'Lot' }, { h: 'Expiry Date' }, { h: 'UOM Type (EA Qty)' }, { h: 'Available Qty' }], rows: [{ id: 'mv_r1', cells: ['A010101', K.NAME, '-', '-', 'EA', '12'] }, { cells: ['A010102', 'Basic Tee White M', '-', '-', 'EA', '24'] }] },
    { type: 'lab', text: 'Selected Move Product' },
    { type: 'table', id: 'mv_sel', cols: [{ h: 'Product Description' }, { h: 'Location No.' }, { h: 'Moving Qty', w: '110px' }, { h: 'Moving Location', w: '150px' }, { h: 'Move Type', w: '170px' }], rows: [{ id: 'mv_s1', cells: [{ id: 'mv_s1a', html: '' }, { id: 'mv_s1b', html: '' }, { id: 'mv_q', html: '' }, { id: 'mv_loc', html: '' }, { id: 'mv_type', html: '' }] }] }],
    footer: [{ id: 'mv_save', label: 'SAVE', kind: 'p' }] };
  const loc = { id: 'ml', title: 'Move Location List', w: 520, y: 160, blocks: [{ type: 'select', value: 'Location Type: Picking · Storage' }, { type: 'list', items: [{ k: 'A010201', v: 'PICK', s: 'stock 0' }, { id: 'ml_pick', k: 'B020101', v: 'STRG', s: 'stock 0' }] }], footer: [{ id: 'ml_ok', label: 'Select', kind: 'p' }] };
  const row = (st) => ({ id: 'r1', cells: [{ id: 'r1_st', html: H.badge(st === 'Wait' ? 'warn' : 'ok', st) }, 'MV2612020001', '2026-12-02', 'Simple Stock Move', '5', 'A010101', K.NAME, 'B020101', 'worker01'] });
  const cols = [{ h: 'Status', w: '80px' }, { h: 'Work Instruction Number', w: '170px' }, { h: 'Created Date', w: '100px' }, { h: 'Move Type', w: '130px' }, { h: 'Moving Qty', w: '90px' }, { h: 'From · Location No.', w: '130px' }, { h: 'Product Description' }, { h: 'To · Location No.', w: '120px' }, { h: 'Worker Name', w: '100px' }];
  SCN({
    screens: {
      pc: L.list({ nav: 'Inventory', side: L.SIDE.ic, sideOn: 3, title: 'Moving List', filters: [{ label: 'Created Date', value: '2026-12-02' }, { label: 'Client Name' }, { label: 'Status', value: '2 Status' }, { label: 'Move Type' }], cols, rows: [], pops: [L.act([{ id: 'a_create', label: 'Create Move Work' }, { label: 'Complete Move Work' }])], modals: [mv, loc] }),
      pc2: L.list({ nav: 'Inventory', side: L.SIDE.ic, sideOn: 3, title: 'Moving List', filters: [{ label: 'Created Date', value: '2026-12-02' }, { label: 'Client Name' }, { label: 'Status', value: '2 Status' }, { label: 'Move Type' }], cols, rows: [row('Wait')] }),
      t1: L.tab('Move Work', [{ type: 'list', id: 't1_l', radio: false, items: [{ id: 't1_r', k: 'MV2612020001', v: K.SKU + ' · 5(EA)', s: 'A010101 → B020101' }] }, { type: 'big', id: 't1_go', label: 'START' }]),
      t2: L.tab('Move Work', [{ type: 'dtitle', id: 't2_t', text: 'Scan Location QR Code', sub: 'From A010101' }, { type: 'scan', id: 't2_s', ph: 'Scan Your Code' }, { type: 'infos', rows: [['SKU', K.SKU], ['Qty', '5(EA)'], ['To Location', 'B020101']] }, { type: 'big', id: 't2_ok', label: 'CONFIRM' }]),
      done: L.list({ nav: 'Inventory', side: L.SIDE.ic, sideOn: 3, title: 'Moving List', filters: [{ label: 'Created Date', value: '2026-12-02' }, { label: 'Client Name' }, { label: 'Status', value: '2 Status' }, { label: 'Move Type' }], cols, rows: [row('DONE')] }),
    },
    steps: [
      { screen: 'pc', t: '이 시나리오: 재고를 다른 로케이션으로 옮기기', d: 'PC에서 이동 작업을 만들고, 작업자가 태블릿으로 실제로 옮겨요. 메뉴는 Inventory > Inventory Control > Relocation이에요.', hl: ['side_3'] },
      { screen: 'pc', t: '언제 쓰나요', d: '보관 위치를 정리하거나, 폐기 존 · 반품 존으로 옮길 때 써요. 지시 없이 바로 옮기려면 태블릿 Simple Move가 더 빨라요.', hl: ['tbl'] },
      { screen: 'pc', t: 'Action > Create Move Work', d: 'Action을 누르고 Create Move Work를 골라요.', do: { show: ['act'] }, hl: ['tb_action', 'act'], cur: 'a_create', click: true },
      { screen: 'pc', t: '화주와 옮길 재고를 골라요', d: 'Select Client에서 화주를 고르고 Move Product List에서 옮길 재고 행을 눌러요. 여러 행을 골라 한 번에 만들 수 있어요. Move Product List는 상품명으로 찾아요.', do: { show: ['mv'], sel: ['mv_r1'], html: { mv_s1a: K.NAME, mv_s1b: 'A010101' } }, cam: { el: 'mv', pad: 20 }, hl: ['mv_r1', 'mv_sel'], cur: 'mv_r1', click: true },
      { screen: 'pc', t: '수량 · 도착 로케이션 · 이동 유형', d: 'Moving Qty를 넣고 Moving Location 칸을 눌러 도착 로케이션을 고른 뒤 Select를 눌러요. 등록된 로케이션만 고를 수 있어요. 비우면 「Required request parameter does not exist」가 떠요.', do: { show: ['mv', 'ml'], sel: ['ml_pick'], html: { mv_s1a: K.NAME, mv_s1b: 'A010101', mv_q: '5' } }, cam: { el: 'ml', pad: 60 }, hl: ['ml_pick'], cur: 'ml_ok', click: true },
      { screen: 'pc', t: 'Move Type을 고르고 SAVE', d: 'Simple Stock Move(단순 이동) · Move for Disposal(폐기 존으로) · Move to Return Zone(반품 존으로) 중 골라요. SAVE를 누르면 행마다 Wait 작업이 생겨요.', do: { hide: ['ml'], show: ['mv'], html: { mv_s1a: K.NAME, mv_s1b: 'A010101', mv_q: '5', mv_loc: 'B020101', mv_type: 'Simple Stock Move' } }, cam: { el: 'mv', pad: 20 }, hl: ['mv_sel'], cur: 'mv_save', click: true },
      { screen: 'pc2', t: '작업이 Wait로 생겨요', d: '만든 작업은 작업자 배정 없이 태블릿 INVENTORY > Move Work에 바로 나와요. 지우려면 체크하고 Cancel을 눌러요.', hl: ['r1'] },
      { screen: 't1', t: '태블릿에서 START', d: 'INVENTORY > Move Work에서 작업을 고르고 START를 눌러요.', hl: ['t1_r'], cur: 't1_go', click: true },
      { screen: 't2', t: '출발 → 상품 → 도착 순서로 스캔', d: '출발 로케이션과 상품을 스캔하면 수량(예: 5(EA))이 떠요. CONFIRM을 누르고 도착 로케이션을 스캔하면 끝나요.', do: { set: { t2_s: 'A010101' } }, hl: ['t2_s'], cur: 't2_ok', click: true },
      { screen: 'done', t: 'PC 목록에서 확인해요', d: '작업 상태가 DONE으로 바뀌고 재고가 도착 로케이션으로 옮겨져요.', hl: ['r1_st'] },
    ],
  });
})();
