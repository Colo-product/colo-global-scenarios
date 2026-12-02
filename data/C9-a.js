/* C9-a 반품 존 스캔을 빠뜨렸을 때 — 가이드 8.1 기준 */
(function () {
  const L = LIB.center, K = L.K, RTN = 'RTN26120201';
  const rp = (title, desc, body) => L.proc('Return Processing', { title, desc, rows: [['RETURN NO.', RTN]], cs: false, timer: '00:00:10' }, body);
  SCN({
    screens: {
      l: L.list({ nav: 'Inbound', side: L.SIDE.ret, sideOn: 1, title: 'Return List', filters: [{ label: 'Received Date', value: '2026-12-02' }, { label: 'Status', value: '6 Status' }], cols: [{ h: 'Return No.' }, { h: 'Status' }, { h: 'Original Outbound No.' }], rows: [{ id: 'r1', cells: [RTN, H.badge('warn', 'Waiting Approval'), K.OTB] }], pops: [L.act([{ label: 'Create Return' }, { id: 'a_cont', label: 'Confirm Order Processing' }])] }),
      s1: rp('Return Order Label Scan', 'Scan or enter the return number.', [{ type: 'scanbar', id: 's1_s', ph: 'RTN…', btn: 'CONFIRM' }]),
      s2: rp('Return Zone Scan', 'Scan the return zone barcode.', [{ type: 'illus', text: 'RETURN ZONE ▦' }, { type: 'scanbar', id: 's2_s', ph: 'ZN-RETN-…', btn: 'CONFIRM' }]),
    },
    steps: [
      { screen: 'l', t: '이 시나리오: 반품 존 스캔을 빠뜨렸을 때', d: '목록에는 Waiting Approval로 보이는데 화주가 승인하면 「The status cannot be changed」가 떠요. 센터가 반품 존을 스캔하지 않아 접수가 덜 끝난 거예요.', hl: ['r1'] },
      { screen: 'l', t: 'Action > Confirm Order Processing', d: '접수하다 멈춘 반품을 이어서 처리해요.', do: { show: ['act'] }, hl: ['act'], cur: 'a_cont', click: true },
      { screen: 's1', t: '반품 번호를 스캔해요', d: '반품 번호(RTN…)를 스캔하거나 입력하고 CONFIRM을 눌러요.', do: { set: { s1_s: RTN } }, hl: ['s1_s_w'], cur: 's1_s_go', click: true },
      { screen: 's2', t: '반품 존을 스캔하면 끝', d: '「Return Zone Scan」 단계에서 반품 존 바코드를 스캔하고 CONFIRM을 눌러요. 이제 화주가 승인할 수 있어요.', do: { set: { s2_s: 'ZN-RETN-1' } }, hl: ['s2_s_w'], cur: 's2_s_go', click: true },
    ],
  });
})();
