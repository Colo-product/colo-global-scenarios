/* S3 입고 신청하기(화주) — stg 확인 12/01: test_seller, INB202612015820 */
(function () {
  const L = LIB.seller, P = L.P;
  SCN({
    screens: { req: L.inReq(), list: L.inList() },
    steps: [
      { screen: 'req', t: '이 시나리오: 입고 신청하기', d: '센터로 상품을 보내기 전에 무엇을 몇 개 보내는지 미리 알려요. 메뉴는 Inbound > Receipt/Return Request예요.', hl: ['nav_Inbound'], cur: 'nav_Inbound', click: true },
      { screen: 'req', t: '언제 쓰나요', d: '신청이 있어야 센터가 도착한 짐을 받아 검수할 수 있어요. 여러 건이면 Import by Excel 탭에서 양식으로 한 번에 올려요.', hl: ['ir_basic'] },
      { screen: 'req', t: '도착 예정일과 형태를 넣어요', d: 'Inbound Plan Date에 도착 예정일, Receiving Type에 Box · Pallet · Container 중 하나를 골라요. Qty는 상자(팔레트) 개수예요. 상품 수량이 아니에요. Load Type은 컨테이너일 때만 골라요.', do: { set: { ir_date: '2026-12-03', ir_type: 'Box', ir_qty: '1' } }, cam: { el: 'ir_basic', fit: 'width', pad: 30 }, hl: ['ir_basic'], cur: 'ir_qty' },
      { screen: 'req', t: '상자별로 나눌지 정해요', d: 'Product Details를 켜면 상자마다 상품 · LOT · 유통기한을 나눠 적어요. 끄면 전체 수량만 적어요.', hl: ['ir_pd'], cur: 'ir_pd' },
      { screen: 'req', t: '보낼 상품을 골라요', d: '오른쪽 Select Here에서 상품을 찾아 행을 누르면 왼쪽 목록에 추가돼요. 번들 상품은 입고 신청할 수 없어요.', do: { sel: ['ir_p1'], html: { ir_s1: P.SKU, ir_s2: P.NAME } }, cam: { el: 'ir_cols', fit: 'width', pad: 20 }, hl: ['ir_p1'], cur: 'ir_p1', click: true },
      { screen: 'req', t: '수량을 넣고 SAVE', d: 'Requested Qty에 보낼 수량(낱개 기준)을 넣고 SAVE를 눌러요. 수량을 비우면 「Please enter the product quantity」가 떠요.', do: { html: { ir_s1: P.SKU, ir_s2: P.NAME, ir_rq: '<b>10</b>' }, sel: ['ir_p1'] }, cam: { el: 'ir_cols', fit: 'width', pad: 20 }, hl: ['ir_rq'], cur: 'ir_rq' },
      { screen: 'req', t: '신청 완료', d: 'Success 창이 떠요. Continue Inbound Application을 누르면 이어서 신청하고, Check Inbound Inquiry를 누르면 입고 목록으로 가요.', do: { show: ['ir_ok'] }, cam: { el: 'ir_ok', pad: 150 }, hl: ['ir_go'], cur: 'ir_go', click: true },
      { screen: 'list', t: '입고 목록에서 확인해요', d: 'Inbound > Receipt/Return Order에 REQUESTED/NOT ARRIVED로 보여요. 센터가 받기 시작하면 상태와 Receiving Round · Actual Received Qty가 바뀌어요.', hl: ['il_st'], cur: 'il_st' },
    ],
  });
})();
