/* S2-a 엑셀로 한 번에 등록 — 화면 stg 확인 12/01. 업로드 결과 화면은 stg 미확인(가이드 3.2 기준) */
(function () {
  const L = LIB.seller;
  SCN({
    screens: { x: L.regExcel({ modals: [L.excelSheet()] }), list: L.prodList({ rows: [{ id: 'pl_new', cells: [H.badge('ok', 'Active'), 'TEE-BLK-L', 'Basic Tee Black L', 'TEE-BLK-L', '0', '0', '1'] }, { cells: [H.badge('ok', 'Active'), L.P.SKU, L.P.NAME, L.P.SKU, '0', '0', '1'] }] }) },
    steps: [
      { screen: 'x', t: '이 시나리오: 엑셀로 상품 여러 개 등록', d: '상품이 많을 때 엑셀 양식에 채워 한 번에 올려요. Inventory > Product Registration에서 Import by Excel 탭을 눌러요.', hl: ['rx_tb_tab1'], cur: 'rx_tb_tab1', click: true },
      { screen: 'x', t: '양식을 내려받아요', d: 'Download Excel Template을 누르고 .xlsx(엑셀)나 .csv(쉼표로 구분한 텍스트) 중 하나를 골라요. 양식은 바뀔 수 있으니 올릴 때마다 새로 받아요.', do: { show: ['rx_pop'] }, hl: ['rx_tpl', 'rx_pop'], cur: 'rx_xlsx', click: true },
      { screen: 'x', t: '5행부터 한 줄에 상품 하나', d: '3~4행이 제목이고 5행부터 상품을 한 줄씩 적어요. (*) 칸은 꼭 채워요. 1~2행 안내와 3행 제목을 바꾸면 등록이 실패해요.', do: { show: ['xs_m'] }, cam: { el: 'xs_m', pad: 20 }, hl: ['xs_r5', 'xs_r6'] },
      { screen: 'x', t: '파일을 올리고 SAVE', d: '가운데 칸에 파일을 끌어다 놓거나 Add File로 고른 뒤 SAVE를 눌러요. 등록이 안 되면 양식 1~3행을 바꾸지 않았는지, (*) 칸과 Y/N 칸(대문자)을 확인하고 다시 올려요.', do: { html: { rx_drop: 'product_template.xlsx' } }, hl: ['rx_drop'], cur: 'rx_save', click: true },
      { screen: 'list', t: '상품 목록에서 확인해요', d: 'Product Inquiry 목록에 올린 상품들이 Active로 보이면 끝이에요.', hl: ['pl_tbl'] },
    ],
  });
})();
