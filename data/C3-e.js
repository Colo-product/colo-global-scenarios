/* C3-e 입고 CS 양품화 · 폐기 처리 — stg 확인 12/01 (DMG 분할 승인 → 태블릿 폐기) */
(function () {
  const L = LIB.inbound;
  SCN({
    screens: {
      ts: { type: 'pc', nav: 'Admin', tabs: ['Dashboard', 'Inbound Troubleshooting'], side: ['Inbound Troubleshoot', 'Picking Troubleshooting', 'Packing Troubleshooting'],
        body: [{ type: 'toolbar' }, { type: 'filters', items: [{ label: 'Created Date', value: '2026-12-01' }, { label: 'Client Name' }, { label: 'Status', value: 'All Status' }], button: { label: 'Search' } },
          { type: 'table', cols: [{ h: 'Inbound No.', w: '150px' }, { h: 'CS No.', w: '150px' }, { h: 'Status', w: '170px' }, { h: 'Type', w: '80px' }, { h: 'Client Name' }, { h: 'Seller Approval', w: '120px' }, { h: 'Created Date', w: '140px' }],
            rows: [{ id: 'ts_r1', cells: [L.RO, { id: 'ts_cs', html: 'ICS202612010001' }, { id: 'ts_st', html: 'Warehouse Approving' }, H.badge('err', 'DMG'), L.CLIENT, '-', '2026-12-01 10:03'] },
              { id: 'ts_r2', cells: ['', '', '', '', '', '', ''] }] }],
        modals: [{ id: 'csd', title: 'CS Details · ICS202612010001', w: 760, y: 40, blocks: [
          { type: 'kv', items: [['Scheduled Receiving Qty', '5'], ['Confirm Qty', '5'], ['CS QTY', '1']] },
          { type: 'kv', items: [['RO No.', L.RO], ['SKU', L.SKU], ['Status', 'WAREHOUSE APPROVING']] },
          { type: 'lab', text: 'Damaged CS Approve · RESTOCK / DISPOSE SPLIT' },
          { type: 'form', id: 'csd_split', cols: 2, fields: [{ id: 'csd_re', label: 'RESTOCK QTY', value: '0' }, { id: 'csd_di', label: 'DISPOSAL QTY', value: '0' }] }],
          footer: [{ label: 'CANCEL CS' }, { id: 'csd_ok', label: 'CS APPROVE', kind: 'p' }] }] },
      tC: { type: 'tablet', title: 'Inbound CS - Restock / Dispose', body: [{ type: 'dtitle', text: 'Scan inbound CS barcode' }, { type: 'scan', id: 'tc_scan', ph: 'ICS000000 Scan Your Code' }] },
      tD: { type: 'tablet', title: 'Inbound CS - Restock / Dispose', body: [{ type: 'dtitle', id: 'td_t', text: 'Dispose CS Item', sub: 'Scan disposal zone' }, { type: 'scan', id: 'td_scan', ph: 'Scan Your Code' }, { type: 'infos', rows: [['CS NO', 'ICS202612010002'], ['SKU', L.SKU], ['Damaged Quantity', '1']] }, { type: 'illus', text: 'DISPOSAL' }],
        modals: [{ id: 'td_m', title: 'ZN-DISP-1', y: 260, blocks: [{ type: 'infos', rows: [['Stowing Location', 'ZN-DISP-1'], ['Remain Qty', '1']] }, { type: 'select', id: 'td_q', ph: 'Qty' }], footer: [{ label: 'CANCEL' }, { id: 'td_ok', label: 'CONFIRM', kind: 'p' }] }] },
    },
    steps: [
      { screen: 'ts', t: '이 시나리오: 파손 상품 처리하기', d: '파손 · 유통기한 경과로 만든 폐기 CS는 센터가 먼저 승인하면서 양품화(다시 입고)와 폐기 수량을 나눠요. 그다음 태블릿에서 실물을 옮겨요. Admin > Troubleshooting > Inbound Troubleshooting에서 해요.', hl: ['ts_st'], cur: 'ts_cs' },
      { screen: 'ts', t: 'CS 행을 두 번 눌러 상세를 열어요', d: 'Status가 Warehouse Approving인 CS가 센터 승인을 기다리는 거예요.', do: { show: ['csd'] }, cam: { el: 'csd', pad: 20 }, hl: ['csd_split'] },
      { screen: 'ts', t: '양품화 · 폐기 수량을 나누고 CS APPROVE', d: 'RESTOCK QTY와 DISPOSAL QTY의 합이 CS 수량과 같아야 해요. CS APPROVE를 누르고 확인 창에서 Confirm을 눌러요.', do: { show: ['csd'], set: { csd_di: '1' } }, cam: { el: 'csd', pad: 20 }, hl: ['csd_split'], cur: 'csd_ok', click: true, alert: { tone: 'ok', title: 'Success!', text: 'The damaged CS approval and split have been applied.' } },
      { screen: 'ts', t: '새 CS 번호가 생겨요', d: '원래 CS는 Split Confirmed가 되고, 승인된 수량으로 새 CS(Approved)가 생겨요. 태블릿에서는 이 새 CS 번호를 써요. 원래 번호를 찍으면 「The inbound was not found.」가 떠요.', do: { hide: ['csd'], html: { ts_st: 'Split Confirmed', ts_r2: '<div>INB202612010001</div><div><b>ICS202612010002</b></div><div>Approved</div><div><span class="badge err">DMG</span></div><div>Demo Seller</div><div>-</div><div>2026-12-01 10:05</div>' }, cls: { ts_r2: 'tr sel' } }, hl: ['ts_r2'] },
      { screen: 'tC', t: '태블릿에서 새 CS 번호를 찍어요', d: 'RECEIVING / RETURN > Inbound CS - Restock / Dispose에서 승인으로 생긴 CS 번호를 스캔해요.', do: { set: { tc_scan: 'ICS202612010002' } }, hl: ['tc_scan'], cur: 'tc_scan', click: true },
      { screen: 'tD', t: '폐기 존과 상품을 찍어요', d: '폐기 존(예: ZN-DISP-1)을 스캔하고, 상품은 SKU 코드로 스캔해요. 수량을 넣고 CONFIRM을 누르면 끝나요. 양품화는 같은 방식으로 보관할 로케이션에 넣어요.', do: { set: { td_scan: 'ZN-DISP-1', td_q: '1' }, show: ['td_m'] }, hl: ['td_m'], cur: 'td_ok', click: true },
    ],
  });
})();
