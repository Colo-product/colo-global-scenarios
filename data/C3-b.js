/* C3-b 수량이 다르거나 파손일 때(입고 CS) — stg 확인 12/01 */
(function () {
  const L = LIB.inbound;
  SCN({
    screens: {
      pQ: L.pQty({ conf: '4', rem: '4', warn: true, seg: true, hint: 'Keep the current inspected (confirmed) quantity and move to the next step.', after: '4', modals: [L.csModal()] }),
      pI: L.pInsp({ cs: 'SHORT', nr: '4', diff: '+1' }),
    },
    steps: [
      { screen: 'pQ', t: '이 시나리오: 검수 수량이 예정과 다를 때', d: '센 수량이 예정보다 적거나 많을 때, 또는 파손 · 유통기한 경과 상품이 있을 때 입고 CS를 만들어 화주에게 알려요. 예정과 다르면 왼쪽에 빨간 안내가 떠요.', hl: ['pp_warn'], cur: 'pp_warn' },
      { screen: 'pQ', t: 'CREATE CS를 눌러요', d: '수량을 먼저 확정(ENTER COMPLETED)한 뒤에 CS를 만들 수 있어요. 확정 전에 만들면 「You have exceeded the available quantity.」가 떠요.', hl: ['pp_cs'], cur: 'pp_cs', click: true },
      { screen: 'pQ', t: 'CS 유형과 수량을 넣고 ADD', d: 'CS TYPE에서 고르고 CS QTY를 넣어요. 사진은 5장까지 붙일 수 있어요.\n· 수량 문제: Quantity Over · Quantity Short · Wrong Inbound · Not Received — 수량은 그대로 두고 화주 승인을 받아요\n· 폐기 문제: Disposal Damaged · Disposal Expired — 정상 수량에서 빠지고, ADD 때 화주 승인을 받을지 물어봐요', do: { show: ['cs_m'], set: { cs_type: 'Quantity Short' } }, cam: { el: 'cs_m', pad: 20 }, hl: ['cs_f'], cur: 'cs_add', click: true },
      { screen: 'pQ', t: 'CREATE CS로 등록해요', d: '목록에 담긴 CS를 확인하고 CREATE CS를 눌러요. 「CS has been created.」가 뜨면 등록된 거예요. 화주 승인이 필요한 CS는 PENDING SELLER APPROVAL로 남아요.', do: { show: ['cs_m'], set: { cs_type: 'Quantity Short' }, html: { cs_row: '<div class="k">TEE-BLK-M</div>SHORT · QTY 1<div class="s">PENDING SELLER APPROVAL</div>' }, cls: { cs_create: 'btn p' } }, cam: { el: 'cs_m', pad: 20 }, hl: ['cs_list'], cur: 'cs_create', click: true, alert: { tone: 'ok', title: 'Success!', text: 'CS has been created.' } },
      { screen: 'pI', t: '검수 목록에 CS가 표시돼요', d: '상품 행의 CS TYPE에 SHORT · DMG 같은 표시가 붙어요. 나머지 검수와 적치는 그대로 이어가요. CS 처리 상황은 Admin > Troubleshooting > Inbound Troubleshooting에서 봐요.', hl: ['pi_cs'] },
    ],
  });
})();
