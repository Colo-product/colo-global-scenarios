/* C2 연동 상품 연결 바로잡기 — stg 확인 12/01 (Integration Items · Change Mapped Item) */
SCN({
  screens: {
    pc: {
      type: 'pc', nav: 'Integration', tabs: ['Dashboard', 'Integration Items'],
      title: 'Product Sync Status', sub: 'Check the sync status between products collected from sales channels and CGS products.',
      body: [{ type: 'split',
        side: [{ type: 'cards', items: [{ label: 'All', value: '4', tone: 'on' }, { label: 'Sync Completed', value: '3', tone: 'ok' }, { label: 'Sync Waiting', value: '0' }, { label: 'Sync Failed', value: '1', tone: 'err' }] }],
        main: [
          { type: 'filters', items: [{ label: 'Client' }, { label: 'Shop Type' }, { label: 'Mapping Status' }, { label: 'Search', value: 'Mapped Item' }], button: { label: 'Search' } },
          { type: 'table', id: 'tbl', cols: [{ h: 'MAPPED ITEM', w: '160px' }, { h: 'SHOP TYPE', w: '100px' }, { h: 'SKU', w: '150px' }, { h: 'PRODUCT NAME' }, { h: 'SYNC STATUS', w: '110px' }, { h: 'FAILURE REASON', w: '130px' }, { h: 'MANAGE', w: '110px' }],
            rows: [
              { id: 'r1', cells: [{ id: 'r1a', html: H.two(H.badge('ok', 'Normal'), 'TEE-BLK-M') }, 'Shopify', { id: 'r1sku', html: 'TEE-BLK-M2' }, 'Basic Tee Black M', H.pill('ok', 'Complete'), '-', { id: 'man1', html: H.icons([{ id: 'pen1', s: '✎' }, '⛓', '↻']) }] },
              { cells: [H.two(H.badge('ok', 'Normal'), 'TEE-WHT-L'), 'Shopify', 'TEE-WHT-L', 'Basic Tee White L', H.pill('ok', 'Complete'), '-', H.icons(['✎', '⛓', '↻'])] },
              { cells: [H.two(H.badge('ok', 'Normal'), 'CAP-NVY'), 'Shopify', 'CAP-NVY', 'Logo Cap Navy', H.pill('ok', 'Complete'), '-', H.icons(['✎', '⛓', '↻'])] },
              { cells: [H.badge('', 'Unmapped'), 'Shopify', H.bar(60), 'Gift Card', H.pill('err', 'Fail'), H.red('상품정보가 없습니다.'), H.icons(['✎', { s: '⛓', dis: true }, '↻'])] },
            ] },
        ] }],
      modals: [{ id: 'mChg', title: 'Change Mapped Item', w: 600, y: 70, blocks: [
        { type: 'lab', text: 'Current Sync Status' },
        { type: 'kv', items: [['Mapped Item', 'TEE-BLK-M'], ['Shop Type', 'Shopify'], ['SKU', 'TEE-BLK-M2'], ['Sync Status', 'Complete']] },
        { type: 'lab', text: 'Select item to change to' },
        { type: 'group', id: 'mSearch', blocks: [
          { type: 'search', id: 'mS', sel: 'SKU' },
          { type: 'list', items: [{ k: 'TEE-BLK-M', v: 'Basic Tee Black M', s: 'Stock 120 · Currently mapped' }, { id: 'liPick', k: 'TEE-BLK-M2', v: 'Basic Tee Black M (new)', s: 'Stock 40' }, { k: 'TEE-BLK-L', v: 'Basic Tee Black L', s: 'Stock 75' }] }] },
        { type: 'lab', text: 'Pre-check' },
        { type: 'warn', id: 'mPre', title: 'The target item has 40 in stock', text: 'Stock and history from the previous mapped item will not be carried over' },
        { type: 'lab', text: 'After Change' },
        { type: 'kv', id: 'mAfter', hi: true, items: [['Mapped Item', 'TEE-BLK-M2'], ['Shop Type', 'Shopify'], ['SKU', 'TEE-BLK-M2'], ['Sync Status', 'Complete']] },
        { type: 'lab', text: 'Change Reason' },
        { type: 'select', id: 'mReason', ph: 'Select a reason' },
      ], footer: [{ label: 'Cancel' }, { id: 'mChange', label: 'Change', kind: 'off' }] }],
    },
  },
  steps: [
    { t: '이 시나리오: 연동 상품 연결 바로잡기', d: '쇼핑몰 상품이 엉뚱한 CGS 상품에 연결돼 있을 때 올바른 상품으로 다시 연결하는 방법이에요. Integration > Integration Items에서 해요.', hl: ['nav_Integration'], cur: 'nav_Integration', click: true },
    { t: 'SKU가 다르면 연결을 새로 해야 해요', d: 'SKU는 쇼핑몰 쪽 SKU, MAPPED ITEM은 지금 연결된 CGS SKU예요. 두 값이 다르면 잘못 연결된 거라 연결을 바꿔야 해요.', hl: ['r1a', 'r1sku'], cur: 'r1sku' },
    { t: 'Change mapping을 눌러 바꾸기 창을 열어요', d: '바꿀 행의 MANAGE에서 Change mapping을 누르면 Change Mapped Item 창이 열려요.', hl: ['man1'], cur: 'pen1', click: true },
    { t: '연결할 CGS 상품을 골라요', d: '쇼핑몰 SKU와 같은 CGS 상품을 SKU로 검색해서 골라요.', do: { show: ['mChg'], sel: ['liPick'], set: { mS_in: 'TEE-BLK' } }, cam: { el: 'mChg', fit: 'width', align: 'top', pad: 20 }, hl: ['mSearch'], cur: 'liPick', click: true },
    { t: 'Pre-check를 확인해요', d: '고른 상품의 재고가 보여요. 이전에 연결된 상품의 재고 · 이력은 새 상품으로 넘어오지 않아요.', cam: { el: 'mChg', fit: 'width', align: 'bottom', pad: 20 }, hl: ['mPre'], cur: 'mPre' },
    { t: '사유를 고르고 Change를 눌러요', d: 'Change Reason에서 바꾸는 이유를 고르면 Change 버튼이 켜져요.', do: { set: { mReason: 'Correcting a wrong mapping' }, cls: { mChange: 'btn p' } }, cam: { el: 'mChg', fit: 'width', align: 'bottom', pad: 20 }, hl: ['mReason', 'mChange'], cur: 'mChange', click: true },
    { t: '두 SKU가 같아졌는지 확인해요', d: 'SUCCESS가 뜨고 MAPPED ITEM이 쇼핑몰 SKU와 같아지면 끝이에요.', do: { hide: ['mChg'], html: { r1a: H.two(H.badge('ok', 'Normal'), 'TEE-BLK-M2') } }, alert: { tone: 'ok', title: 'Success!', text: 'SUCCESS' }, hl: ['r1a', 'r1sku'] },
  ],
});
