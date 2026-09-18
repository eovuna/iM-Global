# iM Global

국내 체류 외국인을 위한 통합 금융·체류관리 웹 서비스예요. 은행 업무(계좌 조회, 이체, 환전/해외송금)와 체류자격 관리(체류 등록, 체류기간 연장 안내 챗봇)를 한 곳에서 이용할 수 있어요.

## 주요 기능

**금융**
- 계좌 조회 및 거래내역
- 국내 이체
- 환율 조회 및 해외송금

**체류 관리**
- 체류자격(비자) 등록 및 만료일 알림
- 체류기간 연장 안내 챗봇 (D-2 유학, E-9 비전문취업 비자 지원 — 세부유형별 연장 주기, 필요 서류, 관할 출입국·외국인청 안내)

**홈**
- 실시간 환율 위젯
- 다국어 음성/텍스트 번역

## 기술 스택

- React 19 + React Router 7
- Vite
- Tailwind CSS
- Vercel 서버리스 함수 (환율 API 프록시)
- Express (로컬 개발용 환율 API 서버)

## 실행 방법

```bash
npm install
npm run dev
```

환율 위젯을 로컬에서 테스트하려면 별도 터미널에서 API 서버도 함께 실행해야 해요.

```bash
npm run server
```

`src/exchangeAPI/server.js`가 한국수출입은행 Open API를 사용하므로, 프로젝트 루트에 `.env` 파일을 만들고 `EXIM_AUTH_KEY`를 설정해주세요. 배포 환경(Vercel)에서는 같은 키를 프로젝트 환경변수에 등록하면 `api/exchange-rate.js`가 이를 사용해요.

## 빌드

```bash
npm run build
```
