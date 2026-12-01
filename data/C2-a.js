/* C2-a 연결 풀기 → 다시 연결 — stg 확인 12/01(SKU-jisutest0009 Release → Change mapping 복구) */
(function () {
  const T = ['Dashboard', 'Integration Items'];
  const scr = (st) => ({ type: 'pc', nav: 'Integration', tabs: T, title: 'Product Sync Status', body: [{ type: 'split',
    side: [{ type: 'cards', id: 'cards', items: [{ label: 'All', value: '4', tone: 'on' }, { label: 'Sync Completed', value: st === 'r' ? '2' : '3', tone: 'ok' }, { id: 'cw', label: 'Sync Waiting', value: st === 'r' ? '1' : '0' }, { label: 'Sync Failed', value: '1', tone: 'err' }] }],
    main: [{ type: 'table', id: 'tbl', cols: [{ h: 'MAPPED ITEM', w: '160px' }, { h: 'SHOP TYPE', w: '100px' }, { h: 'SKU', w: '150px' }, { h: 'PRODUCT NAME' }, { h: 'SYNC STATUS', w: '110px' }, { h: 'MANAGE', w: '110px' }],
      rows: [{ id: 'r1', cells: [{ id: 'r1a', html: st === 'r' ? H.badge('', 'Unmapped') : H.two(H.badge('ok', 'Normal'), 'TEE-BLK-M') }, 'Shopify', 'TEE-BLK-M', 'Basic Tee Black M', { id: 'r1s', html: st === 'r' ? H.pill('', 'Wait') : H.pill('ok', 'Complete') }, { id: 'man', html: H.icons([{ id: 'pen', s: '✎' }, { id: 'rel', s: '⛓', dis: st === 'r' }, '↻']) }] }] }] }],
    modals: [{ id: 'rm', title: 'Release mapping', w: 520, y: 160, blocks: [{ type: 'note', text: '연결을 풀면 다음 수집 때 SKU 기준으로 다시 연결돼요.' }], footer: [{ label: 'Cancel' }, { id: 'rm_ok', label: 'Release', kind: 'p' }] }] });
  SCN({
    screens: { a: scr('n'), b: scr('r') },
    steps: [
      { screen: 'a', t: '이 시나리오: 연결 풀기 → 다시 연결하기', d: '쇼핑몰 상품과 CGS 상품의 연결을 잠시 풀었다가 다시 잇는 방법이에요. Integration > Integration Items에서 해요.', hl: ['r1'] },
      { screen: 'a', t: 'MANAGE > Release mapping', d: '행의 MANAGE에서 Release mapping을 누르고 창에서 확인해요.', do: { show: ['rm'] }, cam: { el: 'rm', pad: 80 }, hl: ['rm'], cur: 'rm_ok', click: true },
      { screen: 'b', t: 'Unmapped · Wait로 바뀌어요', d: 'SUCCESS가 뜨고 MAPPED ITEM이 Unmapped, SYNC STATUS가 Wait이 돼요. Sync Waiting이 1 늘고 Release 아이콘은 꺼져요.', hl: ['r1a', 'r1s', 'cw'], alert: { tone: 'ok', title: 'Success!', text: 'SUCCESS' } },
      { screen: 'b', t: '다시 잇기: Change mapping', d: 'MANAGE의 Change mapping에서 연결할 CGS 상품을 고르고 사유를 골라 Change를 누르면 Normal · Complete로 돌아와요(「연동 상품 연결 바로잡기」와 같은 순서).', hl: ['man'], cur: 'pen', click: true },
    ],
  });
})();
