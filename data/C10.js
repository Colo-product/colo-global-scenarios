/* C10 패킹 예외 처리하기 — 가이드 9.1 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const ex = L.proc('EXCEPTION WORK', { title: 'Exception work control', desc: 'Scan the outbound number, check items and address, then scan the label.', rows: [['OUTBOUND NO.', K.OTB], ['STATUS', 'Exception in Packing']], cs: false, timer: '00:00:15' },
    [{ type: 'infos', id: 'ex_i', rows: [['Item', K.SKU + ' · 1'], ['Recipient', 'Demo Customer'], ['Address', '100 Demo St, Los Angeles, CA 90001']] }, { type: 'scanbar', id: 'ex_s', ph: 'TRACKING NO. SCAN' }, { type: 'wide', id: 'ex_ok', label: 'Work Completed', kind: 'p' }]);
  SCN({
    screens: {
      p: L.pack('Quantity Product Scan/Enter', 'Enter packing qty for each product.', [{ type: 'skuhead', sku: K.SKU, name: K.NAME }, { type: 'buttons', align: 'left', items: [{ id: 'p_err', label: 'PRODUCT INFO ERROR' }, { label: 'BOX ERROR' }, { label: 'PACKING EXCEPTION' }] }, { type: 'qtyrow', id: 'p_q', go: 'ENTER COMPLETED' }]),
      ts: L.list({ nav: 'Admin', side: L.SIDE.ts, sideOn: 2, tab: 'Packing Troubleshooting', title: 'Packing Trouble Shooting list', filters: [{ label: 'Created Date', value: '2026-12-02' }, { label: 'Client Name', value: K.CL }], cols: [{ h: 'Created Date', w: '120px' }, { h: 'Exception work No.', w: '150px' }, { h: 'SO No.', w: '90px' }, { h: 'Client Name' }, { h: 'Worker', w: '90px' }, { h: 'Status', w: '170px' }, { h: 'Exception Outbound No.', w: '170px' }], rows: [{ id: 't1', cells: ['2026-12-02', 'EXC2612020001', 'SO-0001', K.CL, 'worker01', H.badge('warn', 'Exception in Packing'), K.OTB] }], pops: [L.act([{ id: 'a_ex', label: 'Exception work control' }])] }),
      ex,
    },
    steps: [
      { screen: 'p', t: '이 시나리오: 패킹 예외 처리하기', d: '패킹 중 상품 정보 · 박스 문제로 멈춘 주문을 이어서 처리해요. 작업자는 PRODUCT INFO ERROR · BOX ERROR · PACKING EXCEPTION으로 예외를 올려요.', hl: ['p_err'], cur: 'p_err', click: true },
      { screen: 'ts', t: '예외 목록에서 확인해요', d: 'Admin > Troubleshooting > Packing Troubleshooting에 「Exception in Packing」으로 쌓여요.', hl: ['t1'] },
      { screen: 'ts', t: 'Action > Exception work control', d: '처리할 주문을 열어요.', do: { show: ['act'] }, hl: ['act'], cur: 'a_ex', click: true },
      { screen: 'ex', t: '확인 · 수정하고 송장을 스캔해요', d: '출고 번호를 스캔하고 상품과 주소를 확인해요(필요하면 수정). 송장을 스캔하고 Work Completed를 눌러요. 송장이 없는 주문은 「A system error has occurred」가 나요.', do: { set: { ex_s: K.TRK } }, hl: ['ex_i', 'ex_s_w'], cur: 'ex_ok', click: true },
      { screen: 'ex', t: '게일로드 스캔으로 출고 끝', d: '태블릿 Gaylord에서 송장 → 게일로드 존을 스캔하면 출고가 끝나요.', hl: ['ex_ok'] },
    ],
  });
})();
