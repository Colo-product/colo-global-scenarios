/* C1-a 「No shipping contract is configured」 — 가이드 2.1 · 부록 기준 */
(function () {
  const L = LIB.center, K = L.K;
  SCN({
    screens: { p: L.pack('Weight', 'Enter the weight, then save to issue the label.', [{ type: 'qtyrow', id: 'w', after: 'kg', go: 'SAVE' }]) },
    steps: [
      { screen: 'p', t: '이 시나리오: 「No shipping contract is configured」가 뜰 때', d: '패킹 중 송장을 발행하려는데 이 오류가 뜨는 경우예요.', do: { set: { w_in: '0.4' } }, cur: 'w_go', click: true, alert: { tone: 'err', title: 'Error!', text: 'No shipping contract is configured' } },
      { screen: 'p', t: '화주 택배사 계약이 없어요', d: '그 화주의 택배사 계약이 등록되지 않았어요. 센터 화면에서는 등록할 수 없어요.' },
      { screen: 'p', t: 'COLO에 등록을 요청해요', d: 'COLO에 화주 이름과 쓸 택배사를 알려 계약 등록을 요청해요. 등록되면 Admin > Access Control > Meta Information Control의 Carrier Connections에서 그 택배사를 고를 수 있어요.' },
    ],
  });
})();
