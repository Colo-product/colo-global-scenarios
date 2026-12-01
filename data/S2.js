/* S2 상품 1건 등록하기 — stg 확인 12/01(test_seller) */
(function () {
  const L = LIB.seller, P = L.P;
  SCN({
    screens: { reg: L.reg(), list: L.prodList() },
    steps: [
      { screen: 'reg', t: '이 시나리오: 상품 1건 등록하기', d: '센터로 보낼 상품을 COLO Global에 하나씩 등록해요. 입고와 출고가 모두 상품 기준으로 움직여서 이 작업이 가장 먼저예요. 메뉴는 Inventory > Product Registration이에요.', hl: ['nav_Inventory'], cur: 'nav_Inventory', click: true },
      { screen: 'reg', t: '언제 쓰나요', d: '새 상품을 하나씩 넣을 때 써요. 상품이 많으면 Import by Excel 탭으로 한 번에 올려요. 쇼핑몰과 연동돼 있으면 쇼핑몰 상품이 자동으로 들어와서 따로 등록하지 않아도 돼요.', hl: ['rg_tb'] },
      { screen: 'reg', t: '기본 정보를 넣어요', d: 'Product Description에 상품명, SKU에 상품 코드를 넣어요. 같은 SKU는 두 번 쓸 수 없어요. Product Code에는 상품에 인쇄된 바코드(UPC 등)를 넣어요. 비워 두면 SKU가 바코드로 쓰여요.', do: { set: { rg_desc: P.NAME, rg_sku: P.SKU, rg_code: '8801234567890' } }, cam: { el: 'rg_basic', fit: 'width', pad: 30 }, hl: ['rg_basic'], cur: 'rg_code' },
      { screen: 'reg', t: '추가 정보를 골라요', d: '재고를 관리할지(Inventory Control Status), 바코드를 스캔할 수 있는지(Barcode Scanning), 유통기한 · LOT를 관리할지 골라요. 유통기한을 Controlling으로 고르면 Minimum Shippable Days 칸이 나와요.', cam: { el: 'rg_add', fit: 'width', pad: 30 }, hl: ['rg_add'] },
      { screen: 'reg', t: '단위와 크기 · 무게를 넣어요', d: 'EA(낱개)는 1로 정해져 있어요. PACK · CASE로 보내는 상품이면 1 PACK(CASE)에 낱개가 몇 개인지 넣어요. 길이 단위와 무게 단위는 EA · PACK · CASE 모두 같게 맞춰요.', do: { set: { rg_l: '30 cm', rg_w: '25 cm', rg_h: '3 cm', rg_g: '180 g' } }, cam: { el: 'rg_uom', fit: 'width', pad: 30 }, hl: ['rg_ea'] },
      { screen: 'reg', t: 'SAVE로 저장해요', d: '해외로 보내는 상품이면 HS 코드 · 원가 · 원산지도 넣고 SAVE를 눌러요.\n· 필수 칸이 비어 있으면 「Required information is empty」\n· 이미 있는 SKU면 「Duplicate products exist.」', hl: ['rg_save'], cur: 'rg_save', click: true, alert: { tone: 'ok', title: 'Success!', text: '' } },
      { screen: 'list', t: '상품 목록에서 확인해요', d: 'Inventory > Product/Inventory Inquiry > Product Inquiry 목록 맨 위에 방금 등록한 상품이 Active로 보여요.', hl: ['pl_new'], cur: 'pl_st' },
    ],
  });
})();
