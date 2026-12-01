/* S1 쇼핑몰 연결하기 — 메뉴 · 쇼핑몰 목록 stg 확인 12/01(test_seller), 입력 창은 가이드 2.1 캡처 기준. 실제 연결(AUTHORIZE)은 stg 미확인 */
(function () {
  const T = ['Dashboard', 'CS Control', 'Product Registration', 'Receiving Order'];
  const sc = (rows) => ({ type: 'pc', nav: 'Integration', tabs: T, title: 'Shopping Mall Linkage Control', body: [{ type: 'cols', id: 'sh_cols', items: [
    { w: '200px', plain: true, blocks: [{ type: 'logos', id: 'sh_logos', items: [{ id: 'sh_shopify', label: 'shopify', sel: true }, { label: 'ShipStation' }, { label: 'PIPE17' }, { label: 'SHOPLINE' }, { label: 'TikTok Shop US' }, { label: 'TikTok Shop Global', dim: true }, { label: 'Qoo10 JP' }] }] },
    { id: 'sh_mid', blocks: [{ type: 'buttons', items: [{ id: 'sh_add', label: '+ADD', kind: 'p' }] }, { type: 'table', id: 'sh_tbl', cols: [{ h: 'Shop Name' }, { h: 'Main Shop', w: '90px' }, { h: 'Modify Date', w: '150px' }], rows }] },
    { id: 'sh_form', title: 'Shopping Mall Linkage Control - Shopify', blocks: [
      { type: 'check', id: 'sh_acc', text: 'Account used * — Enabled' },
      { type: 'info', id: 'sh_ins', text: 'Instructions — 최근 24시간 안에 생성 · 수정된 주문만 가져와요. 상품 메타필드 length · width · height, CountryOfOrigin · HarmonizedCode를 넣으면 함께 가져와요. 태그에 kit 또는 bundle이 있으면 번들로 처리돼요.' },
      { type: 'form', id: 'sh_par', cols: 2, fields: [{ label: 'Account', req: true, value: 'Demo Seller' }, { label: 'Warehouse Id', req: true, value: 'LA-01' }, { id: 'sh_name', label: 'Shop Name', req: true, value: 'demo-store.myshopify.com' }, { label: 'API Key', req: true, value: '••••••••' }] },
      { type: 'buttons', items: [{ id: 'sh_auth', label: 'AUTHORIZE' }, { id: 'sh_save', label: 'SAVE', kind: 'p' }] }] }] }] });
  SCN({
    screens: { a: sc([{ cells: ['No Data', '', ''] }]), b: sc([{ id: 'sh_r', cells: ['demo-store.myshopify.com', { id: 'sh_main', html: 'Y' }, '2026-12-01 10:20'] }]) },
    steps: [
      { screen: 'a', t: '이 시나리오: 쇼핑몰 연결하기', d: 'Shopify · ShipStation · Pipe17 같은 쇼핑몰 · 주문 관리 서비스의 주문을 자동으로 받으려고 연결해요. 메뉴는 Integration > Integration Shops예요.', hl: ['nav_Integration'], cur: 'nav_Integration', click: true },
      { screen: 'a', t: '시작 전에 준비해요', d: '연결할 쇼핑몰의 관리자 계정과 API 키가 필요해요. Warehouse 값과 상점 이름은 센터에 미리 확인해 두세요.', hl: ['sh_logos'] },
      { screen: 'a', t: '쇼핑몰을 고르고 +ADD', d: '왼쪽에서 연결할 쇼핑몰을 고르면 가운데에 연결된 상점 목록이 나와요. +ADD를 누르면 오른쪽에 입력 칸이 열려요.', hl: ['sh_shopify', 'sh_add'], cur: 'sh_add', click: true },
      { screen: 'a', t: '안내를 읽고 값을 넣어요', d: 'Instructions를 읽고 Parameters의 별(*) 칸(Account · Warehouse Id · Shop Name · API Key)을 채워요.', cam: { el: 'sh_form', pad: 20 }, hl: ['sh_ins', 'sh_par'] },
      { screen: 'a', t: 'AUTHORIZE 후 SAVE', d: 'AUTHORIZE를 눌러 쇼핑몰 쪽에서 접근을 허용하고 SAVE를 눌러요. Pipe17 · ShipStation은 AUTHORIZE 대신 TEST로 연결을 확인해요.', cam: { el: 'sh_form', pad: 20 }, hl: ['sh_auth', 'sh_save'], cur: 'sh_save', click: true },
      { screen: 'b', t: '목록에 상점이 보이면 연결 끝', d: 'Main Shop이 Y인 상점이 대표 상점이에요. 상품과 주문은 정해진 주기에 맞춰 들어와요. 쇼핑몰 상품의 SKU를 COLO Global SKU와 같게 맞춰 두세요.', hl: ['sh_r'] },
    ],
  });
})();
