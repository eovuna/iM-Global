import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { remitPurposes, remitAmountFallbackRates, fallbackUsdKrw } from "../../data/mockData";
import { useExchangeRates } from "../../hooks/useExchangeRates";
import { getRemitFee } from "../../data/RemitStandard";
import dropdownDown from "../../assets/icon/dropdown_down.png";
import dropdownUp from "../../assets/icon/dropdown_up.png";
import arrowDown from "../../assets/icon/arrow_down.png";

export default function RemitAmount() {
  const location = useLocation();
  const navigate = useNavigate();
  const { country, recipient } = location.state || {};
  const { rates } = useExchangeRates();

  const [purpose, setPurpose] = useState("용돈·생활비");
  const [amount, setAmount] = useState(0);
  const [purposeOpen, setPurposeOpen] = useState(false);

  useEffect(() => {
    if (!country || !recipient) navigate("/remit");
  }, [country, recipient, navigate]);

  if (!country || !recipient) return null;

  const liveRate = rates.find((r) => r.currencyCode === country.code)?.dealBaseRate;
  const rateToKrw = liveRate || remitAmountFallbackRates[country.code] || null;
  const received = rateToKrw ? Math.round(amount / rateToKrw) : null;
  const isUnder5M = amount < 5000000;

  const usdRate = rates.find((r) => r.currencyCode === "USD")?.dealBaseRate || fallbackUsdKrw;
  const amountUsd = amount / usdRate;
  const fee = getRemitFee(amountUsd);

  return (
    <PageLayout title="해외송금">
      <div className="flex h-[689px] items-center gap-[70px] w-[1620px] pl-[40px]">
        <div className="bg-white border-[0.8px] border-gray4 rounded-[23px] h-[689px] w-[600px] shrink-0 box-border px-[70px] py-[80px] flex flex-col">
          <div className="flex flex-col w-full">
            <p className="text-[26px] text-black mb-[37px]">얼마를 보내시나요?</p>
            <div className="flex flex-col gap-[10px] w-[458px] mb-[30px]">
              <p className="text-[22px] font-normal text-black">송금 목적</p>
              <div className="relative w-full">
                <button
                  type="button"
                  onClick={() => setPurposeOpen(!purposeOpen)}
                  className="w-full border border-gray3 rounded-[8px] h-[66px] box-border px-[30px] flex items-center justify-between gap-[20px] text-[22px] text-black"
                >
                  <span>{purpose}</span>
                  <img src={purposeOpen ? dropdownUp : dropdownDown} alt="" className="pointer-events-none size-[24px]" />
                </button>

                {purposeOpen && (
                  <div className="thin-scrollbar absolute top-[calc(100%+10px)] left-0 w-full max-h-[280px] bg-white border border-gray3 rounded-[8px] shadow-[0px_2px_16px_rgba(0,0,0,0.08)] box-border overflow-y-auto overflow-x-hidden pt-[20px] pb-[20px] pl-[30px] pr-[10px] flex flex-col gap-[10px] z-10">
                    {remitPurposes.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setPurpose(p);
                          setPurposeOpen(false);
                        }}
                        className="text-left text-[20px] text-black shrink-0 whitespace-nowrap -mx-[10px] px-[10px] hover:font-medium hover:text-green3"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-[10px] w-[458px] mb-[30px]">
              <p className="text-[22px] font-normal text-black">보내는 금액</p>
              <div className="border border-gray3 rounded-[8px] px-[30px] py-[20px] flex items-center justify-between gap-[30px]">
                <input
                  value={amount.toLocaleString()}
                  onChange={(e) => setAmount(Number(e.target.value.replace(/\D/g, "")) || 0)}
                  className={`outline-none text-[22px] font-medium flex-1 text-right ${
                    amount > 0 ? "text-black" : "text-gray6"
                  }`}
                />
                <span className="text-[20px] text-black">KRW</span>
              </div>
            </div>
            <img src={arrowDown} alt="↓" className="w-[458px] h-[24px] object-contain mb-[35px]" />
            <div className="flex flex-col gap-[15px] w-[458px]">
              <div className="flex items-center justify-between gap-[20px] text-[20px] text-black">
                <span className="w-[150px]">적용환율</span>
                <span>
                  {rateToKrw ? (
                    <>1{country.code} = {rateToKrw.toLocaleString()} KRW</>
                  ) : (
                    "환율 정보 없음"
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between gap-[20px] text-[20px] text-black">
                <span>받는 금액</span>
                <span className="font-semibold">
                  {received !== null ? `${received.toLocaleString()} ${country.code}` : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-[20px] text-[20px] text-black">
                <span className="w-[164px]">송금 수수료</span>
                <span>₩ {fee.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col h-[689px] items-end justify-between w-[950px] shrink-0">
          <div className="bg-white border-[0.8px] border-gray4 rounded-[23px] h-[590px] w-[950px] box-border px-[70px] py-[80px] flex flex-col gap-[30px]">
            <p className="text-[26px] text-black">필요서류를 제출해주세요</p>
            <div className="flex flex-col gap-[20px] w-full">
              <p className="text-[22px] font-normal text-black">금액 구간별 필요서류 안내</p>
              <div className="flex flex-col gap-[12px] w-full text-black">
                <div className={`border border-gray3 rounded-[8px] px-[30px] py-[14px] flex flex-col gap-[8px] ${isUnder5M ? "bg-gray1" : "bg-white"}`}>
                  <p className="text-[20px] font-medium">건당 500만원 미만</p>
                  <p className="text-[18px]">서류 제출 불필요</p>
                </div>
                <div className={`border border-gray3 rounded-[8px] px-[30px] py-[14px] flex flex-col gap-[8px] ${!isUnder5M ? "bg-gray1" : "bg-white"}`}>
                  <p className="text-[20px] font-medium">건당 500만원 이상</p>
                  <p className="text-[18px]">송금 목적 증빙서류 (근로계약서, 급여명세서 등)</p>
                </div>
                <div className="border border-gray3 rounded-[8px] px-[30px] py-[14px] flex flex-col gap-[8px]">
                  <p className="text-[20px] font-medium">연간 누계 한도 초과</p>
                  <p className="text-[18px]">추가 신고서류 (관할 기관 안내 확인 필요)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-[40px] items-center">
            <button
              onClick={() => navigate("/remit", { state: { country, recipient } })}
              className="bg-white border border-gray4 rounded-[23px] h-[70px] w-[180px] text-[26px] text-black"
            >
              이전
            </button>
            <button
              disabled={amount <= 0}
              onClick={() => navigate("/remit/check", { state: { country, recipient, purpose, amount, fee } })}
              className={`rounded-[23px] h-[70px] w-[180px] text-[26px] text-white ${amount > 0 ? "bg-black" : "bg-[#d9d9d9]"}`}
            >
              다음
            </button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
