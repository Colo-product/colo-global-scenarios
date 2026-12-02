/* C5-c 작업자 바꾸기 · 작업 취소 — Work Inquiry 열 stg 확인 12/02, 동작은 가이드 6.3 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const chg = { id: 'cw', title: 'Change Worker', w: 500, y: 180, blocks: [{ type: 'lab', text: 'Change Worker *' }, { type: 'select', id: 'cw_w', ph: 'Select Here' }, { type: 'lab', text: 'WORK 1' }, { type: 'kv', items: [['Work No', K.WRK], ['Current Worker', 'worker01'], ['SO No.', K.SO]] }], footer: [{ id: 'cw_ok', label: 'SAVE', kind: 'p' }] };
  const cxl = { id: 'cx', title: 'Confirm', w: 440, y: 240, blocks: [{ type: 'note', text: '작업 취소 확인' }], footer: [{ label: 'Cancel' }, { id: 'cx_ok', label: 'Confirm', kind: 'p' }] };
  SCN({
    screens: { w: L.list({ nav: 'Outbound', tab: 'Work Inquiry', side: L.SIDE.work, title: 'Pick/Pack Work List', filters: [{ label: 'Work Create Time', value: '2026-12-02' }, { label: 'Client', value: K.CL }, { label: 'Status' }, { label: 'Task Type' }],
      cols: [{ h: '', w: '36px' }, { h: 'Client' }, { h: 'Status', w: '100px' }, { h: 'Work No', w: '140px' }, { h: 'Task Type', w: '90px' }, { h: 'Cart No.', w: '110px' }, { h: 'SO No.', w: '100px' }, { h: 'Worker', w: '90px' }, { h: 'Order Count', w: '90px' }, { h: 'Cancel', w: '60px' }],
      rows: [L.chkRow('r1', [K.CL, H.badge('info', 'Assigned'), K.WRK, 'Cluster', '-', K.SO, { id: 'r1_w', html: 'worker01' }, '2', { id: 'r1_x', html: 'ⓧ' }], true)],
      pops: [L.act([{ id: 'a_cw', label: 'Change Worker' }])], modals: [chg, cxl] }) },
    steps: [
      { screen: 'w', t: '이 시나리오: 작업자 바꾸기 · 작업 취소', d: '배정한 피킹 작업의 작업자를 바꾸거나 작업을 취소해요. 메뉴는 Outbound > Work Inquiry예요.', hl: ['side_0'] },
      { screen: 'w', t: 'Action > Change Worker', d: 'Work No 등으로 작업을 찾아 체크하고 Action > Change Worker를 눌러요.', do: { show: ['act'] }, hl: ['r1', 'act'], cur: 'a_cw', click: true },
      { screen: 'w', t: '새 작업자를 골라 SAVE', d: '창 아래에 고른 작업의 Work No · Current Worker · SO No.가 보여요. 맨 위 Change Worker에서 새 작업자를 고르고 SAVE를 눌러요.', do: { show: ['cw'], set: { cw_w: 'worker02' } }, cam: { el: 'cw', pad: 70 }, hl: ['cw_w'], cur: 'cw_ok', click: true },
      { screen: 'w', t: '작업을 취소하려면 Cancel', d: '행 끝 Cancel 아이콘을 누르고 Confirm을 눌러요. 주문은 피킹 지시 전 상태로 돌아가요.', do: { hide: ['cw'], html: { r1_w: 'worker02' } }, hl: ['r1_x'], cur: 'r1_x', click: true },
    ],
  });
})();
