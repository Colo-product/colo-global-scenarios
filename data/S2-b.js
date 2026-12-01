/* S2-b 번들 상품 만들기 — 버튼 stg 확인 12/01, 창 내용은 가이드 3.3 캡처 기준 */
(function () {
  const L = LIB.seller, P = L.P;
  const step1 = { id: 'bd1', title: 'Bundle Product Create', w: 1000, y: 40, blocks: [
    { type: 'lab', text: '① Bundle Representative Product' },
    { type: 'search', id: 'bd1_s', sel: 'Description, Barcode', ph: 'Description, Barcode' },
    { type: 'table', id: 'bd1_t', cols: [{ h: 'Product Type', w: '100px' }, { h: 'SKU' }, { h: 'Product Description' }, { h: 'Product Code' }, { h: 'UOM', w: '60px' }, { h: 'Inventory', w: '80px' }],
      rows: [{ id: 'bd1_r', cells: ['-', 'SET-TEE-2P', 'Basic Tee 2-Pack', 'SET-TEE-2P', '-', '0'] }, { cells: ['-', P.SKU, P.NAME, P.SKU, '-', '0'] }, { cells: ['-', 'TEE-WHT-M', 'Basic Tee White M', 'TEE-WHT-M', '-', '24'] }] }],
    footer: [{ id: 'bd1_next', label: 'Next', kind: 'p' }] };
  const step2 = { id: 'bd2', title: 'Bundle Product Create', w: 1100, y: 40, blocks: [{ type: 'cols', items: [
    { id: 'bd2_l', title: 'Selected Bundle Component Product(s)', req: true, chips: ['SKU Qty : 2', 'Total Qty : 2'], blocks: [{ type: 'table', cols: [{ h: 'SKU' }, { h: 'Product Description' }, { h: 'Qty', w: '60px' }], rows: [{ id: 'bd2_r1', cells: [P.SKU, P.NAME, { id: 'bd2_q1', html: '' }] }, { id: 'bd2_r2', cells: ['TEE-WHT-M', 'Basic Tee White M', { id: 'bd2_q2', html: '' }] }] }] },
    { id: 'bd2_r', title: 'Select Here', blocks: [{ type: 'search', sel: 'Description, Barcode', ph: 'Description, Barcode' }, { type: 'table', id: 'bd2_pick', cols: [{ h: 'SKU' }, { h: 'Product Description' }, { h: 'Inventory', w: '70px' }], rows: [{ id: 'bd2_p1', cells: [P.SKU, P.NAME, '0'] }, { id: 'bd2_p2', cells: ['TEE-WHT-M', 'Basic Tee White M', '24'] }, { cells: ['SOCK-GRY', 'Ankle Socks Grey', '40'] }] }] }] }],
    footer: [{ label: 'Back' }, { id: 'bd2_save', label: 'SAVE', kind: 'p' }] };
  SCN({
    screens: { list: L.prodList({ modals: [step1, step2] }), done: L.prodList({ tab: 1, rows: [{ id: 'bdl_r', cells: [H.badge('ok', 'Active'), 'SET-TEE-2P', 'Basic Tee 2-Pack', 'SET-TEE-2P', '0', '0', '1'] }] }) },
    steps: [
      { screen: 'list', t: '이 시나리오: 번들(세트) 상품 만들기', d: '여러 상품을 묶어 하나로 파는 세트 상품을 만들어요. 주문이 들어오면 구성 상품이 각각 출고돼요. 대표 상품과 구성 상품은 먼저 등록해 둬야 해요.', hl: ['side_0'] },
      { screen: 'list', t: 'Bundle Product Create를 눌러요', d: 'Inventory > Product/Inventory Inquiry > Product Inquiry 위쪽에 있어요.', hl: ['pl_tb_bundleproductcreate'], cur: 'pl_tb_bundleproductcreate', click: true },
      { screen: 'list', t: '대표 상품을 골라요', d: '세트 이름이 될 대표 상품 행을 눌러 고르고 Next를 눌러요. 상품이 많으면 위 검색 칸에서 찾아요.', do: { show: ['bd1'], sel: ['bd1_r'] }, cam: { el: 'bd1', pad: 20 }, hl: ['bd1_r'], cur: 'bd1_next', click: true },
      { screen: 'list', t: '구성 상품과 수량을 넣어요', d: '오른쪽 Select Here에서 구성 상품 행을 누르면 왼쪽에 추가돼요. Qty에 번들 1개에 들어가는 수량을 넣고 SAVE를 눌러요.', do: { hide: ['bd1'], show: ['bd2'], set: { bd2_q1: '1', bd2_q2: '1' } }, cam: { el: 'bd2', pad: 20 }, hl: ['bd2_l'], cur: 'bd2_save', click: true },
      { screen: 'done', t: 'Bundle 탭에서 확인해요', d: '대표 상품은 General 목록에서 빠지고 Bundle 탭에 보여요. 번들 상품은 입고 신청할 수 없어요. 입고는 구성 상품으로 신청해요.', hl: ['pl_tb_tab1', 'bdl_r'] },
    ],
  });
})();
