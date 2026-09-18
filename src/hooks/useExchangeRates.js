import { useCallback, useEffect, useState } from "react";
import { extraExchangeRates } from "../data/exchangeRate";

async function requestRates() {
  const res = await fetch("/api/exchange-rate");
  const json = await res.json();
  if (!json.success) throw new Error(json.message || "환율 정보를 가져오지 못했습니다.");
  return json;
}

export function useExchangeRates() {
  const [rates, setRates] = useState([]);
  const [baseDate, setBaseDate] = useState("");
  const [fetchedAt, setFetchedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const onLoaded = useCallback((json) => {
    setRates([...json.data.filter((r) => r.available), ...extraExchangeRates]);
    setBaseDate(json.baseDate);
    setFetchedAt(new Date());
  }, []);

  const onFailed = useCallback((err) => {
    setRates(extraExchangeRates);
    setError(err.message || "환율 정보를 가져오지 못했습니다.");
  }, []);

  const refresh = useCallback(() => {
    setLoading(true);
    setError(null);
    return requestRates()
      .then(onLoaded, onFailed)
      .finally(() => setLoading(false));
  }, [onLoaded, onFailed]);

  useEffect(() => {
    requestRates()
      .then(onLoaded, onFailed)
      .finally(() => setLoading(false));
  }, [onLoaded, onFailed]);

  return { rates, baseDate, fetchedAt, loading, error, refresh };
}

export function formatFetchedAt(date) {
  if (!date) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())} ${pad(date.getHours())}:${pad(
    date.getMinutes()
  )}:${pad(date.getSeconds())}`;
}
