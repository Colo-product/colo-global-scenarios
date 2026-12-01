/* S4 1건 B2C 출고 신청 — stg 확인 12/01: test_seller, OTB2612011021529 (Price를 넣어야 SAVE가 켜짐) */
(function () {
  const L = LIB.seller, P = L.P;
  SCN({
    screens: { f: L.b2c(), list: L.outList() },
    steps: [
      { screen: 'f', t: '이 시나리오: B2C 출고 1건 신청하기', d: '쇼핑몰 연동 없이 개인 고객 주문을 직접 신청해요. 메뉴는 Outbound > Shipment Request > Regular Outbound - B2C예요.', hl: ['nav_Outbound'], cur: 'nav_Outbound', click: true },
      { screen: 'f', t: '출고 요청일을 골라요', d: 'Shipping Request Day는 오늘은 고를 수 없고 내일부터 골라요.', do: { show: ['oc_cal'] }, hl: ['oc_day_f', 'oc_cal'], cur: 'oc_tmr', click: true },
      { screen: 'f', t: '받는 사람과 연락처를 넣어요', d: 'Recipient Name과 Phone No.는 필수예요. SO No.(주문 번호)는 있으면 넣어요.', do: { hide: ['oc_cal'], set: { oc_day: '2026-12-02', oc_name: 'Demo Customer', oc_tel: '2135550100' } }, cam: { el: 'oc_basic', fit: 'width', pad: 30 }, hl: ['oc_name_f', 'oc_tel_f'] },
      { screen: 'f', t: '주소를 넣어요', d: 'Address01 · Country Code · City · state · Zip Code를 넣어요. state(주 · 도)는 별 표시가 없어도 꼭 채워요. 비어 있으면 SAVE가 켜지지 않아요.', do: { set: { oc_a1: '100 Demo St', oc_cc: 'US, United States of America', oc_city: 'Los Angeles', oc_st: 'CA', oc_zip: '90001' } }, cam: { el: 'oc_addr', fit: 'width', pad: 30 }, hl: ['oc_st_f'], cur: 'oc_st' },
      { screen: 'f', t: '보낼 상품을 골라 왼쪽으로 옮겨요', d: '오른쪽 Select Here에는 지금 출고할 수 있는 재고가 있는 상품만 보여요. 행을 누르고 가운데 ← 버튼으로 왼쪽 Selected Data에 옮겨요.', do: { sel: ['oc_p1'], html: { oc_s1: 'TEE-WHT-M', oc_s2: '24' } }, hl: ['oc_p1'], cur: 'oc_mv', click: true },
      { screen: 'f', t: '수량과 가격을 넣고 SAVE', d: 'Shipment Qty에 수량, Price에 상품 가격을 넣어요. 필수 칸이 모두 차면 SAVE가 켜져요(stg 확인: Price를 비우면 꺼진 채로 있어요).', do: { html: { oc_s1: 'TEE-WHT-M', oc_s2: '24', oc_q: '<b>1</b>', oc_p: '<b>$10</b>' }, cls: { oc_save: 'btn p' } }, hl: ['oc_q', 'oc_p'], cur: 'oc_save', click: true, alert: { tone: 'ok', title: 'Success', text: '' } },
      { screen: 'list', t: '출고 목록에서 확인해요', d: 'Outbound > Shipment Order에 Order Received로 보여요. 여러 건은 같은 화면 IMPORT BY EXCEL 탭에서 양식으로 한 번에 올려요(같은 SO No.끼리 한 상자로 묶여요).', hl: ['ol_st'], cur: 'ol_st' },
    ],
  });
})();
