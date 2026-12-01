/* S3-b 나눠 도착한 입고 보기 — 목록 stg 확인 12/01, 상세 창은 가이드 4.3 캡처 기준 */
(function () {
  const L = LIB.seller, P = L.P;
  const det = { id: 'det', title: 'Inbound Detail', w: 960, y: 40, blocks: [
    { type: 'tbar', id: 'det_tb', on: 1, tabs: ['INBOUND REQUEST LIST', 'INBOUND HISTORY'], items: [] },
    { type: 'kv', id: 'det_kv', items: [['RO', P.RO], ['Status', 'PROCESSING'], ['ROUND', '2'], ['Total Actual Received Unit Qty', '2']] },
    { type: 'lab', text: 'Round List' },
    { type: 'table', id: 'det_round', cols: [{ h: 'ROUND', w: '80px' }, { h: 'Received Date' }, { h: 'Receiving Type' }, { h: 'LOAD TYPE' }, { h: 'Actual Received Unit Qty' }], rows: [{ cells: ['1', '2026-12-03', 'Box', '-', '1'] }, { cells: ['2', '2026-12-05', 'Box', '-', '1'] }] },
    { type: 'lab', text: 'SKU' },
    { type: 'table', id: 'det_sku', cols: [{ h: 'SKU' }, { h: 'PRODUCT DESCRIPTION' }, { h: 'Requested Qty' }, { h: 'Actual Received Qty' }, { h: 'REMAINING QTY' }], rows: [{ cells: [P.SKU, P.NAME, '10', '6', '4'] }] }],
    footer: [{ label: 'SAVE', kind: 'off' }] };
  SCN({
    screens: { list: L.inList({ st: 'PROCESSING', tone: 'proc', round: 2, act: 6, diff: '-4', modals: [det] }) },
    steps: [
      { screen: 'list', t: '이 시나리오: 나눠 도착한 입고 보기', d: '짐이 여러 번에 나눠 도착하면 센터가 회차(Round)별로 받아요. 어디까지 들어왔는지 Inbound > Receipt/Return Order에서 봐요.', hl: ['il_r1'] },
      { screen: 'list', t: '받은 횟수와 수량을 봐요', d: 'Receiving Round는 센터가 지금까지 받은 횟수예요. Requested Qty(신청) · Actual Received Qty(실제 받은 수량) · QTY Difference(차이)를 같이 봐요.', hl: ['il_round', 'il_act', 'il_diff'] },
      { screen: 'list', t: '행을 두 번 눌러 상세를 열어요', d: 'Inbound Detail 창이 열려요.', hl: ['il_r1'], cur: 'il_st', click: true },
      { screen: 'list', t: 'INBOUND HISTORY에서 회차별 이력', d: 'Round List에 회차마다 받은 날짜 · 형태 · 수량이 한 줄씩 보여요. 아래 SKU 표에서 상품별 신청 · 받은 · 남은 수량(REMAINING QTY)을 봐요.', do: { show: ['det'] }, cam: { el: 'det', pad: 20 }, hl: ['det_round', 'det_sku'] },
    ],
  });
})();
