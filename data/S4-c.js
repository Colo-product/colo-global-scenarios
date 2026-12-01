/* S4-c 선불송장 올리기 — 버튼 · 안내 · 창 항목 stg 확인 12/01(저장 안 함). 크기 · 포장 단계 제한은 가이드 6.5 기준 */
(function () {
  const L = LIB.seller;
  const m = { id: 'pp', title: 'Prepaid Label', w: 720, y: 40, blocks: [
    { type: 'lab', text: 'Self Invoice File Upload' },
    { type: 'drop', id: 'pp_file', text: 'Prepaid Label * — Put the file here', sub: 'png · pdf' },
    { type: 'lab', text: 'Self Invoice Info' },
    { type: 'form', id: 'pp_ship', cols: 3, fields: [{ id: 'pp_car', label: 'Carrier Type', req: true, ph: 'Select' }, { label: 'Carrier Shipping Option', ph: '' }, { id: 'pp_trk', label: 'Tracking No.', req: true, ph: '' }] },
    { type: 'form', id: 'pp_pkg', cols: 3, fields: [{ id: 'pp_mat', label: 'Packing Material', ph: 'Select Packing Material' }, { id: 'pp_size', label: 'Size', ph: '_ X _ X _' }, { id: 'pp_wt', label: 'Weight(oz)', ph: 'oz' }] }],
    footer: [{ id: 'pp_save', label: 'SAVE', kind: 'p' }] };
  SCN({
    screens: { list: L.outList({ modals: [m] }) },
    steps: [
      { screen: 'list', t: '이 시나리오: 선불송장 올리기', d: '화주가 직접 발행한 송장 파일로 보내고 싶을 때 써요. 센터는 포장할 때 올린 송장을 출력해 붙여요. 메뉴는 Outbound > Shipment Order예요.', hl: ['ol_tb_addprepaidlabel'] },
      { screen: 'list', t: '주문을 1건만 체크해요', d: '선불송장은 주문 1건씩 등록해요. 아무것도 안 고르거나 여러 건을 고르고 누르면 「Please select only one forwarding order to register your own invoice information.」가 떠요.', do: { html: { ol_c1: H.chk(true) } }, hl: ['ol_r1'], cur: 'ol_c1', click: true },
      { screen: 'list', t: 'ADD PREPAID LABEL을 눌러요', d: '포장이 시작되기 전(Order Received · Picking) 주문에만 올릴 수 있어요.', hl: ['ol_tb_addprepaidlabel'], cur: 'ol_tb_addprepaidlabel', click: true },
      { screen: 'list', t: '송장 파일과 정보를 넣고 SAVE', d: 'Prepaid Label에 송장 파일(png · pdf)을 올리고 Carrier Type(배송사)과 Tracking No.(송장번호)를 넣어요. Packing Material을 고르면 크기가 채워져요. 무게를 넣고 SAVE를 눌러요.', do: { show: ['pp'], html: { pp_file: 'label_1Z999.pdf' }, set: { pp_car: 'UPS', pp_trk: '1Z999AA10123456784', pp_mat: 'Box S', pp_size: '10 X 8 X 4', pp_wt: '12' } }, cam: { el: 'pp', pad: 20 }, hl: ['pp_file', 'pp_ship', 'pp_pkg'], cur: 'pp_save', click: true },
    ],
  });
})();
