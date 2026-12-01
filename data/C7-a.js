/* C7-a 「Excel upload failed」 — 가이드 6.7 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const csv = { id: 'csv', title: 'invoice_result.csv', w: 560, y: 120, blocks: [{ type: 'table', id: 'csv_t', cols: [{ h: '', w: '40px' }, { h: 'A' }, { h: 'B' }], rows: [{ id: 'csv_h', cells: ['1', { id: 'csv_h1', html: H.red('Outbound No.') }, { id: 'csv_h2', html: H.red('Tracking No.') }] }, { cells: ['2', K.OTB, { id: 'csv_b', html: H.red('3.66001E+11') }] }] }] };
  SCN({
    screens: { so: L.list({ nav: 'Outbound', side: L.SIDE.out, sideOn: 0, title: 'Shipment Order', filters: [{ label: 'Date Range', value: '2026-12-02' }], cols: [{ h: 'Outbound No.' }, { h: 'Tracking No.' }], rows: [{ cells: [K.OTB, '-'] }], modals: [csv] }) },
    steps: [
      { screen: 'so', t: '이 시나리오: 「Excel upload failed」가 뜰 때', d: '선송장 결과 CSV를 올렸는데 파일 전체가 실패하는 경우예요.', alert: { tone: 'err', title: 'Error!', text: 'Excel upload failed' } },
      { screen: 'so', t: '첫 줄에 제목이 있는지 봐요', d: '제목 줄을 넣으면 제목도 데이터로 읽어 파일 전체가 실패해요. 1행부터 바로 데이터를 넣어요.', do: { show: ['csv'] }, cam: { el: 'csv', pad: 50 }, hl: ['csv_h'] },
      { screen: 'so', t: '송장번호가 깨졌는지 봐요', d: '엑셀에서 송장번호가 3.66001E+11처럼 바뀌지 않게 B열을 텍스트로 저장한 뒤 다시 올려요.', do: { show: ['csv'] }, cam: { el: 'csv', pad: 50 }, hl: ['csv_b'] },
    ],
  });
})();
