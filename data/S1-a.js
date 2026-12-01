/* S1-a 주문이 안 들어올 때 — 가이드 2.1 「상품이 연결되는 규칙」 · FAQ 기준(센터 3.4와 연결) */
(function () {
  const T = ['Dashboard', 'CS Control', 'Product Registration', 'Receiving Order'];
  const sc = { type: 'pc', nav: 'Inventory', tabs: T, title: 'Product List', side: ['Product Inquiry', 'Inventory Inquiry', 'Inventory Receipts and Payments'], body: [
    { type: 'cols', id: 'cmp', items: [
      { id: 'cmp_l', title: 'Shopify 상품 (쇼핑몰 관리자)', blocks: [{ type: 'table', cols: [{ h: 'Product' }, { h: 'SKU' }], rows: [{ cells: ['Basic Tee White M', 'TEE-WHT-M'] }, { id: 'cmp_bad', cells: ['Ankle Socks Grey', { id: 'cmp_bs', html: H.red('SOCKS-GREY') }] }] }] },
      { id: 'cmp_r', title: 'COLO Global 상품', blocks: [{ type: 'table', cols: [{ h: 'SKU' }, { h: 'Product Description' }], rows: [{ cells: ['TEE-WHT-M', 'Basic Tee White M'] }, { id: 'cmp_good', cells: [{ id: 'cmp_gs', html: 'SOCK-GRY' }, 'Ankle Socks Grey'] }] }] }] },
    { type: 'warn', id: 'cmp_w', title: '연결되지 않은 상품이 든 주문은 COLO Global에 들어오지 않아요.', text: '연결 상태 확인과 연결 바꾸기는 센터가 해요(Integration > Integration Items).' }] };
  SCN({
    screens: { s: sc },
    steps: [
      { screen: 's', t: '이 시나리오: 쇼핑몰 주문이 안 들어올 때', d: '쇼핑몰은 연결했는데 어떤 주문이 COLO Global에 안 보일 때 확인할 순서예요.', hl: ['cmp'] },
      { screen: 's', t: 'SKU가 같아야 연결돼요', d: '쇼핑몰 상품의 SKU 칸과 COLO Global 상품의 SKU가 같아야 두 상품이 연결(매핑)돼요. 연결되지 않은 상품이 든 주문은 들어오지 않아요.', hl: ['cmp_bad', 'cmp_good'] },
      { screen: 's', t: '쇼핑몰 SKU를 맞춰요', d: '쇼핑몰 관리자에서 SKU를 COLO Global SKU와 같게 고쳐요.', do: { html: { cmp_bs: 'SOCK-GRY' } }, hl: ['cmp_bad'] },
      { screen: 's', t: '센터에 연결 확인을 요청해요', d: '쇼핑몰에서 SKU를 바꿨다면 센터에 알려 주세요. 연결 상태 확인과 연결 바꾸기는 센터가 해요.', do: { html: { cmp_bs: 'SOCK-GRY' } }, hl: ['cmp_w'] },
    ],
  });
})();
