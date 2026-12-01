/* C3-a 나눠 도착한 짐 받기(분할 입하) — stg 확인 12/01 (ROUND 2) */
(function () {
  const L = LIB.inbound;
  SCN({
    screens: { tRS: L.tRecvScan(), tRI: L.tRecvInfo(), tRZ: L.tRecvZone(),
      list: L.roList({ tone: 'rcv', text: 'RECEIVED', round: 2, act: 0 }, { modals: [{ id: 'det', title: 'Inbound Detail · INBOUND HISTORY', w: 820, y: 80, blocks: [
        { type: 'lab', text: 'Round List' },
        { type: 'table', id: 'det_rounds', cols: [{ h: 'ROUND', w: '80px' }, { h: 'Received Date' }, { h: 'Receiving Type' }, { h: 'Actual Received Unit Qty' }], rows: [{ cells: ['1', '2026-12-01', 'Box', '1'] }, { cells: ['2', '2026-12-02', 'Box', '1'] }] }] }] }) },
    steps: [
      { screen: 'tRS', t: '이 시나리오: 짐이 나눠서 도착했을 때', d: '한 입고 신청의 상자가 며칠에 걸쳐 나눠 오면, 올 때마다 같은 RO 번호로 입하해요. 회차(ROUND)가 하나씩 쌓여요. 먼저 도착한 상자는 기본 시나리오처럼 입하해요.', do: { set: { rs_scan: L.RO } }, hl: ['rs_scan'], cur: 'rs_scan', click: true },
      { screen: 'tRI', t: '나중에 온 상자도 같은 RO로 받아요', d: '남은 상자가 오면 RECEIVING / RETURN > Receive Shipment에서 같은 RO 번호를 다시 스캔하고, 이번에 받은 단위와 개수를 넣어요.', do: { cls: { ri_box: 'sel' }, set: { ri_qty: '1' } }, hl: ['ri_types', 'ri_qty'], cur: 'ri_next', click: true },
      { screen: 'tRZ', t: '「ROUND: 2」가 뜨면 두 번째 입하 끝', d: '입하 존을 스캔하면 회차 번호가 하나 늘어서 「ROUND: 2」로 떠요.', do: { set: { rz_scan: 'ZN-RECV-1' } }, alert: { tone: 'ok', title: 'Success!', text: 'Success · RO NO.: ' + L.RO + ' · ROUND: 2' }, hl: ['rz_scan'] },
      { screen: 'list', t: 'PC에서 회차별로 확인해요', d: 'Receipt Order의 Receiving Round에 회차 수가 보여요. 행을 두 번 눌러 INBOUND HISTORY 탭의 Round List에서 회차별 받은 날짜와 수량을 볼 수 있어요. 검수는 회차와 관계없이 RO 전체 수량으로 해요.', do: { show: ['det'] }, cam: { el: 'det', pad: 20 }, hl: ['det_rounds'] },
    ],
  });
})();
