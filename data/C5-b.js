/* C5-b 「Cart is in use」 — 가이드 6.4 · 9.3 기준 */
(function () {
  const L = LIB.center, K = L.K;
  SCN({
    screens: {
      tp: L.tPick(),
      cart: L.list({ nav: 'Outbound', tab: 'Cluster Cart', side: ['Cart/Con List', 'Cart Status'], sideOn: 1, title: 'Cart Status', filters: [{ label: 'Cart Type', value: 'Cart' }], cols: [{ h: 'Cart No.' }, { h: 'Work No' }, { h: 'Worker' }, { h: 'Status' }], rows: [{ id: 'c1', cells: [K.CART, 'WRK2612010007', 'worker02', H.badge('warn', 'In use')] }] }),
    },
    steps: [
      { screen: 'tp', t: '이 시나리오: 「Cart is in use」가 뜰 때', d: '피킹을 시작하려고 카트(또는 컨테이너)를 스캔했는데 다른 작업에 쓰는 카트일 때 떠요.', do: { set: { tp_s: K.CART } }, hl: ['tp_s'], cur: 'tp_go', click: true, alert: { tone: 'err', title: 'Error!', text: 'Cart is in use' } },
      { screen: 'cart', t: '빈 카트를 확인해요', d: 'PC Outbound > Cluster Cart > Cart Status에서 지금 쓰는 카트가 보여요. 목록에 없는 카트가 비어 있는 거예요. B2B 컨테이너는 Cart Type을 Con으로 바꿔 봐요.', hl: ['c1'] },
      { screen: 'tp', t: '빈 카트로 다시 스캔해요', d: '비어 있는 카트를 스캔하고 Select를 누르면 피킹이 시작돼요.', do: { set: { tp_s: 'CRT-1002-2-2' } }, hl: ['tp_s'], cur: 'tp_go', click: true },
    ],
  });
})();
