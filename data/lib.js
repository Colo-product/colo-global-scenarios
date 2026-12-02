/* 시나리오 공용 화면 조각. 여러 시나리오가 같은 화면을 쓰면 여기서 한 번만 정의해요.
   화면 이름 · 버튼 · 컬럼은 stg 확인값(프로젝트 문서 「CGS가이드-시나리오-stg확인-입고-1201」). 상품 · 번호는 예시 값. */
window.LIB = (function () {
  const RO = 'INB202612010001', SKU = 'TEE-BLK-M', NAME = 'Basic Tee Black M', CLIENT = 'Demo Seller';
  const I = {
    RO, SKU, NAME, CLIENT,
    // ---------- PC: 입고 목록(Receipt Order) ----------
    roList: (status, extra) => ({
      type: 'pc', nav: 'Inbound', tabs: ['Dashboard', 'Receipt Order'], side: ['Receipt Order', 'Return Inquiry'],
      body: [
        { type: 'tbar', id: 'ro_tb', tabs: ['INBOUND INQUIRY', 'INBOUND TMP MOVING'], counts: [['Complete', status.done ? 1 : 0], ['Incomplete', status.done ? 0 : 1, !status.done]] },
        { type: 'filters', items: [{ label: 'Inbound Requested Date', value: '2026-12-01 - 2026-12-01' }, { label: 'Client Name' }, { label: 'Status', value: '7 Status' }, { label: 'Receiving Type' }], button: { label: 'SEARCH' } },
        { type: 'table', id: 'ro_tbl', cols: [{ h: 'Application No.', w: '110px' }, { h: 'RO No.', w: '150px' }, { h: 'Status', w: '170px' }, { h: 'Client Name' }, { h: 'Inbound Plan Date', w: '120px' }, { h: 'Receiving Round', w: '110px' }, { h: 'Requested Qty', w: '100px' }, { h: 'Actual Received Qty', w: '120px' }, { h: 'QTY Difference', w: '100px' }],
          rows: [{ id: 'ro_r1', cells: ['5001', { id: 'ro_no', html: RO }, { id: 'ro_st', html: `<span class="status ${status.tone}">${status.text}</span>` }, CLIENT, '2026-12-01', { id: 'ro_round', html: String(status.round || 0) }, '5', { id: 'ro_act', html: String(status.act || 0) }, { id: 'ro_diff', html: status.diff || '-5' }] }] },
      ],
      pops: [{ id: 'ro_act_pop', x: 1070, y: 150, items: [{ label: 'Inbound Create' }, { label: 'Many Inbound Create(Excel)' }, { label: 'RO Work Modify' }] }],
      modals: extra && extra.modals,
    }),
    // ---------- 태블릿 ----------
    tHome: () => ({ type: 'tablet', title: 'colo', body: [{ type: 'tilebig', id: 't_tiles', items: [{ id: 't_pick', label: 'PICKING' }, { id: 't_inv', label: 'INVENTORY' }, { id: 't_out', label: 'OUTBOUND' }, { id: 't_rr', label: 'RECEIVING / RETURN' }] }] }),
    tRR: () => ({ type: 'tablet', title: 'RECEIVING / RETURN', body: [{ type: 'menubtns', items: [{ id: 'm_rs', label: 'Receive Shipment' }, { id: 'm_stow', label: 'Stow' }, { id: 'm_cs', label: 'Inbound CS - Restock / Dispose' }, { id: 'm_ret', label: 'Return Processing' }] }] }),
    tRecvScan: () => ({ type: 'tablet', title: 'Receive Shipment', body: [{ type: 'dtitle', text: 'Scan Ro Code' }, { type: 'scan', id: 'rs_scan', ph: 'Scan Your Code' }, { type: 'info', text: 'INPUT OR SCAN EXAMPLE · INBxxxxx' }] }),
    tRecvInfo: () => ({ type: 'tablet', title: 'Receive Shipment', body: [
      { type: 'infos', rows: [['CLIENT NAME', CLIENT], ['RO NO.', RO]] },
      { type: 'lab', text: 'RECEIVE TYPE' },
      { type: 'choices', id: 'ri_types', items: [{ id: 'ri_box', label: 'Box' }, { label: 'Pallet' }, { label: 'Container(20ft)' }, { label: 'Container(40ft)' }, { label: 'Container(40ft HC)' }, { label: 'Container(45ft)' }] },
      { type: 'lab', text: 'RECEIVE UNIT QTY' },
      { type: 'scan', id: 'ri_qty', ph: 'Qty' },
      { type: 'big', id: 'ri_next', label: 'NEXT' }] }),
    tRecvZone: () => ({ type: 'tablet', title: 'Receive Shipment', body: [{ type: 'dtitle', text: 'Scan Receive Zone QR Code' }, { type: 'scan', id: 'rz_scan', ph: 'Please Scan Your Code' }, { type: 'tablerow', items: [['RO NO.', RO], ['BASE QTY', '1']] }, { type: 'infos', rows: [['CLIENT NAME', CLIENT], ['RECEIVE TYPE', 'Box']] }] }),
    tStow: () => ({ type: 'tablet', title: 'Stow', body: [{ type: 'dtitle', text: 'Scan Stow Label QRcode' }, { type: 'scan', id: 'st_scan', ph: 'Scan Your Code' },
      { type: 'list', id: 'st_list', radio: false, items: [{ id: 'st_row', k: 'TMP-10001', v: RO, s: SKU + ' · 5(EA)' }] }],
      modals: [{ id: 'st_m', title: 'TMP-10001', y: 150, blocks: [{ type: 'infos', rows: [['Item', NAME], ['Received quantity', '5(EA)']] }, { type: 'lab', text: 'Stowing Uom Type' }, { type: 'select', id: 'st_uom', ph: 'Select UOM Type' }, { type: 'lab', text: 'Remaining Quantity' }, { type: 'select', id: 'st_q', ph: 'Qty' }], footer: [{ label: 'CANCEL' }, { id: 'st_ok', label: 'CONFIRM', kind: 'p' }] }] }),
    tStowLoc: () => ({ type: 'tablet', title: 'Stow', body: [{ type: 'dtitle', id: 'sl_t', text: 'Scan Location QR Code', sub: 'First Stow' }, { type: 'scan', id: 'sl_scan', ph: 'Scan Your Code' },
      { type: 'infos', rows: [['Customer', CLIENT], ['SKU', SKU], ['UOM Type', 'EA'], ['Remain Qty', '5']] },
      { type: 'choices', items: [{ id: 'sl_pick', label: 'RECOMMENDATION PICK LOCATION' }, { id: 'sl_strg', label: 'RECOMMENDATION STORAGE LOCATION' }] },
      { type: 'list', id: 'sl_list', radio: false, items: [{ id: 'sl_row', k: 'A010101', v: 'PICK', s: 'stock Qty 0' }] }],
      modals: [{ id: 'sl_m', title: 'A010101', y: 200, blocks: [{ type: 'infos', rows: [['Stowing Location', 'A010101'], ['Remain Qty', '5(EA)']] }, { type: 'select', id: 'sl_q', ph: 'EA' }], footer: [{ label: 'CANCEL' }, { id: 'sl_ok', label: 'CONFIRM', kind: 'p' }] }] }),
    // ---------- PC 작업 공정(검수) ----------
    pStart: () => ({ type: 'process', panel: { title: 'Scan Start', desc: 'Scan the Barcode of the Inbound Order Attached on the Item.', rows: [['CURRENT STEP', 'INBOUND SCAN']], cs: false, timer: '00:00:00' },
      body: [{ type: 'illus', text: 'RO ▥' }, { type: 'scanbar', id: 'ps_scan', ph: 'RO NUMBER SCAN (INBXXXX)' }] }),
    pInsp: (row) => ({ type: 'process', panel: { title: 'Product Inspection', desc: 'Scan the barcode of the product to be inspected', rows: [['RO NO.', RO], ['TOTAL SKUS', '1']], timer: '00:00:03' },
      body: [{ type: 'grow', blocks: [{ type: 'table', id: 'pi_tbl', cols: [{ h: 'SKU', w: '140px' }, { h: 'CS TYPE', w: '90px' }, { h: 'Lot', w: '60px' }, { h: 'Expiry Date', w: '90px' }, { h: 'SCHEDULED', w: '90px' }, { h: 'CS QTY', w: '80px' }, { h: 'NORMAL RECEIPT', w: '120px' }, { h: 'DIFF', w: '70px' }, { h: 'CANCEL' }],
        rows: [{ id: 'pi_r', cells: [SKU, { id: 'pi_cs', html: H.badge('', (row && row.cs) || 'OK') }, '✕', '✕', '5', { id: 'pi_csq', html: (row && row.csq) || '0' }, { id: 'pi_nr', html: (row && row.nr) || '0' }, { id: 'pi_diff', html: H.red((row && row.diff) || '+5') }, { id: 'pi_x', html: (row && row.stow) ? H.badge('ok', 'STOW') : '✕' }] }] }] },
        { type: 'scanbar', id: 'pi_scan', ph: 'SKU', add: 'ADD UNPLANNED ITEM' }] }),
    pQty: (o) => ({ type: 'process', panel: { title: 'Product Inspection', rows: [['RO NO.', RO], ['SKU', SKU], ['SCHEDULED RECEIVING QTY', '5'], ['CS QTY', (o && o.csq) || '0'], ['CONFIRMED QTY', (o && o.conf) || '0'], ['REMAINING QTY', (o && o.rem) || '0']], warn: o && o.warn ? 'The scheduled quantity and inspected quantity do not match. Please proceed with CS creation.' : null, timer: '00:00:40' },
      body: [{ type: 'skuhead', sku: SKU, name: NAME }, { type: 'illus', text: 'NO IMAGE AVAILABLE' },
        ...(o && o.seg ? [{ type: 'seg', id: 'pq_seg', items: [{ id: 'pq_ex', label: 'Existing Qty', sel: true }, { id: 'pq_add', label: 'Add Qty' }, { id: 'pq_cor', label: 'Correct Qty' }] }] : []),
        { type: 'hint', id: 'pq_hint', text: (o && o.hint) || 'Enter the additional quantity. It will be added to the confirmed quantity.' },
        { type: 'qtyrow', id: 'pq', after: (o && o.after) || '0' }],
      modals: o && o.modals }),
    pWork: () => ({ type: 'process', panel: { title: 'SKU Work Information', desc: 'Work Information', rows: [['RO NO.', RO], ['SKU', SKU]], cs: false, timer: '00:00:48' },
      body: [{ type: 'illus', text: 'Enter Work Information' }, { type: 'wide', id: 'pw_new', label: 'CREATE A NEW RO WORK' }, { type: 'wide', id: 'pw_done', label: 'RO WORK INFORMATION COMPLETE', kind: 'p' }],
      modals: [{ id: 'pw_m', title: 'ADDITIONAL WORK', w: 420, y: 200, blocks: [{ type: 'form', cols: 1, fields: [{ id: 'pw_type', label: 'TASK TYPE', ph: 'Palletizing · Quality Inspect · Labeling · Measurement …' }, { label: 'NUMBER OF TASKS', ph: 'NUMBER OF TASKS' }, { label: 'REMARK', ph: 'REMARK' }] }], footer: [{ label: 'ADDITIONAL WORK', kind: 'p' }] }] }),
    pLabel: (o) => ({ type: 'process', panel: { title: 'Scan Temporary Blank Label Barcode', desc: 'Scan the Printed Temporary Label Barcode.', rows: [['RO NO.', RO], ['SKU', SKU], ['SCHEDULED RECEIVED QTY', '5'], ['CS QTY', (o && o.csq) || '0'], ['REMAINING QTY', (o && o.rem) || '5'], ['TOTAL TEMP BIN LABEL COUNT', (o && o.cnt) || '0 / 5']], cs: false, timer: '00:01:05' },
      body: [{ type: 'skuhead', sku: SKU, name: NAME, btns: [{ id: 'pl_back', label: '↶ BACK TO QTY' }, { label: '⎙ TOTAL PRINT' }] }, { type: 'grow', id: 'pl_list', blocks: (o && o.labels || []).map((l, n) => ({ type: 'lblrow', id: 'pl_l' + n, code: l[0], qty: l[1] })) },
        { type: 'wide', id: 'pl_create', label: '+ TEMPORARY BIN LABEL CREATE' }, { type: 'scanbar', id: 'pl_scan', ph: 'TMP SCAN' }],
      modals: [{ id: 'pl_m', title: 'TEMPORARY BIN LABEL CREATE', w: 420, y: 220, blocks: [{ type: 'infos', rows: [['PRODUCT DESCRIPTION', NAME], ['REMAINING QTY', (o && o.rem) || '5']] }, { type: 'lab', text: 'PUTAWAY QTY' }, { type: 'select', id: 'pl_q', ph: 'QTY' }], footer: [{ id: 'pl_ok', label: 'COMPLETE', kind: 'p' }] }] }),
    pZone: () => ({ type: 'process', panel: { title: 'Scan the Moving Zone', desc: 'Scan the Location Barcode of the Area you Finally Moved.', rows: [['RO NO.', RO], ['SKU', SKU]], cs: false, timer: '00:02:14' },
      body: [{ type: 'illus', text: 'STOW ▦' }, { type: 'note', text: 'MASTER LOCATION · Current Temp Bin Label TMP-10001' }, { type: 'scanbar', id: 'pz_scan', ph: 'MASTER LOCATION BARCODE' }] }),
    // ---------- 입고 CS 창(검수 화면) ----------
    csModal: () => ({ id: 'cs_m', title: 'CREATE CS', w: 900, y: 70, blocks: [
      { type: 'info', text: 'The SKU LIST only shows SKUs with confirmed inspection quantity that have not been stowed yet and can be registered for CS.' },
      { type: 'form', id: 'cs_f', cols: 2, fields: [{ id: 'cs_sku', label: 'PRODUCT (SKU)', value: SKU, req: true, span: 2 }, { id: 'cs_type', label: 'CS TYPE', ph: 'Select...', req: true }, { id: 'cs_q', label: 'CS QTY', value: '1', req: true }, { label: 'PHOTO EVIDENCE', ph: 'ATTACH PHOTO EVIDENCE (MAX 5 PHOTOS)', span: 2 }, { label: 'REASON', ph: 'DESCRIBE THE ISSUE (OPTIONAL)', span: 2 }] },
      { type: 'buttons', align: 'left', items: [{ id: 'cs_add', label: '+ ADD', kind: 'p' }] },
      { type: 'lab', text: 'CS LIST · REGISTERED CS' },
      { type: 'list', id: 'cs_list', radio: false, items: [{ id: 'cs_row', k: '—', v: 'Select a SKU, enter the CS details, then press Add', s: '' }] }],
      footer: [{ id: 'cs_create', label: '✓ CREATE CS', kind: 'off' }] }),
  };

  // =================== 화주(셀러) 화면 — stg 확인 12/01(test_seller) ===================
  const P = { SKU: 'TEE-BLK-M', NAME: 'Basic Tee Black M', RO: 'INB202612010002', OTB: 'OTB2612010001', SO: 'SO-0001' };
  const TABS = ['Dashboard', 'CS Control', 'Product Registration', 'Receiving Order'];
  const pg = (nav, title, body, o) => Object.assign({ type: 'pc', nav, tabs: TABS, title, body }, o || {});
  const S = {
    P,
    // ---- 상품 ----
    reg: (o) => pg('Inventory', 'Product Registration', [
      { type: 'tbar', id: 'rg_tb', tabs: ['Individual Registration', 'Import by Excel'], items: [] },
      { type: 'lab', text: 'Enter Basic Info.' },
      { type: 'form', id: 'rg_basic', cols: 3, fields: [{ id: 'rg_desc', label: 'Product Description', req: true, ph: 'Product Description' }, { id: 'rg_sku', label: 'SKU', req: true, ph: 'SKU' }, { id: 'rg_code', label: 'Product Code ⊕', ph: 'Barcode (UPC …)' }] },
      { type: 'lab', text: 'Enter Additional Info.' },
      { type: 'form', id: 'rg_add', cols: 6, fields: [{ label: 'Product type', req: true, value: 'General' }, { label: 'Inventory Control Status', req: true, value: 'Controlling' }, { label: 'Barcode Scanning', req: true, value: 'Possibility' }, { label: 'Expiry Date Management', req: true, value: 'Unnecessary' }, { label: 'Lot Management', req: true, value: 'Unnecessary' }, { label: 'Handle With Care', value: 'Unnecessary' }] },
      { type: 'lab', text: 'Enter UOM Dimensions & Weights' },
      { type: 'table', id: 'rg_uom', cols: [{ h: 'UOM', w: '90px' }, { h: 'Qty (ea)', w: '90px' }, { h: 'Length' }, { h: 'Width' }, { h: 'Height' }, { h: 'Weights' }],
        rows: [{ id: 'rg_ea', cells: ['EA', '1', { id: 'rg_l', html: 'cm' }, { id: 'rg_w', html: 'cm' }, { id: 'rg_h', html: 'cm' }, { id: 'rg_g', html: 'g' }] }, { cells: ['PACK', '', 'cm', 'cm', 'cm', 'g'] }, { cells: ['CASE', '', 'cm', 'cm', 'cm', 'g'] }] },
      { type: 'lab', text: 'Enter Overseas Shipment Info.' },
      { type: 'cols', items: [{ plain: true, blocks: [{ type: 'form', id: 'rg_os', cols: 4, fields: [{ label: 'Harmonized Tariff Code', ph: 'HS Code' }, { label: 'Cost', ph: '0' }, { label: 'Country of Origin', ph: 'Country Code' }, { label: 'Item Ref1~5', ph: 'Item Ref' }] }] }, { w: '110px', plain: true, blocks: [{ type: 'buttons', items: [{ id: 'rg_save', label: 'SAVE', kind: 'p' }] }] }] },
    ], o),
    regExcel: (o) => pg('Inventory', 'Product Registration', [
      { type: 'tbar', id: 'rx_tb', on: 1, tabs: ['Individual Registration', 'Import by Excel'], items: [] },
      { type: 'lab', text: 'Import Excel Form' },
      { type: 'buttons', align: 'left', items: [{ id: 'rx_tpl', label: 'Download Excel Template' }] },
      { type: 'drop', id: 'rx_drop', text: 'Drag the file here', sub: 'Allowed Files: .xlsx, .csv' },
      { type: 'buttons', align: 'left', items: [{ id: 'rx_add', label: 'Add File' }] },
      { type: 'buttons', items: [{ id: 'rx_save', label: 'SAVE', kind: 'p' }] },
    ], { pops: [{ id: 'rx_pop', x: 240, y: 230, items: [{ id: 'rx_xlsx', label: '.xlsx' }, { id: 'rx_csv', label: '.csv' }] }], modals: o && o.modals }),
    excelSheet: () => ({ id: 'xs_m', title: 'Product Template (.xlsx)', w: 1100, y: 120, blocks: [
      { type: 'note', id: 'xs_note', text: '1~2행 안내 · 3~4행 제목 — 지우거나 바꾸지 마세요' },
      { type: 'table', id: 'xs_tbl', cols: [{ h: '', w: '40px' }, { h: 'B · SKU(*)' }, { h: 'C · DESCRIPTION(*)' }, { h: 'D · TYPE(*)', w: '100px' }, { h: 'G · INVENTORY CONTROL(*)', w: '170px' }, { h: 'I · SCANNABLE BARCODE?(*)', w: '180px' }, { h: 'N~Q · Size' }],
        rows: [{ id: 'xs_r5', cells: ['5', P.SKU, P.NAME, 'GEN', 'Y', 'Y', '30 · 25 · 3 · cm'] }, { id: 'xs_r6', cells: ['6', 'TEE-BLK-L', 'Basic Tee Black L', 'GEN', 'Y', 'Y', '32 · 27 · 3 · cm'] }, { id: 'xs_r7', cells: ['7', '', '', '', '', '', ''] }] },
      { type: 'info', id: 'xs_info', text: 'Y/N 칸은 대문자 Y 또는 N · SKU를 비우면 시스템이 자동으로 만들어요 · TYPE은 GEN(일반) 또는 SPL(부자재)' },
    ] }),
    prodList: (o) => pg('Inventory', 'Product List', [
      { type: 'tbar', id: 'pl_tb', tabs: ['General', 'Bundle', 'Supplies'], on: (o && o.tab) || 0, items: ['Bundle Product Create', 'Excel Download'] },
      { type: 'filters', items: [{ label: 'Availability', value: 'All' }, { label: 'Status', value: 'Active' }], button: { label: 'Search' } },
      { type: 'table', id: 'pl_tbl', cols: [{ h: 'Status', w: '90px' }, { h: 'SKU', w: '150px' }, { h: 'Product Description' }, { h: 'Product Code', w: '150px' }, { h: 'Inventory', w: '90px' }, { h: 'In Use Location Count', w: '150px' }, { h: 'EA', w: '50px' }],
        rows: (o && o.rows) || [{ id: 'pl_new', cells: [{ id: 'pl_st', html: H.badge('ok', 'Active') }, P.SKU, P.NAME, P.SKU, '0', '0', '1'] }, { cells: [H.badge('ok', 'Active'), 'TEE-WHT-M', 'Basic Tee White M', 'TEE-WHT-M', '24', '1', '1'] }, { cells: [H.badge('ok', 'Active'), 'SOCK-GRY', 'Ankle Socks Grey', 'SOCK-GRY', '40', '1', '1'] }] },
    ], { side: ['Product Inquiry', 'Inventory Inquiry', 'Inventory Receipts and Payments'], modals: o && o.modals }),
    // ---- 입고 ----
    inReq: (o) => pg('Inbound', 'Request Receiving', [
      { type: 'tbar', tabs: ['Individual Registration', 'Import by Excel'], items: [] },
      { type: 'lab', text: 'Enter Basic Info.' },
      { type: 'form', id: 'ir_basic', cols: 5, fields: [{ id: 'ir_date', label: 'Inbound Plan Date', req: true, ph: 'Inbound Plan Date' }, { id: 'ir_type', label: 'Receiving Type', req: true, ph: 'Box · Pallet · Container' }, { id: 'ir_load', label: 'Load Type', ph: 'Load Type' }, { id: 'ir_qty', label: 'Qty', req: true, ph: 'Receiving Unit Quantity' }, { id: 'ir_po', label: 'PO No.', ph: 'PO No.' }] },
      { type: 'lab', text: 'Select Inbound Product' },
      { type: 'toggle', id: 'ir_pd', label: 'Product Details', req: true },
      { type: 'cols', id: 'ir_cols', items: [
        { id: 'ir_left', title: 'Selected Component Product(s)', req: true, chips: ['SKU Qty : 0', 'Total Qty : 0'], blocks: [{ type: 'table', id: 'ir_sel', cols: [{ h: 'Product Type', w: '90px' }, { h: 'SKU' }, { h: 'Product Description' }, { h: 'Requested Qty', w: '100px' }, { h: 'Cancel', w: '56px' }], rows: [{ id: 'ir_selrow', cells: ['', { id: 'ir_s1', html: '' }, { id: 'ir_s2', html: 'No Selected Result' }, { id: 'ir_rq', html: '' }, ''] }] }] },
        { id: 'ir_right', title: 'Select Here', blocks: [{ type: 'search', id: 'ir_find', sel: 'Description, Barcode', ph: 'Description, Barcode' }, { type: 'table', id: 'ir_pick', cols: [{ h: 'Product Type', w: '90px' }, { h: 'SKU' }, { h: 'Product Description' }, { h: 'Lot Management', w: '110px' }, { h: 'Expiry Date Management', w: '150px' }], rows: [{ id: 'ir_p1', cells: ['General', P.SKU, P.NAME, '', ''] }, { cells: ['General', 'TEE-WHT-M', 'Basic Tee White M', '', ''] }, { cells: ['General', 'SOCK-GRY', 'Ankle Socks Grey', '', ''] }] }] }] },
      { type: 'buttons', items: [{ id: 'ir_save', label: 'SAVE', kind: 'p' }] },
    ], { modals: [{ id: 'ir_ok', title: 'Success', w: 440, y: 240, blocks: [{ type: 'note', text: '입고 신청이 등록됐어요.' }], footer: [{ label: 'Continue Inbound Application' }, { id: 'ir_go', label: 'Check Inbound Inquiry', kind: 'p' }] }] }),
    inList: (o) => pg('Inbound', 'INBOUND INQUIRY', [
      { type: 'tbar', id: 'il_tb', counts: [['Complete', (o && o.done) || 0], ['Incomplete', (o && o.open) != null ? o.open : 1, true]], items: ['Download'] },
      { type: 'filters', items: [{ label: 'Inbound Requested Date', value: '2026-12-01 - 2026-12-01' }, { label: 'Status', value: '7 Status' }, { label: 'Receiving Type' }], button: { label: 'SEARCH' } },
      { type: 'table', id: 'il_tbl', cols: [{ h: 'Application No.', w: '110px' }, { h: 'RO No.', w: '150px' }, { h: 'Status', w: '180px' }, { h: 'Inbound Plan Date', w: '120px' }, { h: 'SKU Qty', w: '70px' }, { h: 'Receiving Round', w: '120px' }, { h: 'Requested Qty', w: '100px' }, { h: 'Actual Received Qty', w: '130px' }, { h: 'QTY Difference' }],
        rows: [{ id: 'il_r1', cells: ['5002', P.RO, { id: 'il_st', html: `<span class="status ${(o && o.tone) || 'req'}">${(o && o.st) || 'REQUESTED/NOT ARRIVED'}</span>` }, '2026-12-03', '1', { id: 'il_round', html: String((o && o.round) || 0) }, '10', { id: 'il_act', html: String((o && o.act) || 0) }, { id: 'il_diff', html: (o && o.diff) || '-10' }] }] },
    ], { side: ['Receipt Order', 'Return Inquiry'], modals: o && o.modals }),
    // ---- CS ----
    csList: (o) => pg('Admin', 'Inbound Trouble Shooting List', [
      { type: 'tbar', items: ['EXCEL DOWNLOAD'] },
      { type: 'filters', id: 'cl_f', items: [{ label: 'Created Date', value: '2026-12-01 - 2026-12-01' }, { id: 'cl_status', label: 'Status', value: (o && o.filter) || 'All Status' }], button: { id: 'cl_go', label: 'Search' } },
      { type: 'table', id: 'cl_tbl', cols: [{ h: 'Inbound No.', w: '170px' }, { h: 'CS No.', w: '170px' }, { h: 'Type', w: '100px' }, { h: 'Created Date', w: '150px' }, { h: 'Completion date', w: '150px' }, { h: 'Status' }],
        rows: (o && o.rows) || [{ id: 'cl_r1', cells: [P.RO, { id: 'cl_no', html: 'ICS202612010001' }, H.pill('info', 'SHORT'), '2026-12-01', '-', { id: 'cl_st', html: H.badge('warn', 'PENDING SELLER APPROVAL') }] }, { id: 'cl_r2', cells: [P.RO, 'ICS202612010002', H.pill('err', 'DMG'), '2026-12-01', '-', H.badge('warn', 'PENDING SELLER APPROVAL')] }] },
    ], { modals: o && o.modals }),
    csDetail: (id, type, sched, conf, csq, dmg) => ({ id, title: 'CS Details', w: 760, y: 24, blocks: [
      { type: 'html', html: `<div style="display:flex;align-items:center;gap:10px"><b style="font-size:18px">${id === 'cd2' ? 'ICS202612010002' : 'ICS202612010001'}</b>${H.pill(dmg ? 'err' : 'info', type)}<span style="margin-left:auto">${H.badge('warn', 'PENDING SELLER APPROVAL')}</span></div>` },
      { type: 'cards', id: id + '_q', items: [{ label: 'Scheduled Receiving Qty', value: sched }, { label: 'Confirm Qty', value: conf }, { label: 'CS QTY', value: csq, tone: 'info' }] },
      { type: 'cols', items: [{ title: 'ESSENTIAL CS INFO', blocks: [{ type: 'infos', rows: [['RO No.', P.RO], ['SKU', P.SKU], ['UOM', '-']] }] }, { id: id + '_cm', title: 'SELLER COMMENT', blocks: [{ type: 'form', cols: 1, fields: [{ id: id + '_ct', label: '', ph: 'Enter a comment for this CS' }] }] }] },
      ...(dmg ? [{ type: 'cols', id: id + '_split', items: [{ title: 'RESTOCK QTY', blocks: [{ type: 'qty', id: id + '_rs', label: '', value: '0' }] }, { title: 'DISPOSAL QTY', blocks: [{ type: 'qty', id: id + '_ds', label: '', value: '0' }] }] }, { type: 'note', id: id + '_tot', text: 'Total 0 / CS ' + csq }] : []),
    ], footer: [{ id: id + '_rej', label: 'REJECT' }, { id: id + '_ok', label: 'CS APPROVE', kind: 'p' }] }),
    // ---- 출고 ----
    b2c: () => pg('Outbound', 'General Shipping(Direct Request)', [
      { type: 'tbar', tabs: ['INDIVIDUAL REGISTRATION', 'IMPORT BY EXCEL'], items: [] },
      { type: 'form', id: 'oc_basic', cols: 4, fields: [{ id: 'oc_day', label: 'Shipping Request Day', req: true, ph: 'Year-Month-Day' }, { label: 'SO No.', ph: 'SO No.' }, { label: 'PO No.', ph: 'PO No.' }, { id: 'oc_name', label: 'Recipient Name', req: true, ph: 'Recipient Name' }, { label: 'Sender Name', ph: 'Sender Name' }, { label: 'Company Name', ph: 'Company Name' }, { label: 'Email', ph: 'Email' }, { id: 'oc_tel', label: 'Phone No.', req: true, ph: 'Phone No.' }] },
      { type: 'form', id: 'oc_addr', cols: 6, fields: [{ id: 'oc_a1', label: 'Shipping Address', req: true, ph: 'Address01', span: 2 }, { label: '', ph: 'Address02' }, { id: 'oc_cc', label: 'Country Code', ph: 'Country Code' }, { id: 'oc_city', label: 'City', ph: 'City' }, { id: 'oc_st', label: 'state', ph: 'state' }, { id: 'oc_zip', label: 'Zip Code', ph: 'Zip Code' }] },
      { type: 'cols', items: [
        { id: 'oc_left', w: '1.15fr', title: 'Selected Data', chips: ['SKU Qty: 0', 'Total Qty: 0'], blocks: [{ type: 'table', id: 'oc_sel', cols: [{ h: 'SKU' }, { h: 'Available Quantity', w: '110px' }, { h: 'Shipment Qty', w: '90px' }, { h: 'Price', w: '70px' }], rows: [{ id: 'oc_srow', cells: [{ id: 'oc_s1', html: 'No Search Result' }, { id: 'oc_s2', html: '' }, { id: 'oc_q', html: '' }, { id: 'oc_p', html: '' }] }] }] },
        { id: 'oc_mid', w: '44px', plain: true, blocks: [{ type: 'buttons', items: [{ id: 'oc_mv', label: '←', kind: 'p' }] }] },
        { id: 'oc_right', title: 'Select Here', blocks: [{ type: 'table', id: 'oc_pick', cols: [{ h: 'Product Type', w: '90px' }, { h: 'SKU' }, { h: 'Product Description' }, { h: 'Qty', w: '50px' }], rows: [{ id: 'oc_p1', cells: ['GEN', 'TEE-WHT-M', 'Basic Tee White M', '24'] }, { cells: ['GEN', 'SOCK-GRY', 'Ankle Socks Grey', '40'] }] }] }] },
      { type: 'buttons', items: [{ id: 'oc_save', label: 'SAVE', kind: 'off' }] },
    ], { pops: [{ id: 'oc_cal', x: 40, y: 175, items: [{ id: 'oc_today', label: '12/01 (오늘 — 고를 수 없음)' }, { id: 'oc_tmr', label: '12/02' }, { label: '12/03' }] }] }),
    outList: (o) => pg('Outbound', 'Regular Order List', [
      { type: 'tbar', id: 'ol_tb', tabs: ['Shipment Order', 'Order Operations - B2B'], items: ['ADD PREPAID LABEL', 'EXCEL DOWNLOAD'] },
      { type: 'filters', items: [{ label: 'Date Type', value: 'Order Collection Time' }, { label: 'Channel', value: 'All Channel' }, { label: 'Status', value: 'All Status' }, { label: 'Outbound Type', value: 'All Outbound Type' }, { label: 'Carrier Type', value: 'All Carrier Type' }], button: { label: 'Search' } },
      { type: 'table', id: 'ol_tbl', cols: [{ h: '', w: '36px' }, { h: 'Status', w: '130px' }, { h: 'Outbound No.', w: '150px' }, { h: 'Outbound Type', w: '100px' }, { h: 'SO No.', w: '100px' }, { h: 'Tracking No.', w: '110px' }, { h: 'Carrier Type', w: '100px' }, { h: 'Recipient Name' }, { h: 'Total Qty', w: '70px' }, { h: 'Shipping Request Day', w: '140px' }],
        rows: (o && o.rows) || [{ id: 'ol_r1', cells: [{ id: 'ol_c1', html: H.chk() }, { id: 'ol_st', html: H.badge('info', 'Order Received') }, P.OTB, 'B2C', P.SO, '-', 'N/A', 'Demo Customer', '1', '2026-12-02'] }, { id: 'ol_r2', cells: [{ id: 'ol_c2', html: H.chk() }, H.badge('warn', 'Packing'), 'OTB2611300007', 'B2C', 'SO-0000', '-', 'N/A', 'Jane Kim', '2', '2026-12-01'] }] },
    ], { modals: o && o.modals }),
  };

  // =================== 센터 공통(재고 · 출고 · 반품 · 예외 · 계정) — 가이드 센터용 + stg 확인 12/02 ===================
  const K = { CL: 'Demo Seller', SKU: 'TEE-BLK-M', NAME: 'Basic Tee Black M', OTB: 'OTB2612020001', OTB2: 'OTB2612020002', SO: 'SO-0001', WRK: 'WRK2612020001', CART: 'CRT-1001-2-2', TRK: '1Z999AA10123456784' };
  const SIDE = {
    out: ['Shipment Order', 'Order Operations - B2C (Non-Batch)', 'Order Operations - B2C (Batch)', 'Order Operations - B2B', 'Order Disposal'],
    ic: ['Replenishment', 'Cycle Count', 'Inbound TMP Moving', 'Relocation'],
    inv: ['Product Inquiry', 'Inventory Inquiry', 'Inventory Adjustment'],
    work: ['Work Inquiry', 'Labels Control'],
    ret: ['Receipt Order', 'Return Inquiry'],
    ts: ['Inbound Troubleshooting', 'Picking Troubleshooting', 'Packing Troubleshooting'],
    acc: ['Client', 'Regular Employee', 'Temp Staff'],
    loc: ['Master Control', 'Location Map', 'Location Status'],
  };
  const C = {
    K, SIDE,
    // PC 목록(아이콘 툴바 Download · Print · Clear · Action · Cancel)
    list: (o) => ({ type: 'pc', nav: o.nav, tabs: ['Dashboard', o.tab || o.side[o.sideOn || 0]], side: o.side, sideOn: o.sideOn || 0, title: o.title, sub: o.sub,
      body: [{ type: 'toolbar', id: 'tb', items: o.tb }, ...(o.top || []), ...(o.filters ? [{ type: 'filters', id: 'flt', items: o.filters, button: { id: 'srch', label: o.btn || 'Search' } }] : []), { type: 'table', id: 'tbl', cols: o.cols, rows: o.rows }, ...(o.extra || [])],
      pops: o.pops, modals: o.modals }),
    act: (items, y) => ({ id: 'act', x: 1000, y: y || 196, items }),
    tab: (title, body, modals) => ({ type: 'tablet', title, body, modals }),
    proc: (k, panel, body, modals) => ({ type: 'process', panel: Object.assign({ k }, panel), body, modals }),
    chkRow: (id, cells, on) => ({ id, cells: [{ id: id + '_c', html: H.chk(on) }, ...cells] }),
  };

  // ---- 출고(B2C Non-Batch 목록 · 피킹 지시 · 작업자 배정 · 태블릿 피킹 · PC 패킹 · 게일로드) ----
  C.nbCols = [{ h: '', w: '36px' }, { h: 'Order Collection Time', w: '150px' }, { h: 'Client', w: '110px' }, { h: 'Channel', w: '80px' }, { h: 'Order', w: '70px' }, { h: 'All Order', w: '80px' }, { h: 'Outbound No.', w: '140px' }, { h: 'SO No.', w: '90px' }, { h: 'Total Qty', w: '70px' }, { h: 'Status' }];
  C.nbRow = (id, otb, so, yn, st, on) => C.chkRow(id, ['2026-12-02 09:10', K.CL, 'DIRECT', { id: id + '_o', html: yn }, { id: id + '_a', html: yn }, otb, so, '1', { id: id + '_st', html: st || H.badge('info', 'Order Received') }], on);
  C.nb = (rows, o) => C.list(Object.assign({ nav: 'Outbound', side: SIDE.out, sideOn: 1, title: 'Regular Order List', top: [{ type: 'html', id: 'hold_cnt', html: '<div style="font-size:12px;color:var(--grey)">Hold/Freeze: <b>' + ((o && o.hold) || 0) + '</b></div>' }],
    filters: [{ label: 'Order Collection Time', value: '2026-12-02' }, { label: 'Client', value: K.CL }, { label: 'Channel' }], cols: C.nbCols, rows,
    pops: [C.act([{ id: 'a_pick', label: 'Picking instruction' }, { label: 'Cluster Picking' }, { id: 'a_work', label: 'Worker Assignment' }, { id: 'a_hold', label: 'Hold/Freeze' }, { id: 'a_off', label: 'Off-hold' }, { label: 'Create B2C Order' }, { label: 'Outbound Create(Excel)' }, { label: 'Order Sync' }])] }, o || {}));
  C.pickModal = () => ({ id: 'pk', title: 'Picking instruction', w: 520, y: 140, blocks: [{ type: 'lab', text: 'Select Type' }, { type: 'list', id: 'pk_l', items: [{ id: 'pk_cl', k: 'Cluster', v: '카트 한 대로 여러 주문' }, { k: 'Cluster (Invoice)', v: '선송장(JP)' }, { k: 'Single', v: '단건 1×1 카트' }] }], footer: [{ id: 'pk_ok', label: 'Save', kind: 'p' }] });
  C.workModal = () => ({ id: 'wk', title: 'Worker Assignment', w: 620, y: 120, blocks: [{ type: 'lab', text: 'Worker' }, { type: 'select', id: 'wk_w', ph: 'Select worker' }, { type: 'list', id: 'wk_l', radio: false, items: [{ id: 'wk_r', k: K.WRK, v: 'Cluster · Order Count 2', s: '' }] }], footer: [{ id: 'wk_ok', label: 'SAVE', kind: 'p' }] });
  C.tPick = (o) => C.tab('Cluster Picking', [{ type: 'dtitle', id: 'tp_t', text: (o && o.title) || 'Scan Cart QR Code', sub: o && o.sub }, { type: 'scan', id: 'tp_s', ph: 'Scan Your Code' }, ...((o && o.body) || [{ type: 'tablerow', items: [['My Works', '1']] }, { type: 'list', id: 'tp_l', items: [{ id: 'tp_r', k: K.WRK, v: 'Order Count 2', sel: true }] }, { type: 'big', id: 'tp_go', label: 'Select' }])]);
  C.b2b = (title, desc, body, o) => C.proc('B2B Shipping(Truck)', Object.assign({ title, desc, rows: [['OUTBOUND NO.', K.OTB]], cs: false, timer: '00:00:30' }, o || {}), body, o && o.modals);
  C.pack = (title, desc, body, o) => C.proc('Packing Processing', Object.assign({ title, desc, rows: [['OUTBOUND NO.', K.OTB], ['CART', K.CART + '-1A']], cs: false, timer: '00:00:30' }, o || {}), body, o && o.modals);
  C.tGay = (o) => C.tab('Gaylord', [{ type: 'dtitle', text: (o && o.title) || 'Scan Shipping Label', sub: o && o.sub }, { type: 'scan', id: 'tg_s', ph: 'Scan Your Code' }, ...((o && o.info) ? [{ type: 'infos', rows: [['Tracking No.', K.TRK], ['Outbound No.', K.OTB], ['Recipient', 'Demo Customer'], ['Carrier', 'UPS']] }] : [])]);
  return { inbound: I, seller: S, center: C };
})();
