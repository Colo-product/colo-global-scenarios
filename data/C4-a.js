/* C4-a Simple Move — 가이드 5.3(10/26 태블릿 확인) 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const q = { id: 'q', title: 'Qty', y: 220, blocks: [{ type: 'infos', rows: [['SKU', K.SKU], ['Stock', '12(EA)']] }, { type: 'select', id: 'q_v', ph: 'Qty' }], footer: [{ label: 'CANCEL' }, { id: 'q_ok', label: 'CONFIRM', kind: 'p' }] };
  SCN({
    screens: {
      t0: L.tab('INVENTORY', [{ type: 'menubtns', items: [{ label: 'Move Work' }, { id: 'm_sm', label: 'Simple Move Work' }, { label: 'Replenishment' }, { label: 'Cycle Count' }] }]),
      t1: L.tab('Simple Move Work', [{ type: 'dtitle', id: 't1_t', text: 'Scan Location QR Code', sub: 'From' }, { type: 'scan', id: 't1_s', ph: 'Scan Your Code' }], [q]),
      t2: L.tab('Simple Move Work', [{ type: 'dtitle', text: 'Scan Location QR Code', sub: 'To' }, { type: 'scan', id: 't2_s', ph: 'Scan Your Code' }, { type: 'infos', rows: [['SKU', K.SKU], ['Qty', '3(EA)']] }]),
    },
    steps: [
      { screen: 't0', t: '이 시나리오: 태블릿에서 바로 옮기기', d: 'PC 지시 없이 작업자가 태블릿에서 바로 재고를 옮겨요. INVENTORY > Simple Move Work를 열어요.', hl: ['m_sm'], cur: 'm_sm', click: true },
      { screen: 't1', t: '출발 로케이션을 스캔해요', d: '로케이션은 라벨을 스캔하는 게 가장 정확해요. 직접 칠 때는 화면 표기(하이픈 포함)와 바코드 값(하이픈 없음) 모두 받아요.', do: { set: { t1_s: 'A010101' } }, hl: ['t1_s'], cur: 't1_s', click: true },
      { screen: 't1', t: '상품을 스캔하고 수량을 넣어요', d: '상품을 스캔하면 수량 창이 떠요. 옮길 수량을 넣고 CONFIRM을 눌러요.', do: { set: { t1_s: 'A010101', q_v: '3' }, show: ['q'] }, hl: ['q'], cur: 'q_ok', click: true },
      { screen: 't2', t: '도착 로케이션을 스캔하면 끝', d: '도착 로케이션을 스캔하면 이동이 끝나요.', do: { set: { t2_s: 'B020101' } }, hl: ['t2_s'], cur: 't2_s', click: true, alert: { tone: 'ok', title: 'Success!', text: '' } },
    ],
  });
})();
