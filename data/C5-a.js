/* C5-a 보류 주문이 섞였을 때 — 가이드 6.9 기준 */
(function () {
  const L = LIB.center, K = L.K;
  SCN({
    screens: { nb: L.nb([L.nbRow('r1', K.OTB, 'SO-0001', 'Y', null, true), L.nbRow('r2', K.OTB2, 'SO-0002', 'Pending', H.badge('warn', 'Order Pending'), true)], { hold: 1, modals: [L.pickModal()] }) },
    steps: [
      { screen: 'nb', t: '이 시나리오: 보류 주문이 섞였을 때', d: '피킹 지시를 했는데 「Only orders that column is \'Y/Y\' can be picked」가 뜨면, 고른 주문 중에 보류된 주문이 있는 거예요.', hl: ['r1', 'r2'] },
      { screen: 'nb', t: 'Order · All Order 열을 봐요', d: '보류된 주문은 Order · All Order가 Y가 아니라 Pending이에요. 위 Hold/Freeze에 보류 건수가 보여요.', hl: ['r2_o', 'r2_a', 'hold_cnt'] },
      { screen: 'nb', t: '보류 주문을 빼고 지시해요', d: '보류 주문 체크를 풀고 Y/Y 주문만 Picking instruction 해요. 보류 주문도 보내야 하면 체크하고 Action > Off-hold로 먼저 풀어요.', do: { html: { r2_c: H.chk(false) }, show: ['act'] }, hl: ['a_off', 'r2_c'], cur: 'a_off' },
    ],
  });
})();
