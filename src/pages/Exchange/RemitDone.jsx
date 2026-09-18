import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { remitHistory, remitFallbackRates } from "../../data/mockData";

export default function RemitDone() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  useEffect(() => {
    if (!state) navigate("/remit");
  }, [state, navigate]);

  const { country, recipient, amount, fee, completedAt } = state || {};
  const rateToKrw = country ? remitFallbackRates[country.code] || 1 : 1;
  const received = amount ? Math.round(amount / rateToKrw) : 0;
  const pad = (n) => String(n).padStart(2, "0");
  const completedDate = completedAt ? new Date(completedAt) : null;
  const timeStr = completedDate
    ? `${completedDate.getFullYear()}.${pad(completedDate.getMonth() + 1)}.${pad(completedDate.getDate())} ${pad(
        completedDate.getHours()
      )}:${pad(completedDate.getMinutes())}:${pad(completedDate.getSeconds())}`
    : "";
  const dateStr = completedDate
    ? `${completedDate.getFullYear()}.${pad(completedDate.getMonth() + 1)}.${pad(completedDate.getDate())}`
    : "";

  useEffect(() => {
    if (!completedAt || !recipient) return;
    const alreadyAdded = remitHistory.some(
      (h) => h.date === dateStr && h.name === recipient.name && h.amount === amount
    );
    if (!alreadyAdded) {
      remitHistory.unshift({ date: dateStr, name: recipient.name, bank: recipient.bank, amount, status: "처리중" });
    }
  }, [completedAt, dateStr, recipient, amount]);

  if (!state) return null;

  return (
    <PageLayout title="해외송금">
      <div className="flex h-[689px] items-center w-[1620px] pl-[40px]">
        <div className="flex flex-col h-[689px] justify-between w-[1620px] shrink-0">
          <div className="w-full bg-white border-[0.8px] border-gray4 rounded-[23px] box-border flex items-center justify-between gap-[20px] py-[80px] pl-[250px] pr-[200px] text-center text-[26px] text-black">
            <div className="flex flex-col items-center w-[229px]">
              <div className="size-[100px] rounded-full bg-[#dff7f3] flex items-center justify-center text-[40px] text-[#00a08a] mb-[40px]">
                ✓
              </div>
              <div className="w-fit whitespace-nowrap mb-[15px]">해외송금 신청이 완료됐어요</div>
              <div className="w-fit whitespace-nowrap text-[24px] text-gray7 text-left">{timeStr}</div>
            </div>
            <div className="flex flex-col items-start justify-center gap-[10px] w-[530px] h-[350px] text-left text-[24px]">
              {[
                ["받는 분", recipient.name],
                ["받는 은행", recipient.bank],
                ["보내는 금액", `₩ ${amount.toLocaleString()}`],
                ["받는 금액", `${received.toLocaleString()} ${country.code}`],
                ["수수료", `${fee.toLocaleString()} 원`],
                ["처리 상태", "처리중"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="self-stretch h-[50px] border-b border-gray2 box-border flex items-center justify-between gap-[20px] text-black"
                >
                  <div>{k}</div>
                  <div className={k === "처리 상태" ? "text-[#00a08a]" : ""}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-[40px] items-center self-end">
            <button
              onClick={() => navigate("/exchange", { state: { historyTab: "처리중" } })}
              className="bg-white border border-gray4 rounded-[23px] h-[70px] w-[180px] text-[26px] text-black"
            >
              송금내역
            </button>
            <button
              onClick={() => navigate("/exchange", { state: { historyTab: "전체" } })}
              className="bg-black rounded-[23px] h-[70px] w-[180px] text-[26px] text-white"
            >
              확인
            </button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
