// Vercel serverless function: GET /api/exchange-rate
// src/exchangeAPI/eximExchangeRate.js의 Express 라우터와 동일한 로직을
// Vercel 서버리스 함수 형태로 옮긴 것 — 프론트가 별도 백엔드 호스팅 없이
// 배포된 사이트 자기 자신(same-origin)의 /api/exchange-rate를 호출하게 된다.
// 배포 환경(Vercel 프로젝트 설정)에 EXIM_AUTH_KEY 환경변수가 반드시 설정돼 있어야 한다.
import axios from "axios";

const EXIM_BASE_URL = "https://oapi.koreaexim.go.kr/site/program/financial/exchangeJSON";
const AUTH_KEY = process.env.EXIM_AUTH_KEY;

// API cur_unit → 화면 표기 코드/한글명 (KRW는 기준통화라 제외)
const CURRENCY_INFO = {
  USD: { displayCode: "USD", nameKo: "미국 USD" },
  EUR: { displayCode: "EUR", nameKo: "유럽 EUR" },
  CNH: { displayCode: "CNY", nameKo: "중국 CNY" },
  "JPY(100)": { displayCode: "JPY", nameKo: "일본 JPY" },
  AED: { displayCode: "AED", nameKo: "UAE AED" },
  AUD: { displayCode: "AUD", nameKo: "호주 AUD" },
  BHD: { displayCode: "BHD", nameKo: "바레인 BHD" },
  BND: { displayCode: "BND", nameKo: "브루나이 BND" },
  CAD: { displayCode: "CAD", nameKo: "캐나다 CAD" },
  CHF: { displayCode: "CHF", nameKo: "스위스 CHF" },
  DKK: { displayCode: "DKK", nameKo: "덴마크 DKK" },
  GBP: { displayCode: "GBP", nameKo: "영국 GBP" },
  HKD: { displayCode: "HKD", nameKo: "홍콩 HKD" },
  "IDR(100)": { displayCode: "IDR", nameKo: "인도네시아 IDR" },
  KWD: { displayCode: "KWD", nameKo: "쿠웨이트 KWD" },
  MYR: { displayCode: "MYR", nameKo: "말레이시아 MYR" },
  NOK: { displayCode: "NOK", nameKo: "노르웨이 NOK" },
  NZD: { displayCode: "NZD", nameKo: "뉴질랜드 NZD" },
  SAR: { displayCode: "SAR", nameKo: "사우디 SAR" },
  SEK: { displayCode: "SEK", nameKo: "스웨덴 SEK" },
  SGD: { displayCode: "SGD", nameKo: "싱가포르 SGD" },
  THB: { displayCode: "THB", nameKo: "태국 THB" },
};

// 홈(PreLogin)에서만 보여줄 4개 통화
const MAIN_CURRENCIES = ["USD", "EUR", "CNY", "JPY"];

function formatDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}${mm}${dd}`;
}

function parseDate(yyyymmdd) {
  return new Date(Number(yyyymmdd.slice(0, 4)), Number(yyyymmdd.slice(4, 6)) - 1, Number(yyyymmdd.slice(6, 8)));
}

async function fetchExchangeRates(searchDate) {
  const { data } = await axios.get(EXIM_BASE_URL, {
    params: {
      authkey: AUTH_KEY,
      searchdate: searchDate,
      data: "AP01",
    },
    timeout: 5000,
  });
  return data;
}

async function findAvailableRates(startDate, maxRetryDays = 5) {
  const date = new Date(startDate);

  for (let i = 0; i < maxRetryDays; i += 1) {
    const searchDate = formatDate(date);
    const data = await fetchExchangeRates(searchDate);

    if (Array.isArray(data) && data.length > 0) {
      const resultCode = data[0]?.result;
      if (resultCode === 3) {
        throw new Error("인증키 오류: authkey를 확인해주세요.");
      }
      if (resultCode === 4) {
        throw new Error("일일 호출 제한(1000회) 초과");
      }
      if (resultCode === 1) {
        return { data, usedDate: searchDate };
      }
    }

    date.setDate(date.getDate() - 1);
  }

  return null;
}

function toNumber(v) {
  return Number(String(v).replace(/,/g, ""));
}

function baseRateOf(record, apiCode) {
  const isPer100 = apiCode.includes("(100)");
  const rate = toNumber(record.deal_bas_r) / (isPer100 ? 100 : 1);
  return Math.round(rate * 1e6) / 1e6;
}

export default async function handler(req, res) {
  if (!AUTH_KEY) {
    res.status(500).json({
      success: false,
      message: "EXIM_AUTH_KEY가 설정되지 않았습니다. Vercel 프로젝트 환경변수를 확인해주세요.",
    });
    return;
  }

  try {
    const latest = await findAvailableRates(new Date());
    if (!latest) {
      throw new Error("최근 영업일 환율 데이터를 찾을 수 없습니다.");
    }

    const previous = await findAvailableRates(
      new Date(parseDate(latest.usedDate).setDate(parseDate(latest.usedDate).getDate() - 1))
    );

    const result = Object.entries(CURRENCY_INFO).map(([apiCode, { displayCode, nameKo }]) => {
      const record = latest.data.find((r) => r.cur_unit === apiCode);
      if (!record) {
        return { currencyCode: displayCode, currencyName: nameKo, available: false };
      }

      const dealBaseRate = baseRateOf(record, apiCode);

      let diff = 0;
      const prevRecord = previous?.data.find((r) => r.cur_unit === apiCode);
      if (prevRecord) {
        diff = Math.round((dealBaseRate - baseRateOf(prevRecord, apiCode)) * 1e6) / 1e6;
      }

      return {
        currencyCode: displayCode,
        currencyName: nameKo,
        available: true,
        dealBaseRate,
        diff: Math.abs(diff),
        dir: diff >= 0 ? "up" : "down",
      };
    });

    res.status(200).json({
      success: true,
      baseDate: latest.usedDate,
      previousDate: previous?.usedDate || null,
      data: result,
      mainCurrencies: MAIN_CURRENCIES,
    });
  } catch (err) {
    console.error("수출입은행 환율 API 호출 실패:", err.response?.data || err.message);
    res.status(502).json({
      success: false,
      message: "환율 정보를 가져오는 중 오류가 발생했습니다.",
    });
  }
}
