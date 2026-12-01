/* C3-c 수량 추가 · 정정하기 — stg 확인 12/01 */
(function () {
  const L = LIB.inbound;
  SCN({
    screens: { pL: L.pLabel({ labels: [], rem: '4', cnt: '0 / 4' }), pQ: L.pQty({ conf: '4', rem: '4', seg: true, hint: 'Keep the current inspected (confirmed) quantity and move to the next step.', after: '4' }) },
    steps: [
      { screen: 'pL', t: '이 시나리오: 넣은 수량을 고칠 때', d: '검수 수량을 잘못 넣었거나 상품을 더 찾았을 때 수량을 고치는 방법이에요. 임시 라벨 화면에서 BACK TO QTY를 누르면 수량 화면으로 돌아가요.', hl: ['pl_back'], cur: 'pl_back', click: true },
      { screen: 'pQ', t: '세 가지 중 하나를 골라요', d: 'Existing Qty: 지금 확정 수량을 그대로 두고 다음으로 가요.\nAdd Qty: 넣은 수만큼 확정 수량에 더해요.\nCorrect Qty: 넣은 수로 확정 수량을 바꿔요(최소 1).', hl: ['pq_seg'], cur: 'pq_add' },
      { screen: 'pQ', t: '더 찾았으면 Add Qty', d: '예: 4개로 확정했는데 1개를 더 찾았으면 Add Qty를 고르고 1을 넣어요. After save에 5가 보여요.', do: { cls: { pq_ex: '', pq_add: 'sel' }, html: { pq_hint: 'ⓘ Enter the additional quantity. It will be added to the confirmed quantity.' }, set: { pq_in: '1', pq_af: 'After save 5' } }, hl: ['pq_seg', 'pq'], cur: 'pq_add', click: true },
      { screen: 'pQ', t: '잘못 셌으면 Correct Qty', d: 'Correct Qty를 고르고 맞는 수량을 넣어 ENTER COMPLETED를 눌러요. 이미 만든 CS와 임시 라벨 수량보다 적게는 바꿀 수 없어요.', do: { cls: { pq_ex: '', pq_cor: 'sel' }, html: { pq_hint: 'ⓘ Enter the confirmed quantity. The current confirmed quantity will be replaced with the entered value.' }, set: { pq_in: '5', pq_af: 'After save 5' } }, hl: ['pq'], cur: 'pq_go', click: true },
    ],
  });
})();
