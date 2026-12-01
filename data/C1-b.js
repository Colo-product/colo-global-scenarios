/* C1-b 로케이션 엑셀 등록이 안 될 때 — 가이드 2.3 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const up = { id: 'up', title: 'Excel Upload', w: 560, y: 120, blocks: [{ type: 'buttons', align: 'left', items: [{ label: 'Download Excel Template' }] }, { type: 'drop', id: 'up_f', text: 'location.xlsx' }], footer: [{ id: 'up_ok', label: 'SAVE', kind: 'p' }] };
  const xl = { id: 'xl', title: 'location.xlsx', w: 760, y: 120, blocks: [{ type: 'table', cols: [{ h: '', w: '40px' }, { h: 'ZONE' }, { h: 'AISLE' }, { h: 'BAY' }, { h: 'LEVEL' }, { h: 'POSITION' }, { h: 'SLOT TYPE' }, { h: 'LOCATION TYPE' }], rows: [{ id: 'xl_dup', cells: ['3', 'A', '01', '01', '0', '1', 'BIN', 'PICK'] }, { cells: ['4', 'GT', '01', '02', '1', '1', 'BIN', 'PICK'] }] }, { type: 'note', id: 'xl_n', text: '3행 A010101은 이미 있는 로케이션' }] };
  SCN({
    screens: { pc: L.list({ nav: 'Inventory', tab: 'Location Report', side: L.SIDE.loc, title: 'Master Control', filters: [{ label: 'Location Type' }, { label: 'Zone' }], cols: [{ h: 'Location No.' }, { h: 'Location Type' }, { h: 'Slot Type' }], rows: [{ id: 'l1', cells: ['A010101', 'Picking Location', 'BIN'] }], modals: [up, xl] }) },
    steps: [
      { screen: 'pc', t: '이 시나리오: 로케이션 엑셀 등록이 안 될 때', d: 'Inventory > Location Report > Master Control > Action > Excel Upload로 올렸는데 「The Excel column value is invalid (e.g. must be greater than zero).」만 뜨는 경우예요.', do: { show: ['up'] }, cam: { el: 'up', pad: 60 }, cur: 'up_ok', click: true, alert: { tone: 'err', title: 'Error!', text: 'The Excel column value is invalid (e.g. must be greater than zero).' } },
      { screen: 'pc', t: '이미 있는 로케이션이 섞였는지 봐요', d: '이미 있는 로케이션이 한 줄이라도 섞이면 파일 전체가 등록되지 않아요. 목록에서 검색해 겹치는 줄을 찾아요.', do: { show: ['xl'] }, cam: { el: 'xl', pad: 40 }, hl: ['xl_dup'] },
      { screen: 'pc', t: '양식 값을 확인하고 다시 올려요', d: '겹치는 줄을 빼요. ZONE · AISLE · BAY · LEVEL · POSITION은 모두 필수이고, SLOT TYPE · LOCATION TYPE은 양식 1행의 코드로 적어요. 2행은 제목이라 지우지 마세요.', do: { show: ['xl'] }, cam: { el: 'xl', pad: 40 }, hl: ['xl'] },
    ],
  });
})();
