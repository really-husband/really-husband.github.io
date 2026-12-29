# really-husband.github.io

@really_husband 인스타 프로필 링크 홈페이지 → https://really-husband.github.io

## 파일
- `data.js`: 프로필 정보와 상품 목록. 상품을 추가·수정하려면 이 파일만 고치면 돼요.
- `index.html`: 홈페이지 화면
- `editor.html`: 상품 편집기 (https://really-husband.github.io/editor.html)
- `dm-prompt.md`: 뮤즈(메타 AI)에 붙여넣을 자동 DM 문구
- `profile.jpg`: 프로필 사진. 아직 없어요. 이 이름으로 올리면 자동으로 보여요. (없을 때는 자동차 그림이 대신 보여요)

## 상품 추가 방법 1: Claude에게 부탁하기 (제일 쉬움)
1. 쿠팡 파트너스에서 상품의 「블로그용 태그」 HTML을 복사해요.
2. Claude에게 붙여넣고 "상품 추가해줘"라고 해요.

Claude가 지킬 것
- `<a href>`가 링크, `<img src>`가 사진, `alt`가 상품명이에요.
- 번호는 따로 말이 없으면 마지막 번호 다음으로 매겨요.
- 올린 뒤 `dm-prompt.md`의 "릴스 등록" 문구를 번호와 상품명을 채워서 함께 만들어요.
- 쿠팡 파트너스 고지 문구는 홈페이지와 DM에서 절대 빼지 않아요.

## 상품 추가 방법 2: 휴대폰으로 직접 하기
1. https://really-husband.github.io/editor.html 을 열어요.
2. 「+ 새 상품 추가」를 누르고, 「쿠팡 파트너스 링크」 칸에 「블로그용 태그」 HTML을 붙여넣어요. 링크, 사진, 상품명이 자동으로 채워져요.
3. 맨 아래 「코드 복사」를 눌러요.
4. https://github.com/really-husband/really-husband.github.io/edit/main/data.js 를 열어요. (깃허브 로그인 필요)
5. 안에 있는 글을 전부 지우고, 복사한 코드를 붙여넣어요.
6. 「Commit changes」를 두 번 눌러요. 1~2분 뒤 홈페이지에 보여요.

## 링크
- `https://really-husband.github.io`: 전체 제품 (인스타 프로필에 넣을 주소)
- `https://really-husband.github.io/#3`: 3번 제품만 보여주고 「전체 제품 보기」 버튼 표시 (자동 DM에 넣을 주소)

## 방문 통계
- `data.js`의 `goatcounter`에 GoatCounter 코드를 넣으면 방문 수, 유입 경로(프로필/DM), 상품별 클릭 수가 기록돼요.
