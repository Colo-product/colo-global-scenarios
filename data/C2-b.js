/* C2-b Sync가 실패할 때 — stg 확인 12/01(Sync failed 문구 · 실패 사유 「상품정보가 없습니다.」) */
(function () {
  const T = ['Dashboard', 'Integration Items'];
  SCN({
    screens: { a: { type: 'pc', nav: 'Integration', tabs: T, title: 'Product Sync Status', body: [{ type: 'split',
      side: [{ type: 'cards', items: [{ label: 'All', value: '4', tone: 'on' }, { label: 'Sync Completed', value: '3', tone: 'ok' }, { label: 'Sync Waiting', value: '0' }, { id: 'cf', label: 'Sync Failed', value: '1', tone: 'err' }] }],
      main: [{ type: 'table', cols: [{ h: 'MAPPED ITEM', w: '140px' }, { h: 'SKU', w: '120px' }, { h: 'PRODUCT NAME' }, { h: 'SYNC STATUS', w: '100px' }, { h: 'FAILURE REASON', w: '160px' }, { h: 'MANAGE', w: '110px' }],
        rows: [{ id: 'r1', cells: [H.badge('', 'Unmapped'), H.bar(60), 'Gift Card', H.pill('err', 'Fail'), { id: 'r1f', html: H.red('상품정보가 없습니다.') }, { id: 'man', html: H.icons(['✎', { s: '⛓', dis: true }, { id: 'sync', s: '↻' }]) }] }] }] }] } },
    steps: [
      { screen: 'a', t: '이 시나리오: Sync가 실패할 때', d: 'Sync Failed 카드에 건수가 있으면 그 행의 FAILURE REASON부터 봐요.', hl: ['cf', 'r1f'] },
      { screen: 'a', t: '실패 사유를 확인해요', d: '「상품정보가 없습니다.」는 연결할 CGS 상품이 없다는 뜻이에요. 기프트카드처럼 실물이 아닌 상품도 이렇게 보여요. Change mapping으로 맞는 상품에 연결해요.', hl: ['r1f'] },
      { screen: 'a', t: 'Sync를 다시 눌렀는데 안 될 때', d: 'MANAGE의 Sync를 눌렀는데 「Sync failed. 조건에 해당하는 활성 쇼핑몰 채널이 없습니다.」가 뜨면 그 화주의 쇼핑몰 연동이 꺼져 있는 거예요. Integration Shops에서 연동 상태를 확인해요.', cur: 'sync', click: true, alert: { tone: 'err', title: 'Error!', text: 'Sync failed. 조건에 해당하는 활성 쇼핑몰 채널이 없습니다.' } },
    ],
  });
})();
