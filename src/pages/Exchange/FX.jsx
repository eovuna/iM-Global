import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { remitHistory, mainCurrencies, remitHistoryTabs } from "../../data/mockData";
import { useExchangeRates, formatFetchedAt } from "../../hooks/useExchangeRates";
import { languages } from "../../data/languages";
import flagMap from "../../data/flagMap";
import rotateRight from "../../assets/icon/rotate-right.png";
import exchangeUp from "../../assets/icon/exchange_up.png";
import exchangeDown from "../../assets/icon/exchange_down.png";
import dropdownDown from "../../assets/icon/dropdown_down.png";
import dropdownUp from "../../assets/icon/dropdown_up.png";
import arrowRight from "../../assets/icon/arrow_right.png";

const EXTRA_CURRENCIES = languages
  .map((l) => l.currencyCode)
  .filter((code) => code !== "KRW" && !mainCurrencies.includes(code));
const ALLOWED_CURRENCY_ORDER = [...mainCurrencies, ...EXTRA_CURRENCIES];

const statusColor = {
  처리중: "text-[#838383]",
  완료: "text-[#1f4eb9]",
  반려: "text-[#b91f1f]",
};

function formatConverted(value) {
  const rounded = Math.round(value * 10) / 10;
  if (rounded === 0 && value > 0) return Number(value.toPrecision(2)).toString();
  return rounded.toLocaleString();
}

export default function FX() {
  const location = useLocation();
  const [tab, setTab] = useState(location.state?.historyTab || "전체");
  const [amount, setAmount] = useState(1000);
  const [fromCcy, setFromCcy] = useState("KRW");
  const [toCcy, setToCcy] = useState("USD");
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);
  const { rates, fetchedAt, loading, error, refresh } = useExchangeRates();

  const rateFor = (code) => rates.find((r) => r.currencyCode === code)?.dealBaseRate || 1;
  const toAmount =
    fromCcy === toCcy
      ? amount
      : (amount * (fromCcy === "KRW" ? 1 : rateFor(fromCcy))) / (toCcy === "KRW" ? 1 : rateFor(toCcy));

  const displayRates = [
    ...ALLOWED_CURRENCY_ORDER.map((code) => rates.find((r) => r.currencyCode === code)).filter(Boolean),
    ...rates.filter((r) => !ALLOWED_CURRENCY_ORDER.includes(r.currencyCode)),
  ];

  const filteredHistory = remitHistory.filter((h) => tab === "전체" || h.status === tab);

  return (
    <PageLayout title="외환">
      <div className="flex flex-col lg:flex-row gap-[16px] lg:gap-[70px] lg:items-start w-full lg:w-[1620px] h-auto lg:h-[689px] lg:pl-[40px]">
        <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[689px] w-full lg:w-[620px] shrink-0 box-border py-[19px] lg:py-[80px] pl-[24px] lg:pl-[70px] pr-[24px] lg:pr-[40px] flex flex-col">
          <div className="flex flex-col w-full lg:w-[459px] mb-[19px] lg:mb-[60px]">
            <p className="text-[16px] lg:text-[26px] text-black mb-[19px] lg:mb-[40px]">환율</p>
            <div className="flex flex-col lg:flex-row items-center gap-[10px] lg:gap-[18px]">
              <div className="relative border border-gray3 rounded-[6px] lg:rounded-[8px] h-[46px] lg:h-[57px] w-full lg:w-auto lg:flex-1 min-w-0 box-border p-[8px] lg:p-[10px] flex items-center gap-[8px] lg:gap-[10px] text-right text-[13px] lg:text-[22px] text-black">
                <input
                  value={amount.toLocaleString()}
                  onChange={(e) => setAmount(Number(e.target.value.replace(/\D/g, "")) || 0)}
                  className="outline-none h-[22px] lg:h-[27px] flex-1 min-w-0 text-[13px] lg:text-[20px] text-black text-right"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFromOpen(!fromOpen);
                    setToOpen(false);
                  }}
                  className="shrink-0 flex items-center gap-[6px] lg:gap-[8px] text-[12px] lg:text-[18px] text-black"
                >
                  <span className="w-[29px] lg:w-[36px] text-center shrink-0">{fromCcy}</span>
                  <img src={fromOpen ? dropdownUp : dropdownDown} alt="" className="pointer-events-none size-[12px] lg:size-[19px] mr-[8px] lg:mr-[10px]" />
                </button>

                {fromOpen && (
                  <div className="thin-scrollbar absolute top-[calc(100%+8px)] lg:top-[calc(100%+10px)] left-0 w-full h-[200px] lg:h-[250px] bg-white border border-gray3 rounded-[6px] lg:rounded-[8px] shadow-[0px_2px_16px_rgba(0,0,0,0.08)] box-border overflow-y-auto overflow-x-hidden pt-[16px] lg:pt-[20px] pb-[16px] lg:pb-[20px] pl-[8px] lg:pl-[10px] pr-[8px] lg:pr-[10px] flex flex-col gap-[12px] lg:gap-[15px] z-10">
                    {languages.map((l) => (
                      <button
                        key={l.currencyCode}
                        type="button"
                        onClick={() => {
                          setFromCcy(l.currencyCode);
                          setFromOpen(false);
                        }}
                        className="text-center text-[12px] lg:text-[18px] text-black shrink-0 whitespace-nowrap hover:font-medium hover:text-green3"
                      >
                        {l.country} {l.currencyCode}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <img src={arrowRight} alt="→" className="size-[10px] lg:size-[16px] shrink-0 rotate-90 lg:rotate-0" />
              <div className="relative border border-gray3 rounded-[6px] lg:rounded-[8px] h-[46px] lg:h-[57px] w-full lg:w-auto lg:flex-1 min-w-0 box-border p-[8px] lg:p-[10px] flex items-center gap-[8px] lg:gap-[10px] text-right text-[13px] lg:text-[22px] text-black">
                <span className="h-[22px] lg:h-[27px] flex-1 min-w-0 flex items-center justify-end text-[13px] lg:text-[20px] text-black text-right">
                  {formatConverted(toAmount)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setToOpen(!toOpen);
                    setFromOpen(false);
                  }}
                  className="shrink-0 flex items-center gap-[6px] lg:gap-[8px] text-[12px] lg:text-[18px] text-black"
                >
                  <span className="w-[29px] lg:w-[36px] text-center shrink-0">{toCcy}</span>
                  <img src={toOpen ? dropdownUp : dropdownDown} alt="" className="pointer-events-none size-[12px] lg:size-[19px] mr-[8px] lg:mr-[10px]" />
                </button>

                {toOpen && (
                  <div className="thin-scrollbar absolute top-[calc(100%+8px)] lg:top-[calc(100%+10px)] left-0 w-full h-[200px] lg:h-[250px] bg-white border border-gray3 rounded-[6px] lg:rounded-[8px] shadow-[0px_2px_16px_rgba(0,0,0,0.08)] box-border overflow-y-auto overflow-x-hidden pt-[16px] lg:pt-[20px] pb-[16px] lg:pb-[20px] pl-[8px] lg:pl-[10px] pr-[8px] lg:pr-[10px] flex flex-col gap-[12px] lg:gap-[15px] z-10">
                    {languages.map((l) => (
                      <button
                        key={l.currencyCode}
                        type="button"
                        onClick={() => {
                          setToCcy(l.currencyCode);
                          setToOpen(false);
                        }}
                        className="text-center text-[12px] lg:text-[18px] text-black shrink-0 whitespace-nowrap hover:font-medium hover:text-green3"
                      >
                        {l.country} {l.currencyCode}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[13px] lg:gap-[25px] w-full lg:w-[459px] flex-1 min-h-0">
            <div className="flex items-center justify-between shrink-0">
              <span className="text-[13px] lg:text-[20px] text-gray6 font-medium">
                {fetchedAt ? formatFetchedAt(fetchedAt) : loading ? "불러오는 중..." : "-"}
              </span>
              <button onClick={refresh} className="p-[10px] -m-[10px] lg:p-0 lg:m-0">
                <img src={rotateRight} alt="refresh" className="size-[12px] lg:size-[18px]" />
              </button>
            </div>
            {error ? (
              <p className="text-[12px] lg:text-[16px] text-[#b91f1f]">{error}</p>
            ) : (
              <div className="thin-scrollbar self-stretch lg:self-auto -mr-[24px] pr-[24px] lg:mr-0 lg:pr-0 flex flex-col gap-[16px] lg:gap-[20px] w-auto max-h-[196px] lg:max-h-none lg:w-[500px] lg:flex-1 min-h-0 overflow-y-auto">
                {displayRates.map((r) => (
                  <div key={r.currencyCode} className="flex items-center gap-[8px] lg:gap-[30px] min-h-[37px] lg:min-h-0 py-[4px] lg:py-[5px] shrink-0">
                    {flagMap[r.currencyCode] ? (
                      <img
                        src={flagMap[r.currencyCode]}
                        alt={r.currencyCode}
                        className="size-[13px] lg:size-[45px] rounded-full border-[0.5px] border-gray1 shrink-0"
                      />
                    ) : (
                      <span className="size-[13px] lg:size-[40px] rounded-full bg-gray1 text-gray6 text-[0px] lg:text-[12px] font-medium flex items-center justify-center shrink-0">
                        {r.currencyCode}
                      </span>
                    )}
                    <div className="flex flex-1 min-w-0 lg:flex-none items-center lg:w-[384px] lg:shrink-0">
                      <span className="text-[13px] lg:text-[20px] font-medium text-black flex-1 min-w-0 truncate mr-[5px] lg:flex-none lg:w-[130px] lg:shrink-0 lg:mr-[30px] lg:overflow-visible whitespace-nowrap">{r.currencyName}</span>
                      <span className="text-[13px] lg:text-[20px] text-black lg:w-[80px] text-right shrink-0 mr-[5px] lg:mr-[10px] whitespace-nowrap">{r.dealBaseRate}</span>
                      <span className={`flex items-center gap-[4px] lg:gap-[5px] text-[13px] lg:text-[20px] font-medium shrink-0 ml-auto ${r.dir === "up" ? "text-[#b91f1f]" : "text-[#1f4eb9]"}`}>
                        <img src={r.dir === "up" ? exchangeUp : exchangeDown} alt={r.dir} className="size-[13px] lg:size-[24px]" />
                        <span className="w-[36px] lg:w-[45px] text-right shrink-0">{r.diff.toFixed(2)}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[689px] w-full lg:w-[930px] shrink-0 box-border py-[19px] lg:py-[80px] px-[24px] lg:px-[70px] flex flex-col gap-[16px] lg:gap-[70px]">
          <div className="flex flex-col gap-[16px] lg:gap-[40px]">
            <div className="relative text-[16px] lg:text-[26px] text-black">
              <span>송금내역</span>
              <Link
                to="/remit"
                className="absolute top-1/2 right-0 -translate-y-1/2 bg-[#00a08a] text-white rounded-[6px] lg:rounded-[7px] h-[32px] lg:h-[50px] w-[90px] lg:w-[140px] box-border p-[8px] lg:p-[10px] flex items-center justify-center text-[13px] lg:text-[20px] font-medium"
              >
                송금하기
              </Link>
            </div>

            <div className="flex items-center gap-[12px] lg:gap-[10px]">
              {remitHistoryTabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`w-full h-[35px] lg:w-[118px] lg:h-[48px] flex items-center justify-center rounded-[18px] lg:rounded-[23px] text-[13px] lg:text-[20px] border ${
                    tab === t ? "bg-[#00c4a6] text-white border-[#00c4a6]" : "border-gray3 text-black"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="thin-scrollbar self-stretch lg:self-auto -mr-[24px] pr-[24px] lg:mr-0 lg:pr-0 flex flex-col gap-[13px] lg:gap-[25px] w-auto lg:w-[820px] flex-1 min-h-0 overflow-y-auto">
            {filteredHistory.length === 0 ? (
              <p className="text-[13px] lg:text-[20px] text-gray5 py-[12px] lg:py-[15px]">해당 조건의 송금내역이 없어요</p>
            ) : (
              filteredHistory.map((h) => (
                <div
                  key={h.name + h.date}
                  className="w-full lg:w-[790px] min-h-[80px] lg:min-h-[100px] lg:h-[140px] border-b border-gray2 box-border flex flex-col justify-center gap-[6px] lg:gap-[8px] pb-[13px] lg:pb-[25px] shrink-0"
                >
                  <span className="text-[13px] lg:text-[20px] text-gray5">{h.date}</span>
                  <div className="flex flex-col lg:flex-row items-start justify-between gap-[3px] lg:gap-[20px] text-[16px] lg:text-[26px] text-black">
                    <span className="shrink-0">{h.name}・{h.bank}</span>
                    <span className="shrink-0 font-semibold text-right">₩ {h.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    {h.note ? (
                      <span className="text-[12px] lg:text-[16px] text-gray6">ㄴ 반려 사유: {h.note}</span>
                    ) : <span />}
                    <span className={`text-[13px] lg:text-[22px] ${statusColor[h.status]}`}>{h.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
