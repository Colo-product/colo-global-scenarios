/* C6-b 송장 안 뽑은 주문이 남았을 때 — 가이드 6.8 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const bp = { id: 'bp', title: 'Batch Packing', w: 1000, y: 40, blocks: [
    { type: 'buttons', align: 'left', items: [{ id: 'bp_sel', label: 'SELECTED OUTBOUND ISSUANCE', kind: 'p' }] },
    { type: 'table', id: 'bp_tbl', cols: [{ h: '', w: '36px' }, { h: 'Outbound No.' }, { h: 'Label Status' }, { h: 'Packing Start / Reprint', w: '160px' }, { h: 'Label Issuance', w: '110px' }], rows: [{ cells: [H.chk(), 'OTB2612020001', H.badge('ok', 'Invoice complete'), 'PRINT', '-'] }, { id: 'bp_r2', cells: [{ id: 'bp_c2', html: H.chk() }, 'OTB2612020002', { id: 'bp_s2', html: H.badge('', 'Before the request') }, '-', { id: 'bp_i2', html: 'ISSUANCE' }] }] }], footer: [{ label: 'Close' }] };
  SCN({
    screens: { pc: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 2, title: 'Batch Order List', filters: [{ label: 'Client', value: K.CL }], cols: [{ h: 'Batch Seq' }, { h: 'Status' }, { h: 'Order Count' }], rows: [{ cells: ['3080', H.badge('info', 'Picking'), '6'] }], modals: [bp] }) },
    steps: [
      { screen: 'pc', t: '이 시나리오: 송장 안 뽑은 주문이 남았을 때', d: 'Batch Complete를 눌렀는데 「There are unprocessed orders. please check.」가 뜨면 송장이 발행되지 않은 주문이 남은 거예요.', alert: { tone: 'err', title: 'Error!', text: 'There are unprocessed orders. please check.' } },
      { screen: 'pc', t: 'Batch Packing에서 남은 주문을 찾아요', d: 'Action > Batch Packing을 열면 상태가 Before the request인 주문이 남아 있어요.', do: { show: ['bp'] }, cam: { el: 'bp', pad: 20 }, hl: ['bp_r2'] },
      { screen: 'pc', t: '남은 주문을 발행해요', d: '남은 주문을 체크하고 SELECTED OUTBOUND ISSUANCE를 누르거나, 그 행의 ISSUANCE를 눌러요. 모두 Invoice complete가 되면 다시 Batch Complete를 눌러요.', do: { show: ['bp'], html: { bp_c2: H.chk(true) } }, cam: { el: 'bp', pad: 20 }, hl: ['bp_r2', 'bp_sel'], cur: 'bp_sel', click: true },
    ],
  });
})();
