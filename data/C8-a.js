/* C8-a 나눠서 피킹하기(분할 피킹) — 가이드 7.3 기준 */
(function () {
  const L = LIB.center, K = L.K;
  SCN({
    screens: { pc: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 3, title: 'B2B Order List', filters: [{ label: 'Client', value: K.CL }], cols: [{ h: '', w: '36px' }, { h: 'Status', w: '120px' }, { h: 'Outbound No.', w: '150px' }, { h: 'partial Y/N', w: '90px' }, { h: 'Total Qty', w: '80px' }, { h: 'Ship to / Receiver' }],
      rows: [L.chkRow('r1', [H.badge('info', 'Picking'), 'OTB2612020010', { id: 'r1_p', html: 'N' }, '300', 'Demo Store Gangnam'], true)], pops: [L.act([{ label: 'Picking instruction' }, { id: 'a_part', label: 'Create Partial Order' }, { label: 'Worker Assignment' }])] }) },
    steps: [
      { screen: 'pc', t: '이 시나리오: 큰 B2B 주문을 나눠 피킹하기', d: '한 번에 다 꺼내기 어려운 큰 주문을 행(로케이션 · SKU) 단위로 나눠 피킹해요.', hl: ['r1'] },
      { screen: 'pc', t: '피킹 지시 뒤에 Create Partial Order', d: 'Picking instruction을 한 뒤에만 나눌 수 있어요. 주문을 체크하고 Action > Create Partial Order를 눌러 나눌 행을 골라요.', do: { show: ['act'] }, hl: ['act'], cur: 'a_part', click: true },
      { screen: 'pc', t: '나눈 뒤 주의할 점', d: 'partial Y/N이 Y로 바뀌어요. 나눈 뒤에는 트럭 ↔ 택배를 바꿀 수 없어요. 나눈 주문마다 작업자를 배정해 피킹해요.', do: { html: { r1_p: '<b>Y</b>' } }, hl: ['r1_p'] },
    ],
  });
})();
