/* S3-a 입고 CS 확인 · 승인 · 반려 — 목록 stg 확인 12/01, 상세 창은 가이드 4.4 캡처 기준 */
(function () {
  const L = LIB.seller;
  SCN({
    screens: { list: L.csList({ filter: 'PENDING SELLER APPROVAL', modals: [L.csDetail('cd1', 'SHORT', '10', '9', '1'), L.csDetail('cd2', 'DMG', '10', '10', '2', true)] }) },
    steps: [
      { screen: 'list', t: '이 시나리오: 입고 CS 승인하기', d: '신청과 다르게 들어온 입고(수량 부족 · 초과, 파손 등)를 센터가 CS로 알려 오면 확인하고 승인하거나 반려해요. 메뉴는 Admin > CS Control이에요.', hl: ['nav_Admin'], cur: 'nav_Admin', click: true },
      { screen: 'list', t: '내 승인이 필요한 건만 찾아요', d: 'Status를 PENDING SELLER APPROVAL로 고르고 Search를 눌러요. Type은 CS 유형이에요(SHORT · OVER · DMG · EXP 등).', hl: ['cl_status'], cur: 'cl_go', click: true },
      { screen: 'list', t: 'CS 번호를 두 번 눌러요', d: 'CS Details 창이 열려요.', hl: ['cl_r1'], cur: 'cl_no', click: true },
      { screen: 'list', t: '수량 차이 CS: 확인하고 승인', d: '신청(Scheduled) · 검수(Confirm) · CS 수량을 확인해요. 예: 10개 신청, 9개 도착이면 부족 1. 맞으면 CS APPROVE, 다르면 SELLER COMMENT에 사유를 적고 REJECT를 눌러요. 재고 수량은 바뀌지 않아요.', do: { show: ['cd1'] }, cam: { el: 'cd1', pad: 20 }, hl: ['cd1_q', 'cd1_cm'], cur: 'cd1_ok', click: true },
      { screen: 'list', t: '파손 · 유통기한 CS: 나눠서 승인', d: 'DMG · EXP는 다시 팔 수량(RESTOCK QTY)과 폐기할 수량(DISPOSAL QTY)을 나눠 넣어요. 합계(Total)가 CS 수량과 같아야 CS APPROVE를 누를 수 있어요. 확인 창에서 Confirm을 눌러요.', do: { hide: ['cd1'], show: ['cd2'], html: { cd2_rs: '1', cd2_ds: '1', cd2_tot: 'Total 2 / CS 2' } }, cam: { el: 'cd2', pad: 20 }, hl: ['cd2_split'], cur: 'cd2_ok', click: true },
    ],
  });
})();
