/* C3 입하 → 검수 → 적치 → 승인 — stg 확인 12/01 */
(function () {
  const L = LIB.inbound;
  SCN({
    screens: {
      list: L.roList({ tone: 'req', text: 'REQUESTED/NOT ARRIVED' }),
      tRS: L.tRecvScan(), tRI: L.tRecvInfo(), tRZ: L.tRecvZone(),
      pS: L.pStart(), pI: L.pInsp(), pQ: L.pQty(), pW: L.pWork(),
      pL: L.pLabel({ labels: [], rem: '5', cnt: '0 / 5' }), pZ: L.pZone(), pI2: L.pInsp({ nr: '5', diff: '0', stow: true }),
      tS: L.tStow(), tSL: L.tStowLoc(),
      done: L.roList({ tone: 'ready', text: 'READY FOR APPROVAL', round: 1, act: 5, diff: '0' }, { modals: [{ id: 'det', title: 'Inbound Detail', w: 900, y: 50, blocks: [
        { type: 'tbar', tabs: ['INBOUND REQUEST LIST', 'INBOUND HISTORY'], items: [] },
        { type: 'kv', items: [['RO NO.', L.RO], ['client', L.CLIENT], ['ROUND', '1'], ['Receiving Type', 'Box']] },
        { type: 'table', cols: [{ h: 'SKU' }, { h: 'PRODUCT DESCRIPTION' }, { h: 'Requested Qty' }, { h: 'Actual Received Qty' }], rows: [{ cells: [L.SKU, L.NAME, '5', '5'] }] }],
        footer: [{ label: '↻' }, { id: 'det_ok', label: 'APPROVE', kind: 'p' }, { label: 'SAVE' }] }] }),
    },
    steps: [
      { screen: 'list', t: '이 시나리오: 입고 받기', d: '화주가 신청한 입고를 센터가 받아서(입하) 검수하고, 로케이션에 넣고(적치), 승인으로 마치는 전체 흐름이에요. 입고 신청은 Inbound > Receipt Order에 REQUESTED/NOT ARRIVED로 보여요.', hl: ['ro_st'], cur: 'ro_st' },
      { screen: 'tRS', t: '태블릿에서 입고 번호를 찍어요', d: 'RECEIVING / RETURN > Receive Shipment에서 상자에 붙은 RO 번호(INB…)를 스캔해요.', do: { set: { rs_scan: L.RO } }, hl: ['rs_scan'], cur: 'rs_scan', click: true },
      { screen: 'tRI', t: '받은 단위와 개수를 넣어요', d: 'RECEIVE TYPE에서 Box · Pallet 같은 단위를 고르고, RECEIVE UNIT QTY에 받은 상자 수를 넣은 뒤 NEXT를 눌러요.', do: { cls: { ri_box: 'sel' }, set: { ri_qty: '1' } }, hl: ['ri_types', 'ri_qty'], cur: 'ri_next', click: true },
      { screen: 'tRZ', t: '입하 존을 찍으면 입하 끝', d: '짐을 둔 입하 존(예: ZN-RECV-1) 바코드를 스캔해요. 「ROUND: 1」이 뜨면 입하가 끝난 거예요.', do: { set: { rz_scan: 'ZN-RECV-1' } }, alert: { tone: 'ok', title: 'Success!', text: 'Success · RO NO.: ' + L.RO + ' · ROUND: 1' }, hl: ['rz_scan'], cur: 'rz_scan', click: true },
      { screen: 'pS', t: 'PC에서 검수를 시작해요', d: 'Inbound > Receiving Job Process에서 START를 누르고 RO 번호를 스캔해요.', do: { set: { ps_scan: L.RO } }, hl: ['ps_scan_w'], cur: 'ps_scan_go', click: true },
      { screen: 'pI', t: '상품을 스캔해요', d: '예정 상품 목록이 나와요. 검수할 상품의 SKU를 스캔해요.', do: { set: { pi_scan: L.SKU } }, hl: ['pi_tbl'], cur: 'pi_scan', click: true },
      { screen: 'pQ', t: '센 수량을 넣고 ENTER COMPLETED', d: '실제로 센 수량을 넣어요. 넣은 수량이 확정 수량에 더해져요.', do: { set: { pq_in: '5', pq_af: 'After save 5' } }, hl: ['pq'], cur: 'pq_go', click: true },
      { screen: 'pW', t: '부가 작업을 기록해요', d: '라벨 작업 · 팔레트 작업처럼 한 일이 있으면 CREATE A NEW RO WORK로 기록하고, 없으면 RO WORK INFORMATION COMPLETE를 눌러요.', hl: ['pw_new', 'pw_done'], cur: 'pw_done', click: true },
      { screen: 'pL', t: '임시 라벨을 만들어요', d: '+ TEMPORARY BIN LABEL CREATE에서 이 라벨에 담을 수량(PUTAWAY QTY)을 넣고 COMPLETE를 눌러요. TMP 라벨이 출력돼요.', do: { show: ['pl_m'], set: { pl_q: '5' } }, cam: { el: 'pl_m', pad: 30 }, hl: ['pl_q'], cur: 'pl_ok', click: true },
      { screen: 'pZ', t: '라벨을 붙이고 적치 대기 존을 찍어요', d: 'TMP 라벨을 스캔한 뒤, 상품을 옮겨 둔 적치 대기 존(예: ZN-STOW-1)을 스캔해요. 목록으로 돌아오면 상품 행에 STOW가 보여요.', do: { set: { pz_scan: 'ZN-STOW-1' } }, hl: ['pz_scan_w'], cur: 'pz_scan_go', click: true },
      { screen: 'tS', t: '태블릿에서 TMP 라벨을 찍어요', d: 'RECEIVING / RETURN > Stow에서 TMP 라벨을 스캔해요. 창에서 단위(UOM)와 수량을 넣고 CONFIRM을 눌러요.', do: { set: { st_scan: 'TMP-10001', st_uom: 'EA', st_q: '5' }, show: ['st_m'] }, hl: ['st_m'], cur: 'st_ok', click: true },
      { screen: 'tSL', t: '넣을 로케이션을 찍어요', d: '추천 로케이션(RECOMMENDATION PICK / STORAGE LOCATION)을 보고 넣을 곳의 바코드를 스캔해요. 수량을 넣고 CONFIRM을 누르면 재고가 생겨요.', do: { set: { sl_scan: 'A010101', sl_q: '5' }, show: ['sl_m'] }, hl: ['sl_scan', 'sl_m'], cur: 'sl_ok', click: true },
      { screen: 'done', t: 'PC에서 승인하면 끝', d: '모두 적치하면 Receipt Order에서 READY FOR APPROVAL이 돼요. 행을 두 번 눌러 Inbound Detail에서 APPROVE를 누르면 COMPLETED로 마감돼요.', do: { show: ['det'] }, cam: { el: 'det', pad: 20 }, hl: ['det_ok'], cur: 'det_ok', click: true },
    ],
  });
})();
