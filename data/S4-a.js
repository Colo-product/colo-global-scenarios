/* S4-a 쇼핑몰 주문으로 출고 신청 — 화면 stg 확인 12/01(연동 주문 데이터 없음 → 행은 예시) */
(function () {
  const sc = { type: 'pc', nav: 'Outbound', tabs: ['Dashboard', 'CS Control', 'Product Registration', 'Receiving Order'], title: 'Linked Release Request', side: ['Linkage Request', 'Regular Outbound - B2C', 'Order Operations - B2B'], body: [
    { type: 'lab', text: 'Select Delivery Request Details' },
    { type: 'tbar', id: 'lk_kind', tabs: ['GENERAL PRODUCT', 'B2B'], items: ['CHANGE TO B2B'] },
    { type: 'tbar', id: 'lk_ch', tabs: ['ALL', 'SHOPIFY', 'SHIPSTATION', 'AMAZON', 'EBAY', 'PIPE17'], items: ['Search'] },
    { type: 'table', id: 'lk_tbl', cols: [{ h: '', w: '36px' }, { h: 'Order Input Time', w: '140px' }, { h: 'Shopping Mall Name', w: '130px' }, { h: 'Shipping Method', w: '110px' }, { h: 'Recipient Name', w: '120px' }, { h: 'Product Description' }, { h: 'Shipment Qty', w: '90px' }, { h: 'Address', w: '150px' }],
      rows: [{ id: 'lk_r1', cells: [{ id: 'lk_c1', html: H.chk() }, '2026-12-01 09:12', 'SHOPIFY', 'Standard', 'Jane Kim', 'Basic Tee White M', '1', 'Los Angeles, CA'] }, { id: 'lk_r2', cells: [{ id: 'lk_c2', html: H.chk() }, '2026-12-01 09:40', 'SHOPIFY', 'Standard', 'Tom Lee', 'Ankle Socks Grey', '2', 'Irvine, CA'] }] },
    { type: 'buttons', items: [{ id: 'lk_vr', label: 'VIEW RESTRICTIONS' }, { id: 'lk_save', label: 'SAVE', kind: 'p' }] }] };
  SCN({
    screens: { s: sc },
    steps: [
      { screen: 's', t: '이 시나리오: 쇼핑몰 주문으로 출고 신청', d: '연동한 쇼핑몰 주문을 골라 출고를 신청해요. 연동 설정에 따라 자동으로 신청되기도 해요. 메뉴는 Outbound > Shipment Request > Linkage Request예요.', hl: ['side_0'] },
      { screen: 's', t: '출고 종류와 쇼핑몰을 골라요', d: '일반 출고는 GENERAL PRODUCT, 대량 출고는 B2B를 골라요. 아래 줄에서 쇼핑몰(ALL · SHOPIFY · SHIPSTATION · AMAZON · EBAY · PIPE17)을 고르고 Search를 눌러요.', hl: ['lk_kind_tab0', 'lk_ch_tab1'], cur: 'lk_ch_tab1', click: true },
      { screen: 's', t: '출고할 주문을 체크해요', d: '목록에서 보낼 주문을 체크해요. B2C 주문을 B2B로 보내려면 CHANGE TO B2B를 눌러요.', do: { html: { lk_c1: H.chk(true), lk_c2: H.chk(true) } }, hl: ['lk_r1', 'lk_r2'], cur: 'lk_c2', click: true },
      { screen: 's', t: 'SAVE로 신청해요', d: 'SAVE를 누르면 출고가 신청돼요. 출고가 제한된 주문은 VIEW RESTRICTIONS에서 봐요.', do: { html: { lk_c1: H.chk(true), lk_c2: H.chk(true) } }, hl: ['lk_save', 'lk_vr'], cur: 'lk_save', click: true },
    ],
  });
})();
