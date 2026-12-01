/* C4-b 재고 보류 · 풀기 — 가이드 5.2 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const ch = { id: 'ch', title: 'Inventory Adjustment', w: 900, y: 40, blocks: [
    { type: 'kv', items: [['Client', K.CL], ['SKU', K.SKU], ['Location No.', 'A010101']] },
    { type: 'lab', text: 'Change Type' }, { type: 'select', id: 'ch_type', ph: 'Select' },
    { type: 'table', id: 'ch_tbl', cols: [{ h: '' }, { h: 'Before Change UOM' }, { h: 'After Change UOM' }], rows: [{ id: 'ch_av', cells: ['Available Quantity', '12', { id: 'ch_av2', html: '12' }] }, { id: 'ch_hd', cells: ['Temporary Hold Qty', '0', { id: 'ch_hd2', html: '0' }] }] },
    { type: 'form', cols: 2, fields: [{ label: 'Change Reason', value: 'Others' }, { id: 'ch_why', label: 'Detail Reason', req: true, ph: 'Detail Reason' }] }],
    footer: [{ id: 'ch_save', label: 'SAVE', kind: 'p' }] };
  SCN({
    screens: { pc: L.list({ nav: 'Inventory', side: L.SIDE.inv, sideOn: 2, title: 'Inventory Adjustment', filters: [{ label: 'Client', value: K.CL }, { label: 'Location' }, { label: 'SKU', value: K.SKU }],
      cols: [{ h: 'Client' }, { h: 'SKU' }, { h: 'Location No.' }, { h: 'Current Stock' }, { h: 'Available Quantity' }, { h: 'Temporary Hold Qty' }], rows: [{ id: 'r1', cells: [K.CL, K.SKU, 'A010101', '12', { id: 'r1_av', html: '12' }, { id: 'r1_hd', html: '0' }] }], modals: [ch] }) },
    steps: [
      { screen: 'pc', t: '이 시나리오: 재고 보류하기 · 풀기', d: '파손 의심 · 검품 대기처럼 잠시 출고되면 안 되는 재고를 보류(Hold)해요. 메뉴는 Inventory > Product/Inventory Inquiry > Inventory Adjustment예요.', hl: ['side_2'] },
      { screen: 'pc', t: '재고 행을 두 번 눌러요', d: '화주 · 로케이션 · SKU로 찾은 뒤 행을 두 번 눌러요.', hl: ['r1'], cur: 'r1', click: true },
      { screen: 'pc', t: 'Change Type을 먼저 골라요', d: '보류는 Hold Stock, 풀기는 Hold-off Stock이에요. 안 고르고 저장하면 「Required request parameter does not exist」가 떠요.', do: { show: ['ch'], set: { ch_type: 'Hold Stock' } }, cam: { el: 'ch', pad: 20 }, hl: ['ch_type'], cur: 'ch_type', click: true },
      { screen: 'pc', t: '보류 수량을 넣어요', d: 'Temporary Hold Qty의 After Change UOM에 보류할 수량을 넣어요. 출고 가능 수량이 그만큼 줄어요. 풀 때는 Hold-off Stock을 고르고 Available Quantity를 늘려요.', do: { show: ['ch'], set: { ch_type: 'Hold Stock' }, html: { ch_hd2: '<b>2</b>', ch_av2: '10' } }, cam: { el: 'ch', pad: 20 }, hl: ['ch_hd'] },
      { screen: 'pc', t: '상세 사유를 적고 SAVE', d: '사유 선택지는 No-Selected / Others뿐이라 파손 · 검품 같은 이유는 상세 사유에 적어요. 상세 사유는 꼭 넣어야 해요.', do: { show: ['ch'], set: { ch_type: 'Hold Stock', ch_why: '파손 의심 — 검품 대기' }, html: { ch_hd2: '<b>2</b>', ch_av2: '10' } }, cam: { el: 'ch', pad: 20 }, hl: ['ch_why_f'], cur: 'ch_save', click: true },
      { screen: 'pc', t: '목록에서 확인해요', d: 'Available Quantity가 줄고 Temporary Hold Qty에 보류 수량이 보여요.', do: { hide: ['ch'], html: { r1_av: '<b>10</b>', r1_hd: '<b>2</b>' } }, hl: ['r1_av', 'r1_hd'] },
    ],
  });
})();
