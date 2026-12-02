/* C5-d 프린터 · 저울이 연결 안 됐을 때 — 가이드 6.5 · 9.3 기준 */
(function () {
  const L = LIB.center, K = L.K;
  SCN({
    screens: {
      p2: L.pack('Packing Slip Barcode Scan', 'Scan Packing Slip Barcode.', [{ type: 'illus', text: 'SLIP ▥' }, { type: 'scanbar', id: 'ps', ph: 'OUTBOUND NO. (OTB…)' }]),
      p4: L.pack('Weight Measurement', 'Weigh the product', [{ type: 'qtyrow', id: 'w', after: 'kg', go: 'SAVE' }]),
    },
    steps: [
      { screen: 'p2', t: '이 시나리오: 프린터 · 저울이 연결 안 됐을 때', d: '패킹 중 「Please check the printer connection」이나 「Try connecting to an external device」가 떠도 작업은 이어서 할 수 있어요.', alert: { tone: 'err', title: 'Error!', text: 'Please check the printer connection' } },
      { screen: 'p2', t: '프린터: Confirm 후 출고 번호를 직접 입력', d: 'Confirm으로 닫고 패킹 슬립 대신 출고 번호(OTB…)를 직접 입력해요. 라벨 번호는 그대로 발행되니 나중에 REPRINT하면 돼요.', do: { set: { ps: K.OTB } }, hl: ['ps_w'], cur: 'ps_go', click: true },
      { screen: 'p4', t: '저울: CONFIRM 후 무게를 직접 입력', d: '저울이 연결돼 있지 않으면 「Try connecting to an external device」가 떠요. CONFIRM을 누르고 무게(kg)를 직접 넣은 뒤 SAVE를 눌러요.', do: { set: { w_in: '0.4' } }, hl: ['w'], cur: 'w_go', click: true },
    ],
  });
})();
