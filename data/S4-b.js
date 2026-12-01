/* S4-b B2B 출고 신청 — 화면 stg 확인 12/01(test_seller). 저장은 안 함 */
(function () {
  const sc = { type: 'pc', nav: 'Outbound', tabs: ['Dashboard', 'CS Control', 'Product Registration', 'Receiving Order'], title: 'Import B2B Order', side: ['Linkage Request', 'Regular Outbound - B2C', 'Order Operations - B2B'], sideOn: 2, body: [
    { type: 'tbar', tabs: ['INDIVIDUAL REGISTRATION', 'IMPORT BY EXCEL'], items: [] },
    { type: 'form', id: 'bb_basic', cols: 4, fields: [{ label: 'Shipping Request Day', req: true, value: '2026-12-02' }, { id: 'bb_m', label: 'Shipping Method', req: true, value: 'Trucking/Pickup' }, { label: 'SO No.', ph: 'SO No.' }, { label: 'PO No.', ph: 'PO No.' }, { id: 'bb_rn', label: 'Recipient Name', req: true, value: 'Demo Store Gangnam' }, { label: 'Company Name', ph: 'Company Name' }, { id: 'bb_tel', label: 'Phone No.', ph: 'Phone No.' }, { id: 'bb_addr', label: 'Shipping Address', ph: 'Address01 · City · state · Zip Code' }] },
    { type: 'cols', id: 'bb_cols', items: [
      { id: 'bb_left', w: '1.4fr', title: 'Selected Data', chips: ['SKU Qty 1', 'Total Qty 30'], blocks: [{ type: 'table', id: 'bb_sel', cols: [{ h: 'SKU' }, { h: 'Expiry Date', w: '90px' }, { h: 'Lot', w: '60px' }, { h: 'Available Qty', w: '90px' }, { h: 'Shipment Qty', w: '90px' }, { h: 'Lack Qty', w: '70px' }], rows: [{ id: 'bb_r', cells: ['SOCK-GRY', { id: 'bb_exp', html: '-' }, '-', '40', '30', { id: 'bb_lack', html: '0' }] }] }] },
      { id: 'bb_right', title: 'Select Here', blocks: [{ type: 'table', cols: [{ h: 'SKU' }, { h: 'Expiry Date', w: '90px' }, { h: 'Lot', w: '60px' }, { h: 'Qty', w: '50px' }], rows: [{ cells: ['SOCK-GRY', '-', '-', '40'] }, { cells: ['TEE-WHT-M', '-', '-', '24'] }] }] }] },
    { type: 'buttons', items: [{ id: 'bb_save', label: 'SAVE', kind: 'p' }] }],
    pops: [{ id: 'bb_pop', x: 330, y: 190, items: [{ label: 'Trucking/Pickup' }, { id: 'bb_carr', label: 'Carrier' }] }] };
  SCN({
    screens: { s: sc },
    steps: [
      { screen: 's', t: '이 시나리오: B2B 출고 신청하기', d: '매장 · 거래처로 많은 수량을 보낼 때 써요. 메뉴는 Outbound > Shipment Request > Order Operations - B2B예요. 입력 순서는 B2C와 같아요.', hl: ['side_2'] },
      { screen: 's', t: '배송 방법을 골라요', d: 'Shipping Method에서 Trucking/Pickup(트럭 · 직접 수령) 또는 Carrier(택배)를 골라요. Carrier를 고르면 전화번호와 주소가 필수예요.', do: { show: ['bb_pop'] }, hl: ['bb_m_f', 'bb_pop'], cur: 'bb_carr' },
      { screen: 's', t: '상품과 LOT · 유통기한을 정해요', d: 'B2B는 보낼 재고의 Expiry Date · Lot을 골라 지정할 수 있어요. 재고가 모자라면 Lack Qty에 부족 수량이 보여요.', cam: { el: 'bb_cols', fit: 'width', pad: 20 }, hl: ['bb_exp', 'bb_lack'] },
      { screen: 's', t: 'SAVE로 신청해요', d: '아래 Comment · Attached Files · OTB Ref도 필요하면 채우고 SAVE를 눌러요. 엑셀로 여러 건 올릴 때는 INSTRUCTIONS 칸에 TRCK 또는 CARR를 적어요.', hl: ['bb_save'], cur: 'bb_save', click: true },
    ],
  });
})();
