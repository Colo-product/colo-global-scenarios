/* S5 반품 승인하기 — 목록 stg 확인 12/01(반품 데이터 없음 → 행은 예시), 상세는 가이드 7.2 캡처 기준 */
(function () {
  const T = ['Dashboard', 'CS Control', 'Product Registration', 'Receiving Order'];
  const row = (st, tone) => ({ id: 'rt_r1', cells: ['RTN26120101', 'N', '2026-12-01', { id: 'rt_st', html: H.badge(tone, st) }, 'SO-0001', 'OTB2612010001', '1Z999AA1012', 'Demo Customer'] });
  const list = (st, tone) => ({ type: 'pc', nav: 'Inbound', tabs: T, title: 'Return List', side: ['Receipt Order', 'Return Inquiry'], sideOn: 1, body: [
    { type: 'tbar', items: ['Excel Download', 'Excel download with return details'] },
    { type: 'filters', items: [{ label: 'Received Date', value: '2026-12-01 - 2026-12-01' }, { label: 'Status', value: '6 Status' }], button: { label: 'Search' } },
    { type: 'table', id: 'rt_tbl', cols: [{ h: 'Return No.', w: '130px' }, { h: 'Damages Y/N', w: '100px' }, { h: 'Requested Date', w: '120px' }, { h: 'Status', w: '190px' }, { h: 'Original SO No.', w: '120px' }, { h: 'Original Outbound No.', w: '160px' }, { h: 'Original Tracking No.', w: '150px' }, { h: 'Recipient Name' }], rows: [row(st, tone)] }] });
  const det = { type: 'pc', nav: 'Inbound', tabs: T, title: 'Return Detail', sub: '← Back To List', body: [
    { type: 'table', id: 'rd_tbl', cols: [{ h: 'Return No.' }, { h: 'Status' }, { h: 'Original SO No.' }, { h: 'Original Outbound No.' }, { h: 'Recipient Name' }], rows: [{ cells: ['RTN26120101', { id: 'rd_st', html: 'Waiting Approval' }, 'SO-0001', 'OTB2612010001', 'Demo Customer'] }] },
    { type: 'table', id: 'rd_items', cols: [{ h: 'Status' }, { h: 'Product Description' }, { h: 'SKU' }, { h: 'UOM' }, { h: 'Normal Qty' }, { h: 'Damaged Qty' }], rows: [{ cells: ['Wait', 'Basic Tee White M', 'TEE-WHT-M', 'EA', '1', '0'] }] },
    { type: 'cols', items: [{ title: 'Warehouse Comments', blocks: [{ type: 'note', text: '상품 상태 양호 · 재입고 가능' }] }, { id: 'rd_cm', title: 'Seller Comments', blocks: [{ type: 'form', cols: 1, fields: [{ id: 'rd_ct', label: '', ph: 'Comment' }] }] }] },
    { type: 'buttons', items: [{ id: 'rd_ok', label: 'Confirm', kind: 'p' }] }] };
  SCN({
    screens: { list: list('Waiting Approval', 'warn'), det, done: list('Return Order Approved', 'ok') },
    steps: [
      { screen: 'list', t: '이 시나리오: 반품 승인하기', d: '센터가 화주 확인이 필요하다고 표시한 반품은 Waiting Approval로 와요. 승인해야 센터가 재입고나 폐기를 진행해요. 메뉴는 Inbound > Receipt/Return Order > Return Inquiry예요.', hl: ['side_1'] },
      { screen: 'list', t: 'Waiting Approval 행을 두 번 눌러요', d: 'Return Detail 화면이 열려요.', hl: ['rt_r1'], cur: 'rt_st', click: true },
      { screen: 'det', t: '반품 내용을 확인해요', d: '반품 번호 · 원래 출고 번호 · 상태를 보고, 아래에서 반품 상품과 정상 · 파손 수량을 확인해요. 센터 의견은 Warehouse Comments에 보여요.', hl: ['rd_tbl', 'rd_items'] },
      { screen: 'det', t: '의견을 남기고 Confirm', d: 'Seller Comments에 센터에 전할 말(예: 재입고해 주세요)을 적고 Confirm을 눌러요. 「The status cannot be changed」가 뜨면 센터가 반품 접수를 아직 마무리하지 않은 거예요. 센터에 처리를 요청한 뒤 다시 승인해요.', do: { set: { rd_ct: '재입고해 주세요' } }, hl: ['rd_cm'], cur: 'rd_ok', click: true },
      { screen: 'done', t: 'Return Order Approved로 바뀌어요', d: '이제 센터가 재입고(Restock Processing)나 폐기(Disposal Processing)를 진행하고, 끝나면 Complete가 돼요.', hl: ['rt_st'] },
    ],
  });
})();
