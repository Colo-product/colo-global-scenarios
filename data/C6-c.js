/* C6-c 「Packed weight missing」 — 가이드 6.8 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const bp = { id: 'bp', title: 'Batch Packing', w: 1000, y: 40, blocks: [
    { type: 'search', id: 'bp_f', sel: 'Search Outbound No.', ph: 'OTB2612020001' },
    { type: 'buttons', align: 'left', items: [{ id: 'bp_all', label: 'ALL SHIPPING LABEL ISSUANCE', kind: 'p' }] },
    { type: 'table', cols: [{ h: 'Outbound No.' }, { h: 'Label Status' }], rows: [{ cells: ['OTB2612020001', H.badge('', 'Before the request')] }] }], footer: [{ label: 'Close' }] };
  SCN({
    screens: { pc: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 2, title: 'Batch Order List', filters: [{ label: 'Client', value: K.CL }], cols: [{ h: 'Batch Seq' }, { h: 'Status' }, { h: 'Order Count' }], rows: [{ cells: ['3080', H.badge('info', 'Picking'), '6'] }], modals: [bp] }) },
    steps: [
      { screen: 'pc', t: '이 시나리오: 「Packed weight missing」이 뜰 때', d: '배치 패킹에서 송장을 발행하려는데 「Packed weight missing or not positive」가 뜨는 경우예요.', alert: { tone: 'err', title: 'Error!', text: 'Packed weight missing or not positive' } },
      { screen: 'pc', t: '왜 생기나요', d: '첫 발행 때 주문 검색으로 일부만 보이게 하고 ALL을 누르면, 그 주문만 발행되고 나머지 주문은 무게가 저장되지 않아요.', do: { show: ['bp'], set: { bp_f_in: 'OTB2612020001' } }, cam: { el: 'bp', pad: 20 }, hl: ['bp_f', 'bp_all'] },
      { screen: 'pc', t: '이렇게 해요', d: '첫 발행은 검색 없이 배치 전체로 하세요. 이미 생겼다면 COLO에 문의하세요.', do: { show: ['bp'] }, cam: { el: 'bp', pad: 20 }, hl: ['bp_all'] },
    ],
  });
})();
