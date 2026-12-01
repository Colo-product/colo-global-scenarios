/* C4-d 「Quantity does not match」 — 가이드 부록(5.3) 기준: 폐기 존 재고를 Restock 이동으로 옮기려 할 때 */
(function () {
  const L = LIB.center, K = L.K;
  const cols = [{ h: '', w: '36px' }, { h: 'Status', w: '80px' }, { h: 'Work Instruction Number', w: '170px' }, { h: 'Move Type', w: '120px' }, { h: 'Moving Qty', w: '90px' }, { h: 'From · Location No.', w: '130px' }, { h: 'Product Description' }, { h: 'To · Location No.', w: '120px' }];
  SCN({
    screens: {
      t: L.tab('Move Work', [{ type: 'dtitle', text: 'Scan Location QR Code', sub: 'From ZN-DISP-1' }, { type: 'scan', id: 'q', ph: 'Scan Your Code' }, { type: 'infos', rows: [['SKU', K.SKU], ['Move Type', 'Restock'], ['Qty', '2(EA)'], ['To Location', 'A010101']] }, { type: 'big', id: 'ok', label: 'CONFIRM' }]),
      pc: L.list({ nav: 'Inventory', side: L.SIDE.ic, sideOn: 3, title: 'Moving List', filters: [{ label: 'Created Date', value: '2026-12-02' }, { label: 'Status', value: '2 Status' }], cols, rows: [L.chkRow('r1', [H.badge('warn', 'Wait'), 'MV2612020002', 'Restock', '2', 'ZN-DISP-1', K.NAME, 'A010101'])] }),
    },
    steps: [
      { screen: 't', t: '이 시나리오: 「Quantity does not match」가 뜰 때', d: '폐기 존(ZN-DISP-…)에 있는 재고를 Restock 이동으로 다시 로케이션에 넣으려 하면 이 안내가 떠요.', hl: ['q'] },
      { screen: 't', t: '왜 막히나요', d: '폐기 존에 들어간 재고는 이동으로 되돌리지 않아요. 다시 팔 수 있게 만드는 양품화는 입고 CS나 반품 처리에서 해요.', do: { set: { q: 'ZN-DISP-1' } }, hl: ['q'], cur: 'ok', click: true, alert: { tone: 'err', title: 'Error!', text: 'Quantity does not match' } },
      { screen: 'pc', t: '만든 작업은 Cancel로 지워요', d: 'Inventory > Inventory Control > Relocation에서 그 작업을 체크하고 오른쪽 위 Cancel을 눌러요. 양품화가 필요하면 입고 CS(Inbound Troubleshooting)나 반품 처리로 진행해요.', do: { html: { r1_c: H.chk(true) } }, hl: ['r1', 'tb_cancel'], cur: 'tb_cancel', click: true },
    ],
  });
})();
