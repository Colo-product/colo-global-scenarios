/* C4-c 실사 수량이 다를 때 — 가이드 5.5 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const det = { id: 'cc', title: 'Cycle Count Details', w: 920, y: 40, blocks: [
    { type: 'kv', items: [['Work No', 'CC2612020001'], ['Client', K.CL], ['Work Type', 'Spot'], ['Work Reasons', 'Regular check']] },
    { type: 'table', id: 'cc_tbl', cols: [{ h: 'Location No.' }, { h: 'SKU' }, { h: 'UOM', w: '60px' }, { h: 'Actual Check Qty(UOM Qty)' }, { h: 'Actual Qty(UOM Qty)' }, { h: 'Worker' }], rows: [{ cells: [H.badge('ok', 'A010101'), K.SKU, 'EA', '12', '12', 'worker01'] }, { id: 'cc_bad', cells: ['A010102', 'TEE-WHT-M', 'EA', H.red('21'), '24', 'worker01'] }] }],
    footer: [{ id: 'cc_ok', label: 'APPROVE', kind: 'p' }] };
  const force = { id: 'fa', title: 'Confirm', w: 520, y: 220, blocks: [{ type: 'note', text: 'Some items do not match the actual inventory. Do you want to force approval?' }], footer: [{ label: 'Cancel' }, { id: 'fa_ok', label: 'Force Approve', kind: 'p' }] };
  SCN({
    screens: { pc: L.list({ nav: 'Inventory', side: L.SIDE.ic, sideOn: 1, title: 'Cycle Count List', filters: [{ label: 'Created Date', value: '2026-12-02' }, { label: 'Client', value: K.CL }, { label: 'Status' }, { label: 'Work Reasons' }],
      cols: [{ h: 'Status', w: '190px' }, { h: 'Work No' }, { h: 'Client' }, { h: 'Work Type' }, { h: 'Work Reasons' }, { h: 'Worker' }, { h: 'Created Date' }], rows: [{ id: 'r1', cells: [{ id: 'r1_st', html: H.badge('warn', 'WAITING_FOR_APPROVAL') }, 'CC2612020001', K.CL, 'Spot', 'Regular check', 'worker01', '2026-12-02'] }], modals: [det, force] }) },
    steps: [
      { screen: 'pc', t: '이 시나리오: 실사 수량이 다를 때', d: '작업자가 센 수량이 시스템 수량과 다를 때 승인하고 바로잡는 방법이에요. 메뉴는 Inventory > Inventory Control > Cycle Count예요.', hl: ['side_1'] },
      { screen: 'pc', t: '승인 대기 작업을 열어요', d: '모두 세면 WAITING_FOR_APPROVAL이 돼요. 행을 두 번 눌러 상세를 열어요.', hl: ['r1_st'], cur: 'r1_st', click: true },
      { screen: 'pc', t: '다른 행을 확인해요', d: 'Cycle Count Details 창이 열려요. Actual Check Qty는 작업자가 센 수량, Actual Qty는 시스템 수량이에요. 맞는 행은 초록색이에요. 작업자는 시스템 수량을 보지 않고 센 거라(블라인드) 다른 행을 확인해요.', do: { show: ['cc'] }, cam: { el: 'cc', pad: 30 }, hl: ['cc_bad'] },
      { screen: 'pc', t: 'APPROVE → Force Approve', d: '수량이 다른 행이 있으면 「Some items do not match the actual inventory. Do you want to force approval?」가 떠요. Force Approve를 누르면 승인돼요. 다른 로케이션의 재고는 0이 되고 실사 예외로 남아요.', do: { show: ['cc', 'fa'] }, cam: { el: 'fa', pad: 80 }, hl: ['fa'], cur: 'fa_ok', click: true },
      { screen: 'pc', t: '실물을 다시 세고 재고를 넣어요', d: '그 로케이션 실물을 다시 세어 확인한 뒤, 재고 조정(Inventory Adjustment)의 Add Item to Inventory로 실제 수량을 넣어요.', do: { html: { r1_st: H.badge('ok', 'DONE') } }, hl: ['r1_st'] },
    ],
  });
})();
