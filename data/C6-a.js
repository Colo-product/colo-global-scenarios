/* C6-a 「No outbound history」 — 가이드 6.8 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const mk = { id: 'mk', title: 'Create Batch', w: 460, y: 150, blocks: [{ type: 'form', cols: 1, fields: [{ label: 'To Date', value: '2026-12-02 14:00' }, { label: 'Select Client', value: K.CL }] }], footer: [{ id: 'mk_ok', label: 'Create Batch', kind: 'p' }] };
  SCN({
    screens: { pc: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 2, title: 'Batch Order List', filters: [{ label: 'Date Requested' }, { label: 'Client' }], cols: [{ h: 'Batch Seq' }, { h: 'Order Count' }, { h: 'Product Composition' }], rows: [], modals: [mk] }) },
    steps: [
      { screen: 'pc', t: '이 시나리오: 「No outbound history」가 뜰 때', d: 'Create Batch를 눌렀는데 배치로 묶을 주문이 없으면 떠요.', do: { show: ['mk'] }, cam: { el: 'mk', pad: 70 }, cur: 'mk_ok', click: true, alert: { tone: 'err', title: 'Error!', text: 'No outbound history' } },
      { screen: 'pc', t: '이 조건을 확인해요', d: '· 같은 화주의 B2C 주문이에요?\n· 상품 구성과 수량이 같은 주문이 5건 이상이에요? (4건 이하면 안 묶여요)\n· Order Collection Time이 To Date보다 이전이에요?\n· Order Received 상태이고 보류(Hold/Freeze)가 아니에요?', do: { show: ['mk'] }, cam: { el: 'mk', pad: 70 }, hl: ['mk'] },
    ],
  });
})();
