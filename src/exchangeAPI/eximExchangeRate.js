// eximExchangeRate.js
// 한국수출입은행 Open API - 환율 정보 연동 (Node.js / Express)
//
// PreLogin(홈): USD/EUR/CNY/JPY만 필터링해서 사용
// FX 페이지: 여기서 내려주는 전체 통화 리스트를 그대로 사용 (스크롤)
//
// 사전 준비:
//   1. 공공데이터포털(data.go.kr) 또는 한국수출입은행 Open API 페이지에서
//      "한국수출입은행 환율 정보" 활용신청 → 자동승인 → authkey 발급
//   2. .env 파일에 아래 값 설정
//        EXIM_AUTH_KEY=발급받은_인증키
//
// 주의사항:
//   - 일일 호출 1000회 제한 (초과 시 RESULT=4, 데이터 미제공)
//   - 환율은 영업일 11시 전후 업데이트. 비영업일/11시 이전 요청 시 null 반환될 수 있음
//   - 기존 도메인(www.koreaexim.go.kr)은 2026.4.30 종료 → 반드시 oapi.koreaexim.go.kr 사용
//   - 응답에서 중국은 CNY가 아니라 CNH(역외 위안)로 내려옴 → 프론트 표기는 "중국 CNY"로 매핑
//   - 이 API는 베트남(VND)/네팔(NPR)을 제공하지 않음
//   - "전일 대비 증감(diff)"은 API가 직접 주지 않아서, 최근 영업일과 그 전 영업일 두 번을 조회해
//     매매기준율(dealBaseRate) 차이로 직접 계산함

import express from "express";
import axios from "axios";

const router = express.Router();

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

/**
 * YYYYMMDD 형식으로 날짜 포맷
 */
function formatDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}${mm}${dd}`;
}

function parseDate(yyyymmdd) {
  return new Date(
    Number(yyyymmdd.slice(0, 4)),
    Number(yyyymmdd.slice(4, 6)) - 1,
    Number(yyyymmdd.slice(6, 8))
  );
}

/**
 * 수출입은행 API 호출 (지정 날짜 기준)
 * 공휴일/주말이거나 당일 11시 이전이면 빈 배열 또는 result=1이 아닌 항목이 올 수 있음
 */
async function fetchExchangeRates(searchDate) {
  const { data } = await axios.get(EXIM_BASE_URL, {
    params: {
      authkey: AUTH_KEY,
      searchdate: searchDate,
      data: "AP01", // AP01: 환율
    },
    timeout: 5000,
  });
  return data; // 배열 형태
}

/**
 * startDate(Date 객체)부터 하루씩 거슬러 올라가며 유효한 영업일 데이터를 찾는다.
 */
async function findAvailableRates(startDate, maxRetryDays = 5) {
  let date = new Date(startDate);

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

/**
 * GET /api/exchange-rate
 * CURRENCY_INFO에 정의된 모든 통화의 환율 + 전일 대비 증감을 반환
 */
router.get("/exchange-rate", async (req, res) => {
  if (!AUTH_KEY) {
    res.status(500).json({
      success: false,
      message: "EXIM_AUTH_KEY가 설정되지 않았습니다. .env 파일을 확인해주세요.",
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
        // dealBaseRate가 1 미만인 통화(예: IDR)는 소수점 2자리로 반올림하면 증감이 항상 0으로 뭉개지므로
        // dealBaseRate와 동일한 정밀도(소수점 6자리)로 반올림한다.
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

    res.json({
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
});

export default router;

/*
 * app.js / server.js 등록 예시
 *
 * import eximExchangeRateRouter from "./eximExchangeRate.js";
 * app.use("/api", eximExchangeRateRouter);
 *
 * 프론트엔드(React) 호출 예시
 *
 * const res = await fetch("/api/exchange-rate");
 * const { data, baseDate, mainCurrencies } = await res.json();
 * // data: [{ currencyCode: 'USD', currencyName: '미국 USD', dealBaseRate: 1353.3, diff: 5.6, dir: 'up' }, ...]
 * // mainCurrencies: ["USD", "EUR", "CNY", "JPY"] — 홈 화면에서 필터링할 때 사용
 */
