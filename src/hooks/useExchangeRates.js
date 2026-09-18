import { useCallback, useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

/**
 * 백엔드 /api/exchange-rate(수출입은행 환율 API)를 불러와
 * { currencyCode, currencyName, dealBaseRate, diff, dir } 형태의 배열로 내려준다.
 */
export function useExchangeRates() {
  const [rates, setRates] = useState([]);
  const [baseDate, setBaseDate] = useState("");
  const [fetchedAt, setFetchedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/exchange-rate`);
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "환율 정보를 가져오지 못했습니다.");
      setRates(json.data.filter((r) => r.available));
      setBaseDate(json.baseDate);
      setFetchedAt(new Date());
    } catch (err) {
      setError(err.message || "환율 정보를 가져오지 못했습니다.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  return { rates, baseDate, fetchedAt, loading, error, refresh: fetchRates };
}

/**
 * Date 객체를 "YYYY.MM.DD HH:MM:SS" 형식으로 포맷 (조회 시각 표시용)
 */
export function formatFetchedAt(date) {
  if (!date) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())} ${pad(date.getHours())}:${pad(
    date.getMinutes()
  )}:${pad(date.getSeconds())}`;
}
