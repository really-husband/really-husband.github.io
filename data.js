// ============================================================
//  상품 목록 (쿠팡 파트너스 링크)
//  - editor.html 에서 편하게 추가/삭제/편집한 뒤
//    "data.js 다운로드" 버튼으로 받은 파일로 이 파일을 바꿔주세요.
//  - 직접 고쳐도 됩니다. 항목 하나 = { ... } 한 덩어리
//    no    : 번호 (영상에서 말하는 번호)
//    name  : 상품 이름
//    link  : 쿠팡 파트너스 링크
//    image : (선택) 상품 이미지 주소. 비워두면 번호만 크게 보여요
//    memo  : (선택) 한 줄 설명. 예) "차량용품 영상 / 1월 5일"
// ============================================================
window.SITE = {
  instagram: "really_husband",
  name: "really husband",
  bio: "테슬라 타는 신혼부부의 차 이야기 🚗 영상 속 제품은 번호로 찾아보세요",
  email: "maryone12@naver.com",
  profileImage: "profile.jpg?v=2",
  goatcounter: ""   // 방문 통계(GoatCounter) 코드. 예: "reallyhusband"
};

window.PRODUCTS = [
  { no: 1, name: "테슬라 호환 TPE 풀커버 카매트 (모델YL, 블랙)", link: "https://link.coupang.com/a/jURsXqsIi4", image: "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/eb41/6894557037de6dccdfdd7c0d77758dd6dbe0ecf2a38a79003de58e00f0c0.jpg", memo: "" },
  { no: 2, name: "자동차 휠 복원 알루미늄 퍼티 (휠 긁힘·스크래치용)", link: "https://link.coupang.com/a/jYvNdTXIQL", image: "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/020e/66f5c84641ababa5b474f1668c7193ea5a70efd02da6f92c18145931a9a4.jpg", memo: "" },
  { no: 3, name: "미라클딥프로 차량 플라스틱 복원제 세트 (라이트그레이)", link: "https://link.coupang.com/a/jYvKLb3lgO", image: "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/8d48/9f9820571cc65224eed935d0968177d9b43aaf190faceca7fdab9db15b7e.jpg", memo: "복원제+커버링테이프+수건+사포" }
];
