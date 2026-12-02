/* C1-c 화주 옵션 · 배송 프로필 — 화주 옵션은 stg 확인 12/01(가이드 2.7), 배송 프로필은 가이드 2.6 기준 */
(function () {
  const L = LIB.center, K = L.K;
  const op = { id: 'op', title: 'Seller Option Details', w: 760, y: 30, blocks: [
    { type: 'lab', text: 'Outbound' },
    { type: 'form', id: 'op_out', cols: 2, fields: [{ label: 'Invoice Type', value: 'DDU' }, { label: 'Order Collection', value: 'PAID DATE' }, { label: 'Order Type - Shipstaion', value: 'NONE' }, { id: 'op_cc', label: 'Carrier Connections', value: 'Use all carriers' }] },
    { type: 'html', id: 'op_car', html: '<div style="font-size:12px;color:var(--grey)">ERUN · EasyPost · Direct × DHL · FedEx · UPS · USPS</div>' },
    { type: 'lab', text: 'Inventory · Return' },
    { type: 'form', cols: 2, fields: [{ label: 'Property Control Type', value: 'NO' }, { label: 'Permission', value: 'NONE' }] }], footer: [{ id: 'op_ok', label: 'SAVE', kind: 'p' }] };
  const pf = { id: 'pf', title: 'Create New Shipping', w: 520, y: 160, blocks: [{ type: 'form', cols: 1, fields: [{ id: 'pf_c', label: 'Shipping Carriers', req: true, ph: 'Carrier' }, { id: 'pf_s', label: 'Shipping Service', req: true, ph: 'Service' }] }], footer: [{ id: 'pf_ok', label: 'SAVE', kind: 'p' }] };
  SCN({
    screens: {
      m: L.list({ nav: 'Admin', tab: 'Access Control', side: ['Giving Permission(Privilege)', 'Meta Information Control'], sideOn: 1, title: 'Meta Information Control', filters: [{ label: 'Client Name', value: K.CL }], cols: [{ h: 'Seller Name' }, { h: '', w: '90px' }], rows: [{ id: 'm1', cells: [K.CL, { id: 'm1_d', html: 'DETAIL' }] }], modals: [op] }),
      s: L.list({ nav: 'Admin', tab: 'Shipping Management', title: 'Shipping Profile', filters: [{ label: 'Client', value: K.CL }, { label: 'Shipping Carriers' }, { label: 'Shipping Service' }], cols: [{ h: 'NO', w: '50px' }, { h: 'Client' }, { h: 'Profile Name' }, { h: 'Profile Description' }, { h: 'Signature Option' }], rows: [{ id: 's1', cells: ['1', K.CL, 'Demo Standard', 'Standard parcel', 'NONE'] }], extra: [{ type: 'buttons', align: 'left', items: [{ id: 's_add', label: '+ ADD PROFILE' }, { id: 's_det', label: '+ ADD DETAIL SHIPPING', kind: 'p' }] }, { type: 'table', cols: [{ h: 'No.', w: '50px' }, { h: 'Shipping Carrier' }, { h: 'shipping Service' }], rows: [{ id: 's1_c', cells: ['1', '-', '-'] }] }], modals: [pf] }),
    },
    steps: [
      { screen: 'm', t: '이 시나리오: 화주 옵션 · 배송 프로필 정하기', d: '화주마다 다르게 쓰는 출고 · 재고 · 반품 옵션과 쓸 택배사를 정해요. 화주 옵션은 Admin > Access Control > Meta Information Control이에요.', hl: ['side_1'] },
      { screen: 'm', t: '화주 행의 DETAIL', d: 'Client Name으로 좁히고 DETAIL을 누르면 Seller Option Details 창이 열려요.', hl: ['m1'], cur: 'm1_d', click: true },
      { screen: 'm', t: '옵션을 고르고 SAVE', d: 'Invoice Type · Order Collection · ShipStation 주문 유형 · Carrier Connections(Use all carriers / Custom) · Property Control Type · 반품 Permission을 골라요. SAVE 없이 닫으면 저장되지 않아요.', do: { show: ['op'] }, cam: { el: 'op', pad: 20 }, hl: ['op_out'] },
      { screen: 'm', t: '택배사를 골라 쓰려면 Custom', d: 'Custom을 고르면 센터에 연결된 택배사만 체크할 수 있어요. Use all carriers면 택배사 칸이 흐리게 보여요.', do: { show: ['op'], set: { op_cc: 'Custom' }, html: { op_car: '<div style="font-size:12px">☑ ERUN DHL · ☑ ERUN UPS</div>' } }, cam: { el: 'op', pad: 20 }, hl: ['op_cc_f', 'op_car'], cur: 'op_ok', click: true },
      { screen: 's', t: '배송 프로필: Shipping Profile', d: 'Admin > Shipping Management에서 화주를 고르고 + ADD PROFILE을 눌러요. Create New Profile 창에서 Profile Name · Signature Option을 넣어 프로필을 만들어요.', hl: ['s_add', 's1'] },
      { screen: 's', t: '택배사 · 서비스를 붙여요', d: '프로필 행을 고르고 + ADD DETAIL SHIPPING을 눌러요. Create New Shipping 창에서 Shipping Carriers와 Shipping Service를 골라 SAVE를 눌러요. 한 프로필에 여러 개를 붙일 수 있어요. 계약된 택배사만 나와요.', do: { show: ['pf'], set: { pf_c: 'UPS', pf_s: 'UPS Ground' } }, cam: { el: 'pf', pad: 60 }, hl: ['pf'], cur: 'pf_ok', click: true },
    ],
  });
})();
