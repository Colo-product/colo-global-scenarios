/* C5 B2C 출고: 피킹 지시 → 피킹 → 패킹 → 게일로드 — 목록 열 stg 확인 12/02, 나머지는 가이드 6.3~6.6(10/26 실행) 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const r1 = (st, yn, on) => L.nbRow('r1', K.OTB, 'SO-0001', yn || 'Y', st, on), r2 = (st, on) => L.nbRow('r2', K.OTB2, 'SO-0002', 'Y', st, on);
  SCN({
    screens: {
      nb: L.nb([r1(null, 'Y', true), r2(null, true)], { modals: [L.pickModal(), L.workModal()] }),
      tp: L.tPick(),
      tp2: L.tPick({ title: 'Scan Location QR Code', sub: 'A010101 · ' + K.SKU, body: [{ type: 'infos', rows: [['Product', K.NAME], ['Qty', '1(EA)'], ['Slot', K.CART + '-1A']] }, { type: 'big', id: 'tp2_ok', label: 'CONFIRM' }] }),
      tp3: L.tPick({ title: 'Scan Packing Zone QRcode', body: [] }),
      p1: L.pack('Cart Barcode Scan', 'Scan the packing cart.', [{ type: 'illus', text: 'CART ▦' }, { type: 'scanbar', id: 'p1_s', ph: 'CART / SLOT SCAN' }]),
      p2: L.pack('Quantity Product Scan/Enter', 'Enter packing qty for each product.', [{ type: 'skuhead', sku: K.SKU, name: K.NAME }, { type: 'qtyrow', id: 'p2_q', after: '1', go: 'ENTER COMPLETED' }]),
      p3: L.pack('Packing Job Processing', 'Refer to the relevant information and proceed with Packing.', [{ type: 'infos', id: 'p3_i', rows: [['Recommended Box', 'Box S (25 × 20 × 5 cm)']] }, { type: 'wide', label: 'CHANGE PACKING INFORMATION' }, { type: 'wide', id: 'p3_ok', label: 'PACKING COMPLETE', kind: 'p' }]),
      p4: L.pack('Shipping Label Barcode Scan', 'Scan the barcode on printed invoice.', [{ type: 'qtyrow', id: 'p4_w', after: 'kg', go: 'SAVE' }, { type: 'scanbar', id: 'p4_s', ph: 'TRACKING NO. SCAN' }]),
      tg: L.tGay({ info: true }),
    },
    steps: [
      { screen: 'nb', t: '이 시나리오: B2C 주문 출고하기', d: '들어온 B2C 주문을 피킹 지시 → 작업자 배정 → 태블릿 피킹 → PC 패킹 → 태블릿 게일로드 순서로 내보내요. 시작은 Outbound > Shipment Order > Order Operations - B2C (Non-Batch)예요.', hl: ['side_1'] },
      { screen: 'nb', t: '주문을 체크하고 Picking instruction', d: '출고 신청만으로는 재고가 배정되지 않아요. 피킹 지시를 할 때 로케이션 재고가 배정돼요. 주문을 체크하고 Action > Picking instruction을 눌러요.', do: { show: ['act'] }, hl: ['r1', 'r2', 'act'], cur: 'a_pick', click: true },
      { screen: 'nb', t: '피킹 방식을 골라요', d: 'Cluster는 카트 한 대로 여러 주문을 칸별로 나눠 피킹해요. 단건은 Single이에요. Save, CONFIRM을 눌러요.', do: { show: ['pk'], sel: ['pk_cl'] }, cam: { el: 'pk', pad: 60 }, hl: ['pk_cl'], cur: 'pk_ok', click: true },
      { screen: 'nb', t: '작업자를 배정해요', d: 'Action > Worker Assignment에서 작업자를 고르고 작업(WRK…)을 체크한 뒤 SAVE를 눌러요. 작업자 태블릿에 작업이 나타나요.', do: { hide: ['pk'], show: ['wk'], set: { wk_w: 'worker01' } }, cam: { el: 'wk', pad: 60 }, hl: ['wk_w', 'wk_r'], cur: 'wk_ok', click: true },
      { screen: 'tp', t: '태블릿: 빈 카트를 스캔해요', d: 'PICKING > Cluster Picking에서 My Works(나에게 배정된 작업)를 확인하고 빈 카트 QR을 스캔한 뒤 Select를 눌러요. 쓰고 있는 카트면 「Cart is in use」가 떠요.', do: { set: { tp_s: K.CART } }, hl: ['tp_s', 'tp_r'], cur: 'tp_go', click: true },
      { screen: 'tp2', t: '로케이션 → 상품 → 칸 순서로 스캔', d: '화면 순서대로 로케이션, 상품, 칸 바코드(예: CRT-1001-2-2-1A)를 스캔하고 수량을 확인해 CONFIRM을 눌러요. 정해 준 칸과 다른 칸에 넣으면 패킹 때 맞지 않아요.', hl: ['tp_s'], cur: 'tp2_ok', click: true },
      { screen: 'tp3', t: '패킹 존을 스캔하면 피킹 끝', d: '다 꺼내면 카트를 패킹 존(ZN-PACK-…)에 두고 스캔해요.', do: { set: { tp_s: 'ZN-PACK-1' } }, hl: ['tp_s'], cur: 'tp_s', click: true, alert: { tone: 'ok', title: 'Success!', text: '' } },
      { screen: 'p1', t: 'PC 패킹: 카트와 칸을 스캔해요', d: 'Outbound > Outbound Job Processing > Regular/Single Outbound에서 START를 누르고 카트, 칸을 차례로 스캔해요. 1×1 카트면 칸은 자동으로 잡혀요.', do: { set: { p1_s: K.CART + '-1A' } }, hl: ['p1_s_w'], cur: 'p1_s_go', click: true },
      { screen: 'p2', t: '패킹 슬립과 상품을 스캔해요', d: '자동 출력된 패킹 슬립 바코드(출고 번호)를 스캔하고, 상품을 수량만큼 스캔한 뒤 ENTER COMPLETED를 눌러요. 프린터가 없으면 출고 번호를 직접 넣어도 돼요.', do: { set: { p2_q_in: '1' } }, hl: ['p2_q'], cur: 'p2_q_go', click: true },
      { screen: 'p3', t: '박스를 확인하고 PACKING COMPLETE', d: '추천 박스를 확인해요. 다른 박스를 쓰려면 CHANGE PACKING INFORMATION을 눌러요.', hl: ['p3_i'], cur: 'p3_ok', click: true },
      { screen: 'p4', t: '무게를 넣고 송장을 스캔해요', d: '무게(kg)를 넣고 SAVE를 누르면 송장이 출력돼요. 상자에 붙인 송장을 스캔하면 「Shipping label registration succeeded」가 떠요.', do: { set: { p4_w_in: '0.4', p4_s: K.TRK } }, hl: ['p4_w', 'p4_s_w'], cur: 'p4_s_go', click: true, alert: { tone: 'ok', title: 'Success!', text: 'Shipping label registration succeeded' } },
      { screen: 'tg', t: '태블릿 게일로드 스캔으로 출고 완료', d: 'OUTBOUND > Gaylord에서 송장을 스캔하고 받는 사람 · 택배사를 확인한 뒤, 택배사 게일로드 존 QR을 스캔하면 Shipped가 돼요.', do: { set: { tg_s: K.TRK } }, hl: ['tg_s'], cur: 'tg_s', click: true },
    ],
  });
})();
