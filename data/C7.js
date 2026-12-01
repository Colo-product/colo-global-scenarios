/* C7 선송장으로 출고하기(JP) — 가이드 6.7(jp 실행) 기준 */
(function () {
  const L = LIB.center, K = L.K, TRK = '366001234567';
  const up = { id: 'up', title: 'Upload Invoice Result CSV (DAIWA)', w: 520, y: 150, blocks: [{ type: 'drop', id: 'up_f', text: 'Drag the file here', sub: 'Allowed Files: .csv' }], footer: [{ id: 'up_ok', label: 'SAVE', kind: 'p' }] };
  const csv = { id: 'csv', title: 'invoice_result.csv', w: 520, y: 150, blocks: [{ type: 'table', id: 'csv_t', cols: [{ h: '', w: '40px' }, { h: 'A' }, { h: 'B' }], rows: [{ cells: ['1', K.OTB, TRK] }, { cells: ['2', K.OTB2, '366001234568'] }] }, { type: 'info', text: '제목 줄 없이 1행부터 · A열 출고 번호 · B열 송장번호(텍스트로 저장)' }] };
  const so = L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 0, title: 'Shipment Order', filters: [{ label: 'Date Range', value: '2026-12-02' }, { label: 'Client', value: K.CL }],
    cols: [{ h: 'Status', w: '130px' }, { h: 'Outbound No.', w: '150px' }, { h: 'Tracking No.', w: '150px' }, { h: 'Carrier Type', w: '110px' }, { h: 'Recipient Name' }], rows: [{ id: 's1', cells: [{ id: 's1_st', html: H.badge('info', 'Order Received') }, K.OTB, { id: 's1_t', html: '-' }, { id: 's1_c', html: 'N/A' }, '山田 太郎'] }],
    pops: [L.act([{ id: 'a_dl', label: 'Download Outbound CSV (DAIWA)' }, { id: 'a_up', label: 'Upload Invoice Result CSV (DAIWA)' }, { label: 'Outbound Create(Excel)' }])], modals: [csv, up] });
  const pk = { id: 'pk', title: 'Picking instruction', w: 520, y: 140, blocks: [{ type: 'lab', text: 'Select Type' }, { type: 'list', items: [{ k: 'Cluster' }, { id: 'pk_inv', k: 'Cluster (Invoice)', sel: true }, { k: 'Single' }] }, { type: 'kv', id: 'pk_trk', items: [['Tracking No.', TRK]] }], footer: [{ id: 'pk_ok', label: 'Save', kind: 'p' }] };
  SCN({
    screens: {
      so,
      nb: L.nb([L.nbRow('r1', K.OTB, 'SO-0001', 'Y', null, true)], { modals: [pk] }),
      tp: L.tPick({ title: 'Scan Shipping Label', sub: K.CART, body: [{ type: 'tablerow', id: 'tp_cnt', items: [['1A', TRK], ['Matched', '1 / 1']] }, { type: 'big', id: 'tp_go', label: 'Start Picking' }] }),
      done: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 0, title: 'Shipment Order', filters: [{ label: 'Date Range', value: '2026-12-02' }], cols: [{ h: 'Status', w: '130px' }, { h: 'Outbound No.', w: '150px' }, { h: 'Tracking No.', w: '150px' }, { h: 'Carrier Type', w: '110px' }, { h: 'Recipient Name' }], rows: [{ id: 'd1', cells: [{ id: 'd1_st', html: H.badge('ok', 'Shipped') }, K.OTB, TRK, 'SAGAWA', '山田 太郎'] }] }),
    },
    steps: [
      { screen: 'so', t: '이 시나리오: 선송장으로 출고하기(일본 JP 리전)', d: '택배사 송장을 출고 전에 미리 발행해 올리고, 송장 단위로 카트 칸에 짝지어 피킹해요. 일본(JP) 리전에서만 써요.', hl: ['side_0'] },
      { screen: 'so', t: '출고 CSV를 내려받아 송장을 발행해요', d: 'Action > Download Outbound CSV (DAIWA)에서 주문을 고르고 DOWNLOAD를 눌러요. 받은 sagawa_ehiden_YYYYMMDD.csv를 佐川 e飛伝에 올려 송장을 발행해요.', do: { show: ['act'] }, hl: ['act'], cur: 'a_dl', click: true },
      { screen: 'so', t: '결과 CSV는 제목 줄 없이', d: '1행부터 A열에 출고 번호(OTB…), B열에 송장번호를 넣어요. 제목 줄이 있으면 「Excel upload failed」로 전체가 실패해요.', do: { show: ['csv'] }, cam: { el: 'csv', pad: 60 }, hl: ['csv_t'] },
      { screen: 'so', t: 'Upload Invoice Result CSV (DAIWA)', d: 'Action > Upload Invoice Result CSV (DAIWA)에서 CSV를 올리고 SAVE를 눌러요(최대 5분). 「File upload successful.」이 뜨면 Tracking No.와 Carrier Type이 채워져요.', do: { hide: ['csv'], show: ['up'], html: { up_f: 'invoice_result.csv' } }, cam: { el: 'up', pad: 60 }, cur: 'up_ok', click: true, alert: { tone: 'ok', title: 'Success!', text: 'File upload successful.' } },
      { screen: 'nb', t: '피킹 지시는 Cluster (Invoice)', d: 'B2C (Non-Batch)에서 Picking instruction을 누르고 Cluster (Invoice)를 골라요. Tracking No.가 비어 있으면 CSV부터 다시 확인해요.', do: { show: ['pk'] }, cam: { el: 'pk', pad: 60 }, hl: ['pk_inv', 'pk_trk'], cur: 'pk_ok', click: true },
      { screen: 'tp', t: '태블릿: 카트 칸에 송장을 짝지어요', d: 'Cluster Picking에서 카트를 스캔하고 칸마다 송장 바코드를 찍어요. 짝지은 수가 주문 수와 같아지면 Start Picking을 눌러요. 이후 피킹 · 패킹은 일반 B2C와 같아요.', do: { set: { tp_s: TRK } }, hl: ['tp_s', 'tp_cnt'], cur: 'tp_go', click: true },
      { screen: 'done', t: '게일로드 스캔 후 Shipped', d: '패킹 마지막 단계에 올린 송장번호가 나와요. 새로 발행하지 않아요. 게일로드에서 택배사 존(예: ZN-SHIP-SAGAWA-1)을 찍으면 Shipped가 되고 Tracking No.는 선송장 번호 그대로예요.', hl: ['d1_st'] },
    ],
  });
})();
