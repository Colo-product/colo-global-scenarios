/* C5-e 피킹 전 보류 · 취소 — 가이드 6.9 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const cx = { id: 'cx', title: 'Outbound Cancel', w: 560, y: 150, blocks: [{ type: 'kv', items: [['Client Name', K.CL], ['Outbound No.', K.OTB2], ['Item Count', '1'], ['Outbound Type', 'B2C'], ['Method Type', 'Carrier']] }], footer: [{ id: 'cx_ok', label: 'CANCEL', kind: 'p' }] };
  SCN({
    screens: {
      nb: L.nb([L.nbRow('r1', K.OTB, 'SO-0001', 'Y'), L.nbRow('r2', K.OTB2, 'SO-0002', 'Y', null, true)]),
      so: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 0, title: 'Shipment Order', filters: [{ label: 'Date Range', value: '2026-12-02' }, { label: 'Client', value: K.CL }],
        cols: [{ h: 'Status', w: '130px' }, { h: 'Outbound No.', w: '150px' }, { h: 'Outbound Type', w: '100px' }, { h: 'SO No.', w: '100px' }, { h: 'Recipient Name' }, { h: 'Total Qty', w: '80px' }, { h: 'Cancel', w: '70px' }],
        rows: [{ id: 's2', cells: [{ id: 's2_st', html: H.badge('info', 'Order Received') }, K.OTB2, 'B2C', 'SO-0002', 'Jane Kim', '1', { id: 's2_x', html: 'ⓧ' }] }], modals: [cx] }),
    },
    steps: [
      { screen: 'nb', t: '이 시나리오: 피킹 전 보류 · 취소', d: '주문을 잠시 멈추거나(보류) 취소해요. 피킹을 시작한 뒤의 취소는 시스템이 막아 주지 않으니 피킹 전에 처리하세요.', hl: ['r2'] },
      { screen: 'nb', t: '보류: Hold/Freeze', d: '주문을 체크하고 Action > Hold/Freeze를 누르면 Order · All Order가 Pending으로 바뀌어요. 풀 때는 Off-hold예요.', do: { show: ['act'] }, hl: ['act'], cur: 'a_hold', click: true },
      { screen: 'so', t: '취소: Shipment Order에서 Cancel', d: 'Outbound > Shipment Order 목록을 오른쪽 끝까지 밀어 취소할 행의 Cancel(ⓧ)을 눌러요.', hl: ['s2_x'], cur: 's2_x', click: true },
      { screen: 'so', t: 'CANCEL → Confirm', d: '주문 정보를 확인하고 CANCEL, 「Are you sure want to cancel the order?」에서 Confirm을 눌러요. 「Order cancellation was successful」이 뜨면 끝이에요.', do: { show: ['cx'] }, cam: { el: 'cx', pad: 60 }, hl: ['cx'], cur: 'cx_ok', click: true },
      { screen: 'so', t: '피킹 뒤에 취소됐다면', d: '시스템이 막아 주지 않아요. 작업자가 알아채고 주문을 취소로 돌린 뒤, 게일로드 단계에서 상품을 Cancel Zone으로 분리해요.', do: { hide: ['cx'], html: { s2_st: H.badge('', 'Cancelled') } }, hl: ['s2_st'] },
    ],
  });
})();
