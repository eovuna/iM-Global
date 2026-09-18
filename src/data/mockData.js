// 데모 로그인 계정 (실제로는 서버 인증, 지금은 프론트에서만 비교)
export const demoLoginId = "imground";
export const demoLoginPassword = "123456";

export const accountTypeOrder = ["입출금", "예적금", "외환"];

export const myAccounts = [
  { id: "savings", name: "iM뱅크 저축예금", no: "000-00-000000-0", amount: 100000, currency: "원", type: "예적금" },
  { id: "free", name: "자유적금", no: "000-00-000000-0", amount: 0, currency: "원", type: "예적금" },
  { id: "fx", name: "외화보통예금", no: "000-00-000000-0", amount: 0, currency: "VND", type: "외환" },
].map((a) => ({ ...a, balance: `${a.amount.toLocaleString()} ${a.currency}` }));

export const accountHistoryPeriods = ["오늘", "1주", "1개월", "기간설정"];

export const accountTransactions = [
  { time: "2026.09.11 18:30:32", name: "용돈", amount: 100000, balance: 100000 },
  { time: "2026.09.11 12:38:49", name: "점심", amount: -8000, balance: 108000 },
  { time: "2026.09.11 08:16:37", name: "전기자전거", amount: -1260, balance: 109260 },
];

// PIN 데모용 - 실제로는 서버 검증, 지금은 프론트에서만 비교 (이체/해외송금 확인 모달에서 공용으로 사용)
export const demoUserPin = "123456";

export const withdrawableAmount = 100000;

export const initialRecentSent = [
  { name: "김민준", bank: "iM뱅크", no: "000-00-000000-0", favorite: true },
  { name: "이서연", bank: "국민은행", no: "000000-00-000000", favorite: false },
  { name: "박도윤", bank: "신한은행", no: "000-000-000000", favorite: false },
  { name: "최지우", bank: "우리은행", no: "0000-000-000000", favorite: false },
  { name: "정하윤", bank: "카카오뱅크", no: "0000-00-0000000", favorite: false },
];

// 기본 고정 4개 통화 (FX 환율 변환, 홈 화면 기본 환율 위젯 공용)
export const mainCurrencies = ["USD", "EUR", "CNY", "JPY"];

export const remitHistoryTabs = ["전체", "처리중", "완료", "반려"];

export const remitHistory = [
  {
    date: "2026.09.10",
    name: "NGUYEN VAN A",
    bank: "Vietcombank",
    amount: 500000,
    status: "처리중",
  },
  {
    date: "2026.09.03",
    name: "Santos",
    bank: "BIDV",
    amount: 500000,
    status: "반려",
    note: "수취인 정보 불일치",
  },
  {
    date: "2026.08.28",
    name: "TRAN THI B",
    bank: "Vietcombank",
    amount: 300000,
    status: "완료",
  },
  {
    date: "2026.08.15",
    name: "Nguyen Minh",
    bank: "VietinBank",
    amount: 1000000,
    status: "완료",
  },
];

// 해외송금 국가 - 통화, swift 은행 목록 (국가 선택 시 해당 국가 은행만 노출)
export const remitCountries = [
  {
    code: "CNY",
    name: "중국",
    flag: "china",
    banks: [{ name: "Bank of China", swift: "BKCHCNBJ" }, { name: "ICBC", swift: "ICBKCNBJ" }],
  },
  {
    code: "VND",
    name: "베트남",
    flag: "vietnam",
    banks: [{ name: "Vietcombank", swift: "BFTVVNVX" }, { name: "BIDV", swift: "BIDVVNVX" }],
  },
  {
    code: "NPR",
    name: "네팔",
    flag: "nepal",
    banks: [{ name: "Nepal Bank", swift: "NEBLNPKA" }],
  },
  {
    code: "THB",
    name: "태국",
    flag: "thailand",
    banks: [{ name: "Bangkok Bank", swift: "BKKBTHBK" }, { name: "Kasikornbank", swift: "KASITHBK" }],
  },
  {
    code: "UZS",
    name: "우즈베키스탄",
    flag: "uzb",
    banks: [{ name: "National Bank of Uzbekistan", swift: "NBFAUZ2X" }],
  },
];

export const recentRemitCountries = ["중국", "태국", "우즈베키스탄"];

// 송금 목적 드롭다운 (추후 확정 리스트로 교체 예정)
export const remitPurposes = ["용돈·생활비", "학비", "수입대금", "월급", "이민자금"];

// 환율 API가 커버하지 않는 통화용 대체 환율 (송금 금액 페이지, 1단위 = ? KRW)
export const remitAmountFallbackRates = { VND: 0.052, NPR: 0.071 };
// USD 실시간 환율을 못 불러왔을 때 쓰는 대체값 (수수료 구간 계산용)
export const fallbackUsdKrw = 1350;
// 송금 확인/완료 화면에서 "받는 금액" 계산에 쓰는 대체 환율
export const remitFallbackRates = { CNY: 0.0053, VND: 0.052, NPR: 0.071 };

// 로그인 사용자 정보 - 이름/국가/체류자격/외국인등록번호/발급일자 (홈 화면 사용자 카드, 체류 등록 화면, 이체 완료 화면 "보낸 분"에서 공용으로 사용)
// country는 flagMap 키(통화코드)가 아니라 asset 파일명(예: "vietnam")과 매칭해서 국기 이미지를 찾는다.
// expiryDate는 저장하지 않고, visa(체류자격 기간)와 issueDate를 기준으로 그때그때 계산한다.
export const currentUser = {
  name: "Zheng yunxia",
  country: "vietnam",
  visa: "H-7",
  registrationNo: "123456-7******",
  issueDate: "2025-06-15",
};
