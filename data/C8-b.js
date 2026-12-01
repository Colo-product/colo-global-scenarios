/* C8-b 「Please check your options」 — 가이드 7.5 기준 */
(function () {
  const L = LIB.center, K = L.K;
  SCN({
    screens: { p2: L.pack('Additional Work', 'Add value-added work, or delete the empty row.', [{ type: 'table', id: 'p2_t', cols: [{ h: 'Task Type' }, { h: 'Material' }, { h: 'Qty' }, { h: '', w: '80px' }], rows: [{ id: 'p2_r', cells: ['', '', '', { id: 'p2_del', html: 'DELETE' }] }] }, { type: 'buttons', items: [{ label: 'APPEND' }, { id: 'p2_ok', label: 'ENTER COMPLETED', kind: 'p' }] }], { rows: [['OUTBOUND NO.', 'OTB2612020010']] }) },
    steps: [
      { screen: 'p2', t: '이 시나리오: 「Please check your options」가 뜰 때', d: 'B2B 패킹의 부가 작업 단계에서 ENTER COMPLETED를 눌렀더니 이 안내가 뜨는 경우예요.', cur: 'p2_ok', click: true, alert: { tone: 'err', title: 'Error!', text: 'Please check your options' } },
      { screen: 'p2', t: '빈 줄을 DELETE로 지워요', d: '부가 작업이 없는데 빈 줄이 남아 있어서예요. 빈 줄의 DELETE를 누르고 다시 ENTER COMPLETED를 눌러요.', do: { html: { p2_r: '' } }, hl: ['p2_t'], cur: 'p2_ok', click: true },
    ],
  });
})();
