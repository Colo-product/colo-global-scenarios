/* C6 배치로 출고하기 — 목록 열 stg 확인 12/02, 창 · 태블릿은 가이드 6.8(11/18 실행) 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const cols = [{ h: '', w: '36px' }, { h: 'Date Requested', w: '120px' }, { h: 'Client', w: '110px' }, { h: 'Status', w: '130px' }, { h: 'Batch Seq', w: '90px' }, { h: 'Order Count', w: '90px' }, { h: 'Product Composition' }, { h: 'Ordered Qty', w: '90px' }, { h: 'Worker', w: '90px' }];
  const row = (st, on) => L.chkRow('b1', ['2026-12-02', K.CL, { id: 'b1_st', html: st }, '3080', { id: 'b1_cnt', html: '6' }, K.SKU + ' × 1', '6', 'worker01'], on);
  const mk = { id: 'mk', title: 'Create Batch', w: 460, y: 150, blocks: [{ type: 'form', cols: 1, fields: [{ id: 'mk_to', label: 'To Date', value: '2026-12-02 14:00' }, { id: 'mk_cl', label: 'Select Client', ph: 'Client' }] }], footer: [{ id: 'mk_ok', label: 'Create Batch', kind: 'p' }] };
  const bp = { id: 'bp', title: 'Batch Packing', w: 1000, y: 40, blocks: [
    { type: 'kv', items: [['Batch Seq', '3080'], ['Product Composition', 'Single SKU']] },
    { type: 'kv', id: 'bp_box', hi: true, items: [['Box', 'Box S'], ['Size', '25 × 20 × 5'], ['Weight', '0.4 kg']] },
    { type: 'buttons', align: 'left', items: [{ id: 'bp_all', label: 'ALL SHIPPING LABEL ISSUANCE', kind: 'p' }] },
    { type: 'table', id: 'bp_tbl', cols: [{ h: 'Outbound No.' }, { h: 'SO No.' }, { h: 'Recipient Name' }, { h: 'Label Status' }, { h: 'Tracking No.' }, { h: 'Label Issuance', w: '110px' }], rows: [1, 2, 3].map((n) => ({ id: 'bp_r' + n, cells: ['OTB261202000' + n, 'SO-000' + n, 'Customer ' + n, { id: 'bp_s' + n, html: H.badge('', 'Before the request') }, '-', H.badge('', 'ISSUANCE')] })) }],
    footer: [{ label: 'Close' }] };
  const bc = { id: 'bc', title: 'Batch Complete', w: 600, y: 120, blocks: [{ type: 'kv', items: [['Batch Seq', '3080']] }, { type: 'form', cols: 1, fields: [{ label: 'Job application time (min)', value: '35' }, { id: 'bc_w', label: 'Search for workers', ph: 'Worker' }] }, { type: 'table', cols: [{ h: 'User ID' }, { h: 'First Name' }, { h: 'Last Name' }, { h: 'Delete', w: '60px' }], rows: [{ cells: ['worker01', 'Alex', 'Kim', 'ⓧ'] }] }], footer: [{ id: 'bc_ok', label: 'Batch Complete', kind: 'p' }] };
  SCN({
    screens: {
      pc: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 2, title: 'Batch Order List', filters: [{ label: 'Date Requested', value: '2026-12-02' }, { label: 'Client', value: K.CL }, { label: 'Status' }], cols, rows: [],
        pops: [L.act([{ id: 'a_mk', label: 'Create Batch' }, { id: 'a_pick', label: 'Picking instruction' }, { id: 'a_bp', label: 'Batch Packing' }, { id: 'a_bc', label: 'Batch Complete' }, { label: 'Batch Release' }])], modals: [mk] }),
      pc2: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 2, title: 'Batch Order List', filters: [{ label: 'Date Requested', value: '2026-12-02' }, { label: 'Client', value: K.CL }, { label: 'Status' }], cols, rows: [row(H.badge('info', 'Order Received'), true)],
        pops: [L.act([{ label: 'Create Batch' }, { id: 'a_pick', label: 'Picking instruction' }, { id: 'a_bp', label: 'Batch Packing' }, { id: 'a_bc', label: 'Batch Complete' }, { label: 'Batch Release' }])], modals: [bp, bc] }),
      tb: L.tab('Batch Picking', [{ type: 'dtitle', text: 'Scan Location QR Code', sub: 'BATCH-3080' }, { type: 'scan', id: 'tb_s', ph: 'Scan Your Code' }, { type: 'infos', rows: [['Location', 'A010101'], ['SKU', K.SKU], ['Qty', '6']] }, { type: 'big', id: 'tb_ok', label: 'CONFIRM' }]),
    },
    steps: [
      { screen: 'pc', t: '이 시나리오: 배치로 출고하기', d: '같은 화주의 같은 상품 · 같은 수량 주문(5건 이상)을 하나로 묶어 한 번에 피킹 · 포장해요. 메뉴는 Outbound > Shipment Order > Order Operations - B2C (Batch)예요.', hl: ['side_2'] },
      { screen: 'pc', t: 'Action > Create Batch', d: 'To Date(이 시각까지 수집된 주문)와 화주를 고르고 Create Batch를 눌러요. 보류한 주문과 피킹 지시가 끝난 주문은 빠져요.', do: { show: ['mk'], set: { mk_cl: K.CL } }, cam: { el: 'mk', pad: 70 }, hl: ['mk'], cur: 'mk_ok', click: true },
      { screen: 'pc2', t: '배치가 한 줄로 생겨요', d: 'Batch Seq(배치 번호) · Order Count(묶인 주문 수) · Product Composition(상품 구성)을 확인해요. 잘못 만들었으면 Batch Release로 풀어요.', hl: ['b1'] },
      { screen: 'pc2', t: '피킹 지시 → 태블릿 Batch Picking', d: 'Action > Picking instruction에서 작업자를 고르고 SAVE를 눌러요. 태블릿 PICKING > Batch Picking에서 배치 바코드(BATCH-3080 형식)를 스캔해요.', do: { show: ['act'] }, hl: ['act'], cur: 'a_pick', click: true },
      { screen: 'tb', t: '로케이션 → 상품 → 패킹존', d: '안내된 로케이션과 상품을 스캔하고 배치 전체 수량(예: 6)을 확인해 CONFIRM, 패킹존(ZN-PACK-…)을 스캔해요. 목록의 ID 숫자만 넣으면 「The barcodes do not match」가 떠요.', do: { set: { tb_s: 'A010101' } }, hl: ['tb_s'], cur: 'tb_ok', click: true },
      { screen: 'pc2', t: 'Batch Packing: 박스 확인 후 전체 발행', d: '배치를 체크하고 Action > Batch Packing을 눌러요. 박스 · 크기 · 무게를 확인하고 ALL SHIPPING LABEL ISSUANCE를 눌러요. 첫 발행 뒤에는 박스 · 무게를 바꿀 수 없어요.', do: { show: ['bp'] }, cam: { el: 'bp', pad: 20 }, hl: ['bp_box', 'bp_all'], cur: 'bp_all', click: true },
      { screen: 'pc2', t: '모두 Invoice complete인지 확인', d: '발행 상태가 Before the request → Requesting → Invoice complete로 바뀌어요. 한 건이라도 발행하면 버튼이 SELECTED OUTBOUND ISSUANCE로 바뀌어요.', do: { show: ['bp'], html: { bp_s1: H.badge('ok', 'Invoice complete'), bp_s2: H.badge('ok', 'Invoice complete'), bp_s3: H.badge('ok', 'Invoice complete'), bp_all: 'SELECTED OUTBOUND ISSUANCE' } }, cam: { el: 'bp', pad: 20 }, hl: ['bp_tbl'] },
      { screen: 'pc2', t: 'Batch Complete', d: 'Action > Batch Complete에서 작업 시간을 확인하고 작업자를 골라 Batch Complete를 눌러요. 배치와 주문이 Packed가 돼요. 이후 태블릿 Gaylord에서 스캔하면 Shipped예요.', do: { hide: ['bp'], show: ['bc'], set: { bc_w: 'worker01' } }, cam: { el: 'bc', pad: 70 }, hl: ['bc'], cur: 'bc_ok', click: true },
    ],
  });
})();
