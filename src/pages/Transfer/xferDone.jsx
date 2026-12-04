import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { currentUser } from "../../data/mockData";
import { getAccountFormat } from "../../data/ko_bank";
import { formatAccountNumber } from "../../utils/accountNumber";

export default function XferDone() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  useEffect(() => {
    if (!state) navigate("/transfer");
  }, [state, navigate]);

  if (!state) return null;

  const { fromAccount, recipient, amount, fee, completedAt } = state;
  const pad = (n) => String(n).padStart(2, "0");
  const completedDate = completedAt ? new Date(completedAt) : null;
  const timeStr = completedDate
    ? `${completedDate.getFullYear()}.${pad(completedDate.getMonth() + 1)}.${pad(completedDate.getDate())} ${pad(
        completedDate.getHours()
      )}:${pad(completedDate.getMinutes())}:${pad(completedDate.getSeconds())}`
    : "";
  const formattedAccountNo =
    formatAccountNumber(recipient.accountNo, getAccountFormat(recipient.bank)) || recipient.accountNo;

  return (
    <PageLayout title="이체">
      <div className="flex flex-col lg:flex-row h-auto lg:h-[689px] lg:items-center w-full lg:w-[1620px] lg:pl-[40px]">
        <div className="flex flex-col gap-[16px] w-full lg:gap-0 lg:h-[689px] lg:justify-between lg:w-[1620px]">
          <div className="w-full bg-white border-[0.8px] border-[#bdbdbd] rounded-[18px] lg:rounded-[23px] box-border flex flex-col lg:flex-row items-center lg:justify-between gap-[24px] lg:gap-[20px] py-[32px] px-[24px] lg:py-[80px] lg:pl-[250px] lg:pr-[200px] text-center text-[16px] lg:text-[26px] text-black">
            <div className="flex flex-col items-center w-[183px] lg:w-[229px]">
              <div className="size-[58px] lg:size-[100px] rounded-full bg-[#dff7f3] flex items-center justify-center text-[21px] lg:text-[40px] text-[#00a08a] mb-[19px] lg:mb-[40px]">
                ✓
              </div>
              <div className="self-stretch mb-[12px] lg:mb-[15px]">이체가 완료됐어요</div>
              <div className="w-fit whitespace-nowrap text-[14px] lg:text-[24px] text-[#747474] text-left">{timeStr}</div>
            </div>
            <div className="flex flex-col items-start gap-[8px] lg:gap-[10px] w-full lg:w-[530px] h-auto lg:h-[410px] text-left text-[14px] lg:text-[24px]">
              {[
                ["받는 분", recipient.name],
                ["받는계좌", `${recipient.bank} ${formattedAccountNo}`],
                ["보낸 분", currentUser.name],
                ["출금계좌", fromAccount.name],
                ["이체금액", `${amount.toLocaleString()} 원`],
                ["수수료", `${fee.toLocaleString()} 원`],
                ["이체 후 잔액", "50,000 원"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="self-stretch min-h-[40px] lg:min-h-[50px] lg:h-[50px] border-b last:border-b-0 lg:last:border-b border-[#e2e2e2] box-border flex items-center justify-between gap-[16px] lg:gap-[20px]"
                >
                  <div className="shrink-0">{k}</div>
                  <div className="text-right">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex w-full gap-[10px] lg:w-auto lg:gap-[40px] items-center self-end">
            <button onClick={() => navigate("/transfer")} className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] w-full h-[45px] lg:h-[70px] lg:w-[180px] text-[16px] lg:text-[26px] text-black">
              계속 이체
            </button>
            <button onClick={() => navigate("/account")} className="bg-black text-white rounded-[18px] lg:rounded-[23px] w-full h-[45px] lg:h-[70px] lg:w-[180px] text-[16px] lg:text-[26px]">
              확인
            </button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
