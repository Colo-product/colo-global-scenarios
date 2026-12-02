/* C8 B2B 출고(트럭) — 목록 열 stg 확인 12/02, 창 · 태블릿 · 패킹은 가이드 7.2~7.6(11/18 실행) 기준 */
(function () {
  const L = LIB.center, K = L.K, OTB = 'OTB2612020010', WRK = 'WRK2612020010';
  const cols = [{ h: '', w: '36px' }, { h: 'Client', w: '110px' }, { h: 'Status', w: '120px' }, { h: 'Outbound Type', w: '110px' }, { h: 'Outbound No.', w: '140px' }, { h: 'partial Y/N', w: '90px' }, { h: 'SO No.', w: '90px' }, { h: 'Total Qty', w: '80px' }, { h: 'Ship to / Receiver' }];
  const row = (st, on) => L.chkRow('r1', [K.CL, { id: 'r1_st', html: st }, 'Trucking/Pickup', OTB, 'N', 'SO-B2B-01', '30', 'Demo Store Gangnam'], on);
  const acts = [{ id: 'a_pick', label: 'Picking instruction' }, { label: 'Create Partial Order' }, { id: 'a_work', label: 'Worker Assignment' }, { label: 'Print picking slip' }, { id: 'a_done', label: 'B2B Complete' }, { label: 'Create B2B Order' }];
  const pk = { id: 'pk', title: 'Picking instruction', w: 860, y: 60, blocks: [{ type: 'table', id: 'pk_t', cols: [{ h: 'SKU' }, { h: 'Location No.' }, { h: 'Expiry Date' }, { h: 'Qty' }, { h: '', w: '90px' }], rows: [{ cells: ['SOCK-GRY', 'A010301', '-', '30', 'CHANGE'] }] }], footer: [{ id: 'pk_ok', label: 'SAVE', kind: 'p' }] };
  const wk = { id: 'wk', title: 'Worker Assignment', w: 560, y: 140, blocks: [{ type: 'select', id: 'wk_w', ph: 'Worker' }, { type: 'list', radio: false, items: [{ id: 'wk_r', k: WRK, v: OTB }] }], footer: [{ id: 'wk_ok', label: 'SAVE', kind: 'p' }] };
  SCN({
    screens: {
      pc: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 3, title: 'B2B Order List', filters: [{ label: 'Date Range', value: '2026-12-02' }, { label: 'Client', value: K.CL }, { label: 'Status' }], cols, rows: [row(H.badge('info', 'Order Received'), true)], pops: [L.act(acts)], modals: [pk, wk] }),
      t1: L.tab('B2B Picking', [{ type: 'dtitle', text: 'Scan Picking Slip', sub: 'My Works 1' }, { type: 'scan', id: 't1_s', ph: 'Scan Your Code' }, { type: 'list', radio: false, items: [{ id: 't1_r', k: WRK, v: OTB }] }]),
      t2: L.tab('B2B Picking', [{ type: 'dtitle', text: 'Scan Location QR Code', sub: 'CON-1003' }, { type: 'scan', id: 't2_s', ph: 'Scan Your Code' }, { type: 'infos', rows: [['Location', 'A010301'], ['SKU', 'SOCK-GRY'], ['Pick Up Qty', '30']] }, { type: 'choices', items: [{ label: 'PICKING CHOICE' }, { label: 'SKIP' }] }]),
      p1: L.b2b('Quantity Product Scan/Enter', 'Enter packing qty for each product.', [{ type: 'skuhead', sku: 'SOCK-GRY', name: 'Ankle Socks Grey' }, { type: 'qtyrow', id: 'p1_q', after: '30', go: 'ENTER COMPLETED' }], { rows: [['OUTBOUND NO.', OTB], ['WORK NO.', WRK]] }),
      p2: L.b2b('Add packing task', 'Add value-added work, or delete the empty row.', [{ type: 'table', id: 'p2_t', cols: [{ h: 'Task Type' }, { h: 'Material' }, { h: 'Qty' }, { h: '', w: '80px' }], rows: [{ id: 'p2_r', cells: ['', '', '', { id: 'p2_del', html: 'DELETE' }] }] }, { type: 'buttons', items: [{ label: 'APPEND' }, { id: 'p2_ok', label: 'ENTER COMPLETED', kind: 'p' }] }], { rows: [['OUTBOUND NO.', OTB]] }),
      p3: L.b2b('Print Carton Label', 'Add cartons and enter the total weight.', [{ type: 'form', id: 'p3_f', cols: 4, fields: [{ label: 'Pack Qty', value: '30' }, { label: 'Box Size', value: 'CTN L' }, { label: 'Weight', value: '6.2' }, { label: '', value: 'ADD' }] }, { type: 'table', cols: [{ h: 'CTN' }, { h: 'Pack Qty' }, { h: 'Weight' }], rows: [{ cells: ['CTN-1', '30', '6.2'] }] }, { type: 'form', id: 'p3_tw', cols: 1, fields: [{ label: 'Total Weight', req: true, value: '6.2' }] }, { type: 'buttons', items: [{ id: 'p3_ok', label: 'CONFIRM', kind: 'p' }] }], { rows: [['OUTBOUND NO.', OTB]] }),
      done: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 3, title: 'B2B Order List', filters: [{ label: 'Date Range', value: '2026-12-02' }, { label: 'Client', value: K.CL }, { label: 'Status' }], cols, rows: [row(H.badge('ok', 'Packed'), true)], pops: [L.act(acts)] }),
    },
    steps: [
      { screen: 'pc', t: '이 시나리오: B2B 출고(트럭)', d: '매장 · 거래처로 보내는 큰 주문을 피킹 지시 → 태블릿 피킹 → PC 패킹 → 출고 완료 순서로 처리해요. 메뉴는 Outbound > Shipment Order > Order Operations - B2B예요.', hl: ['side_3'] },
      { screen: 'pc', t: 'Picking instruction', d: '주문을 체크하고 Action > Picking instruction을 눌러요. B2B는 신청 때 재고를 따지지 않고, 여기서 배정 로케이션을 확인해요.', do: { show: ['act'] }, hl: ['r1', 'act'], cur: 'a_pick', click: true },
      { screen: 'pc', t: '로케이션을 확인하고 SAVE', d: '시스템이 배정한 로케이션 · 유통기한 · 수량이에요. CHANGE로 다른 로케이션으로 바꿀 수 있어요. SAVE를 누르면 Picking 상태가 되고 피킹 슬립 출력 창이 떠요.', do: { show: ['pk'] }, cam: { el: 'pk', pad: 30 }, hl: ['pk_t'], cur: 'pk_ok', click: true },
      { screen: 'pc', t: '작업자를 배정해요', d: 'Action > Worker Assignment에서 작업자를 고르고 작업 번호(WRK…)를 체크해 SAVE를 눌러요. 이 번호가 피킹 슬립 바코드예요.', do: { hide: ['pk'], show: ['wk'], set: { wk_w: 'worker01' } }, cam: { el: 'wk', pad: 60 }, hl: ['wk_r'], cur: 'wk_ok', click: true },
      { screen: 't1', t: '태블릿: 피킹 슬립 → 빈 컨테이너', d: 'PICKING > B2B Picking에서 피킹 슬립을 스캔하고, 빈 컨테이너(CON-…)를 스캔해요. 다른 작업에 쓰는 컨테이너면 「Cart is in use」가 떠요.', do: { set: { t1_s: WRK } }, hl: ['t1_s'], cur: 't1_r', click: true },
      { screen: 't2', t: '로케이션 → 상품 → 패킹 존', d: '로케이션과 상품을 스캔하고 「Check pick count」에서 CONFIRM, 다 꺼내면 패킹 존(ZN-PACK-…)을 스캔해요.', do: { set: { t2_s: 'A010301' } }, hl: ['t2_s'], cur: 't2_s', click: true },
      { screen: 'p1', t: 'PC 패킹: 수량 확인', d: 'Outbound Job Processing > B2B Truck Outbound에서 START, 피킹 슬립 · 패킹 슬립(OTB…)을 스캔하고 상품 수량을 넣은 뒤 ENTER COMPLETED를 눌러요.', do: { set: { p1_q_in: '30' } }, hl: ['p1_q'], cur: 'p1_q_go', click: true },
      { screen: 'p2', t: '부가 작업이 없으면 빈 줄 DELETE', d: '라벨 · 포장 같은 부가 작업이 있으면 넣고, 없으면 빈 줄을 DELETE로 지워요. 빈 줄이 남으면 「Please check your options」가 떠요.', hl: ['p2_del'], cur: 'p2_del', click: true },
      { screen: 'p3', t: '카톤을 추가하고 Total Weight', d: 'Pack Qty · Box Size · Weight를 넣고 ADD로 카톤(CTN)을 만들어요. Total Weight는 자동 합산이 안 되니 따로 넣어요. CONFIRM 후 작업자 확인 → COMPLETE를 누르면 Packed가 돼요.', hl: ['p3_f', 'p3_tw'], cur: 'p3_ok', click: true },
      { screen: 'done', t: '트럭 출발 후 B2B Complete', d: 'Packed 주문을 체크하고 Action > B2B Complete, Confirm을 누르면 Shipped가 돼요.', do: { show: ['act'] }, hl: ['r1_st', 'act'], cur: 'a_done', click: true },
    ],
  });
})();
