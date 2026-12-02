/* C9 반품 접수 → 재입고 — 가이드 8.1 · 8.2(11/10 실행) 기준 */
(function () {
  const L = LIB.center, K = L.K, RTN = 'RTN26120201';
  const cols = [{ h: 'Return No.', w: '130px' }, { h: 'Damages Y/N', w: '100px' }, { h: 'Client Name', w: '120px' }, { h: 'Status', w: '180px' }, { h: 'Original Outbound No.', w: '170px' }, { h: 'Recipient Name' }];
  const lst = (st, tone) => L.list({ nav: 'Inbound', side: L.SIDE.ret, sideOn: 1, title: 'Return List', filters: [{ label: 'Received Date', value: '2026-12-02' }, { label: 'Status', value: '6 Status' }], cols, rows: [{ id: 'r1', cells: [RTN, 'N', K.CL, { id: 'r1_st', html: H.badge(tone, st) }, K.OTB, 'Demo Customer'] }], pops: [L.act([{ id: 'a_new', label: 'Create Return' }, { id: 'a_cont', label: 'Confirm Order Processing' }])] });
  const rp = (title, desc, body) => L.proc('Return Processing', { title, desc, rows: [['RETURN NO.', RTN], ['OUTBOUND NO.', K.OTB]], cs: false, timer: '00:00:20' }, body);
  SCN({
    screens: {
      l0: Object.assign(lst('Wait', ''), {}),
      r1: rp('Tracking Barcode or Packing Slip Scan', 'Scan the original shipping label or packing slip.', [{ type: 'illus', text: 'LABEL ▥' }, { type: 'scanbar', id: 'r1_s', ph: 'TRACKING NO. / PACKING SLIP', btn: 'CONFIRM' }, { type: 'buttons', items: [{ label: 'SKIP' }] }]),
      r2: rp('Register return information.', 'Please register the product information to return.', [{ type: 'skuhead', sku: K.SKU, name: K.NAME }, { type: 'form', id: 'r2_f', cols: 2, fields: [{ label: 'Normal Qty', value: '1' }, { label: 'Damaged Qty', value: '0' }] }, { type: 'buttons', items: [{ id: 'r2_ok', label: 'SAVE', kind: 'p' }] }]),
      r3: rp('Confirmation', 'Choose whether the seller needs to confirm.', [{ type: 'choices', id: 'r3_c', items: [{ id: 'r3_req', label: 'CONFIRMATION REQUIRED' }, { label: 'NO CONFIRMATION' }] }]),
      r4: rp('Return Zone Scan', 'Scan the return zone barcode.', [{ type: 'illus', text: 'RETURN ZONE ▦' }, { type: 'scanbar', id: 'r4_s', ph: 'ZN-RETN-…', btn: 'CONFIRM' }]),
      l1: lst('Return Order Approved', 'ok'),
      c1: rp('Cart Barcode Scan', 'Scan the item, confirm qty, then scan the return cart and slot.', [{ type: 'skuhead', sku: K.SKU, name: K.NAME }, { type: 'qtyrow', id: 'c1_q', after: 'Return Qty 1', go: 'ENTER COMPLETED' }, { type: 'scanbar', id: 'c1_s', ph: 'RCRT-…', btn: 'CONFIRM' }]),
      t1: L.tab('Return Processing', [{ type: 'dtitle', text: 'Scan Location QR Code', sub: 'RCRT-1001-1-8-1A' }, { type: 'scan', id: 't1_s', ph: 'Scan Your Code' }, { type: 'infos', rows: [['SKU', K.SKU], ['Current Location', 'A010101 · 12(EA)']] }], [{ id: 't1_m', title: 'A010101', y: 220, blocks: [{ type: 'infos', rows: [['Remain Qty', '1(EA)']] }, { type: 'select', id: 't1_q', ph: 'Qty' }], footer: [{ label: 'CANCEL' }, { id: 't1_ok', label: 'CONFIRM', kind: 'p' }] }]),
      l2: lst('Complete', 'ok'),
    },
    steps: [
      { screen: 'l0', t: '이 시나리오: 반품 접수부터 재입고까지', d: '돌아온 상품을 접수해 반품 존에 두고, 화주가 승인하면 리턴 카트로 옮겨 로케이션에 다시 넣어요. 메뉴는 Inbound > Receipt/Return Order > Return Inquiry예요.', hl: ['side_1'] },
      { screen: 'l0', t: 'Action > Create Return', d: '새 반품은 Create Return, 접수하다 멈춘 반품은 Confirm Order Processing으로 이어서 해요.', do: { show: ['act'] }, hl: ['act'], cur: 'a_new', click: true },
      { screen: 'r1', t: '원래 송장을 스캔해요', d: '원래 송장이나 패킹 슬립을 스캔하고 CONFIRM을 눌러요. 송장이 없으면 SKIP을 눌러요.', do: { set: { r1_s: K.TRK } }, hl: ['r1_s_w'], cur: 'r1_s_go', click: true },
      { screen: 'r2', t: '상품과 정상 · 파손 수량', d: '반품 상품을 스캔하고 LOT · 유통기한을 고른 뒤 정상 · 파손 수량을 넣고 SAVE를 눌러요.', hl: ['r2_f'], cur: 'r2_ok', click: true },
      { screen: 'r3', t: '화주 확인이 필요한지 골라요', d: '화주 승인이 필요하면 CONFIRMATION REQUIRED를 골라요. 화주가 승인할 때까지 Waiting Approval로 기다려요.', hl: ['r3_c'], cur: 'r3_req', click: true },
      { screen: 'r4', t: '반품 존을 꼭 스캔해요', d: '반품 존(예: ZN-RETN-1)을 스캔해야 접수가 끝나요. 빠뜨리면 화주가 승인할 때 「The status cannot be changed」가 떠요.', do: { set: { r4_s: 'ZN-RETN-1' } }, hl: ['r4_s_w'], cur: 'r4_s_go', click: true },
      { screen: 'l1', t: '화주 승인 후 리턴 카트에 담아요', d: '화주가 승인하면 Return Order Approved가 돼요. Action > Confirm Order Processing에서 반품 번호를 스캔해 이어서 처리해요.', do: { show: ['act'] }, hl: ['r1_st', 'act'], cur: 'a_cont', click: true },
      { screen: 'c1', t: '수량 확인 → 리턴 카트 · 칸 스캔', d: '상품을 스캔하고 실제 수량을 넣어 ENTER COMPLETED, 리턴 카트(RCRT-…)와 칸(예: RCRT-1001-1-8-1A)을 스캔해요. 상태가 Restock Processing이 돼요.', do: { set: { c1_q_in: '1', c1_s: 'RCRT-1001-1-8' } }, hl: ['c1_q', 'c1_s_w'], cur: 'c1_s_go', click: true },
      { screen: 't1', t: '태블릿: 로케이션에 넣어요', d: 'RECEIVING/RETURN > Return Processing에서 리턴 카트 · 칸 · 상품을 스캔하고, 넣을 로케이션을 스캔해요. 수량을 넣고 CONFIRM을 누르면 Success가 떠요.', do: { set: { t1_s: 'A010101', t1_q: '1' }, show: ['t1_m'] }, hl: ['t1_m'], cur: 't1_ok', click: true },
      { screen: 'l2', t: 'Complete로 끝나요', d: '상태가 Complete로 바뀌고 재고에 다시 들어가요. 기본 검색(6 Status)에는 Complete가 빠져 있어서 Status를 All로 바꿔 찾아요.', hl: ['r1_st'] },
    ],
  });
})();
