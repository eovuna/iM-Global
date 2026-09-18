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

export const demoUserPin = "123456";

export const withdrawableAmount = 100000;

export const initialRecentSent = [
  { name: "김민준", bank: "iM뱅크", no: "000-00-000000-0", favorite: true },
  { name: "이서연", bank: "국민은행", no: "000000-00-000000", favorite: false },
  { name: "박도윤", bank: "신한은행", no: "000-000-000000", favorite: false },
  { name: "최지우", bank: "우리은행", no: "0000-000-000000", favorite: false },
  { name: "정하윤", bank: "카카오뱅크", no: "0000-00-0000000", favorite: false },
];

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

export const remitPurposes = ["용돈·생활비", "학비", "수입대금", "월급", "이민자금"];

export const remitAmountFallbackRates = { VND: 0.052, NPR: 0.071 };
export const fallbackUsdKrw = 1350;
export const remitFallbackRates = { CNY: 0.0053, VND: 0.052, NPR: 0.071 };

export const currentUser = {
  name: "Zheng yunxia",
  country: "vietnam",
  visa: "H-7",
  registrationNo: "123456-7******",
  issueDate: "2025-06-15",
};
