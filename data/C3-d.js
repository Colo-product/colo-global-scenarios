/* C3-d 임시 라벨(TMP) 만들기 — stg 확인 12/01 */
(function () {
  const L = LIB.inbound;
  SCN({
    screens: { pL: L.pLabel({ labels: [], rem: '5', cnt: '0 / 5' }), pL2: L.pLabel({ labels: [['TMP-10001', '3 / 5'], ['TMP-10002', '2 / 5']], rem: '0', cnt: '5 / 5' }), pZ: L.pZone() },
    steps: [
      { screen: 'pL', t: '이 시나리오: 임시 라벨 만들기', d: '검수한 상품을 적치하기 전에 임시 라벨(TMP)을 붙여요. 한 상품을 여러 묶음으로 나눠 옮길 때는 라벨을 여러 장 만들어요.', hl: ['pl_create'], cur: 'pl_create', click: true },
      { screen: 'pL', t: '라벨 하나에 담을 수량을 넣어요', d: 'PUTAWAY QTY에 이 라벨로 옮길 수량을 넣고 COMPLETE를 눌러요. REMAINING QTY 안에서만 넣을 수 있어요.', do: { show: ['pl_m'], set: { pl_q: '3' } }, cam: { el: 'pl_m', pad: 30 }, hl: ['pl_q'], cur: 'pl_ok', click: true },
      { screen: 'pL2', t: '남은 수량은 라벨을 한 장 더', d: '남은 수량으로 라벨을 한 번 더 만들어요. TOTAL TEMP BIN LABEL COUNT가 5 / 5가 되면 다 만든 거예요. 프린터가 연결돼 있지 않으면 「Please check the printer connection」이 떠도 라벨은 만들어져요. 나중에 PRINT로 다시 뽑아요.', hl: ['pl_list', 'pp_rows'] },
      { screen: 'pZ', t: '라벨마다 적치 대기 존을 찍어요', d: '라벨을 스캔하고 상품을 둔 적치 대기 존(예: ZN-STOW-1)을 스캔해요. 라벨 수만큼 반복해요.', do: { set: { pz_scan: 'ZN-STOW-1' } }, hl: ['pz_scan_w'], cur: 'pz_scan_go', click: true },
    ],
  });
})();
