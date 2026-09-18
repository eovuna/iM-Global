// 해외송금 국가별 은행 목록 (국가 / 은행명 / SWIFT 코드)
const fxBanks = [
  {
    country: "캄보디아",
    banks: [{ name: "DGB BANK PLC", swift: "DAEBKHPP" }],
  },
  {
    country: "베트남",
    banks: [
      { name: "iM Bank – Ho Chi Minh City Branch", swift: "DAEBVNVX" },
      { name: "Vietcombank", swift: "BFTVVNVX" },
      { name: "BIDV", swift: "BFTVVNVX" },
      { name: "VietinBank", swift: "ICBVVNVX" },
    ],
  },
  {
    country: "미얀마",
    banks: [
      { name: "KBZ Bank", swift: "KBZMMMYM" },
      { name: "AYA Bank", swift: "AYBAMMYM" },
    ],
  },
  {
    country: "일본",
    banks: [
      { name: "MUFG Bank", swift: "BOTKJPJT" },
      { name: "SMBC", swift: "SMBCJPJT" },
      { name: "Mizuho Bank", swift: "MHCBJPJT" },
      { name: "Japan Post Bank", swift: "JPPSJPJ1" },
    ],
  },
  {
    country: "대만",
    banks: [
      { name: "Mega Bank", swift: "ICBCTWTP" },
      { name: "Bank of Taiwan", swift: "BKTWTWTP" },
      { name: "CTBC Bank", swift: "CTCBTWTP" },
      { name: "E.SUN Bank", swift: "ESUNTWTP" },
    ],
  },
  {
    country: "인도네시아",
    banks: [
      { name: "Bank Mandiri", swift: "BMRIIDJA" },
      { name: "Bank Central Asia", swift: "CENAIDJA" },
      { name: "Bank Rakyat Indonesia", swift: "BRINIDJA" },
      { name: "Bank Negara Indonesia", swift: "BNINIDJA" },
    ],
  },
  {
    country: "태국",
    banks: [
      { name: "Bangkok Bank", swift: "BKKBTHBK" },
      { name: "Kasikornbank", swift: "KASITHBK" },
      { name: "Siam Commercial Bank", swift: "SICOTHBK" },
      { name: "Krung Thai Bank", swift: "KRTHTHBK" },
    ],
  },
  {
    country: "필리핀",
    banks: [
      { name: "BDO Unibank", swift: "BNORPHMM" },
      { name: "Bank of the Philippine Islands", swift: "BOPIPHMM" },
      { name: "Land Bank of the Philippines", swift: "TLBPPHMM" },
    ],
  },
  {
    country: "우즈베키스탄",
    banks: [
      { name: "Hamkorbank", swift: "KHKKUZ22" },
      { name: "National Bank of Uzbekistan", swift: "NBFAUZ2X" },
      { name: "Ipak Yuli Bank", swift: "INIPUZ22" },
      { name: "Asakabank", swift: "ASAKUZ22" },
    ],
  },
  {
    country: "카자흐스탄",
    banks: [
      { name: "Halyk Bank", swift: "HSBKKZKX" },
      { name: "Kaspi Bank", swift: "CASPKZKA" },
      { name: "Jusan Bank", swift: "TSESKZKA" },
      { name: "Bank CenterCredit", swift: "KCJBKZKX" },
    ],
  },
  {
    country: "키르기스스탄",
    banks: [
      { name: "Aiyl Bank", swift: "AIYLKG22" },
      { name: "CB Kyrgyzstan", swift: "KYRSKG22" },
      { name: "Optima Bank", swift: "ENEJKG22" },
      { name: "RSK Bank", swift: "SESVKG22" },
    ],
  },
  {
    country: "네팔",
    banks: [
      { name: "Global IME Bank", swift: "GLBBNPKA" },
      { name: "Nabil Bank", swift: "NARBNPKA" },
      { name: "Nepal Investment Mega Bank", swift: "NIBLNPKA" },
      { name: "Rastriya Banijya Bank", swift: "RBBANPKA" },
    ],
  },
  {
    country: "방글라데시",
    banks: [
      { name: "Sonali Bank", swift: "BSONBDDH" },
      { name: "Islami Bank", swift: "IBBLBDDH" },
      { name: "BRAC Bank", swift: "BRACBDDH" },
      { name: "Dutch-Bangla Bank", swift: "DBBLBDDH" },
    ],
  },
  {
    country: "파키스탄",
    banks: [
      { name: "Habib Bank Limited", swift: "HABBPKKA" },
      { name: "National Bank of Pakistan", swift: "NBPAPKKA" },
      { name: "United Bank Limited", swift: "UNILPKKA" },
      { name: "MCB Bank Limited", swift: "MUCBPKKA" },
    ],
  },
  {
    country: "몽골",
    banks: [
      { name: "Khan Bank", swift: "AGMOMNUB" },
      { name: "Golomt Bank", swift: "GLMTMNUB" },
      { name: "TDBM", swift: "TDBMMNUB" },
      { name: "XacBank", swift: "CAXBMNUB" },
      { name: "State Bank", swift: "STBMMNUB" },
    ],
  },
  {
    country: "중국",
    banks: [
      { name: "Bank of China", swift: "BKCHCNBJ" },
      { name: "ICBC", swift: "ICBKCNBJ" },
      { name: "China Construction Bank", swift: "PCBCCNBJ" },
      { name: "Agricultural Bank of China", swift: "ABOCCNBJ" },
    ],
  },
];

export default fxBanks;
