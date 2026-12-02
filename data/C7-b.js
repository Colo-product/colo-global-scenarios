/* C7-b 「A system error has occurred」 — 가이드 9.1 기준 */
(function () {
  const L = LIB.center, K = L.K;
  SCN({
    screens: { p: L.pack('Shipping Label Barcode Scan', 'Scan the barcode on printed invoice.', [{ type: 'infos', id: 'p_i', rows: [['Tracking Number', '-']] }, { type: 'scanbar', id: 'p_s', ph: 'TRACKING NO. SCAN' }]) },
    steps: [
      { screen: 'p', t: '이 시나리오: 「A system error has occurred」가 뜰 때', d: '선송장 센터에서 패킹을 끝내려는데 이 오류가 뜨는 경우예요.', alert: { tone: 'err', title: 'Error!', text: 'A system error has occurred' } },
      { screen: 'p', t: '송장이 없는 주문이에요', d: '선송장을 올리지 않은 주문은 패킹 완료 때 이 오류가 나요. Tracking Number가 비어 있어요.', hl: ['p_i'] },
      { screen: 'p', t: '선송장을 먼저 올려요', d: 'Shipment Order > Action > Upload Invoice Result CSV (DAIWA)로 그 주문의 송장을 올린 뒤 다시 패킹해요. 이미 예외로 넘어갔다면 Packing Troubleshooting에서 이어서 처리해요.', hl: ['p_s_w'] },
    ],
  });
})();
