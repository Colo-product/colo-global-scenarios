/* C10-a 송장 재발행 · 취소 — 메뉴 경로 stg 확인 12/02(Labels Control), 동작은 가이드 9.2 기준 */
(function () {
  const L = LIB.center, K = L.K;
  SCN({
    screens: { lc: L.list({ nav: 'Outbound', tab: 'Labels Control', side: L.SIDE.work, sideOn: 1, title: 'Labels Control', filters: [{ label: 'Date Range', value: '2026-12-02' }, { label: 'Client', value: K.CL }, { label: 'Status' }, { label: 'Carrier Contract' }],
      cols: [{ h: 'Label Status', w: '110px' }, { h: 'Outbound No.', w: '150px' }, { h: 'Tracking No.', w: '190px' }, { h: 'Carrier Service', w: '120px' }, { h: 'Cost', w: '70px' }, { h: 'Shipping Fees', w: '100px' }, { h: 'Update' }],
      rows: [{ id: 'l1', cells: [H.badge('ok', 'Issued'), K.OTB, K.TRK, 'UPS Ground', '$8.40', '$8.40', { id: 'l1_m', html: '<span class="btn" id="l1_up">UPDATE</span> <span class="btn" id="l1_cx">CANCEL</span>' }] }] }) },
    steps: [
      { screen: 'lc', t: '이 시나리오: 송장 재발행 · 취소', d: '송장을 잘못 출력했거나 다시 붙여야 할 때 써요. 메뉴는 Outbound > Work Inquiry > Labels Control이에요. 시스템이 발행한 송장(EasyPost · ERUN 등)만 다뤄요.', hl: ['side_1'] },
      { screen: 'lc', t: '송장을 찾아요', d: '기간 · 화주 · 상태 · 택배사 계약으로 조회하고 상태와 운임을 확인해요.', hl: ['l1'] },
      { screen: 'lc', t: 'UPDATE(재발행) · CANCEL(취소)', d: '다시 발행하려면 UPDATE, 취소하려면 CANCEL을 눌러요. 선불송장은 패킹 화면의 REPRINT/DOWNLOAD PREPAID LABEL로, 선송장(JP)은 e飛伝에서 다시 발행해 CSV를 올려요. 배치 주문 송장은 여기 나오지 않아 COLO에 요청해요.', hl: ['l1_m'], cur: 'l1_up', click: true },
    ],
  });
})();
