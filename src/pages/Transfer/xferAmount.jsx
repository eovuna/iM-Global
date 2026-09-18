import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import PasswordModal from "../../components/PasswordModal";
import { currentUser, withdrawableAmount } from "../../data/mockData";
import { getAccountFormat } from "../../data/ko_bank";
import { formatAccountNumber } from "../../utils/accountNumber";

export default function XferAmount() {
  const location = useLocation();
  const navigate = useNavigate();
  const { fromAccount, recipient } = location.state || {};

  const [amount, setAmount] = useState(0);
  const [insufficientError, setInsufficientError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const fee = 0;

  useEffect(() => {
    if (!recipient) navigate("/transfer");
  }, [recipient, navigate]);

  useEffect(() => {
    if (!insufficientError) return;
    const timer = setTimeout(() => setInsufficientError(false), 5000);
    return () => clearTimeout(timer);
  }, [insufficientError]);

  if (!recipient) return null;

  const formattedAccountNo =
    formatAccountNumber(recipient.accountNo, getAccountFormat(recipient.bank)) || recipient.accountNo;

  const applyAmount = (next) => {
    if (next > withdrawableAmount) {
      setAmount(0);
      setInsufficientError(true);
    } else {
      setAmount(next);
      setInsufficientError(false);
    }
  };

  const addAmount = (v) => applyAmount(amount + v);

  return (
    <PageLayout title="이체">
      <div className="flex h-[689px] items-center gap-[70px] w-[1620px] pl-[40px]">
        <div className="bg-white border-[0.8px] border-gray4 rounded-[23px] h-[689px] w-[880px] shrink-0 box-border py-[80px] px-[70px] flex flex-col">
          <div className="flex flex-col gap-[100px] w-[739px]">
            <div className="flex items-end justify-between gap-[20px] text-[26px] text-black">
              <div>
                <p>받는 분</p>
                <p className="text-[24px] font-medium mt-[10px]">
                  {recipient.name} ({recipient.bank} {formattedAccountNo})
                </p>
              </div>
              <button
                onClick={() => navigate("/transfer", { state: { fromAccount, recipient } })}
                className="text-[24px] underline text-gray6 transition hover:text-black"
              >
                변경
              </button>
            </div>
            <div className="flex flex-col gap-[45px] items-center w-full">
              <div className="flex flex-col gap-[25px] items-center text-center w-[467px]">
                <input
                  value={amount > 0 ? amount.toLocaleString() : ""}
                  onChange={(e) => applyAmount(Number(e.target.value.replace(/\D/g, "")) || 0)}
                  placeholder="얼마를 보낼까요?"
                  className="text-[50px] font-medium text-center outline-none w-full whitespace-nowrap text-black placeholder:text-gray6"
                />
                {insufficientError ? (
                  <p className="text-[22px] text-[#b91f1f]">잔액부족</p>
                ) : (
                  <p className="text-[22px] text-black">출금가능금액 100,000원</p>
                )}
              </div>
              <div className="flex gap-[15px] items-center">
                <button onClick={() => addAmount(10000)} className="border border-gray3 rounded-[23px] h-[40px] w-[95px] text-[18px] text-black">+ 1만</button>
                <button onClick={() => addAmount(50000)} className="border border-gray3 rounded-[23px] h-[40px] w-[95px] text-[18px] text-black">+5만</button>
                <button onClick={() => addAmount(100000)} className="border border-gray3 rounded-[23px] h-[40px] w-[95px] text-[18px] text-black">+10만</button>
                <button onClick={() => applyAmount(100000)} className="border border-gray3 rounded-[23px] h-[40px] w-[95px] text-[18px] text-black">전액</button>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-[20px] text-[24px] text-black w-[739px] mt-auto">
            <p>수수료</p>
            <p>{fee.toLocaleString()} 원</p>
          </div>
        </div>

        <div className="flex flex-col h-[689px] shrink-0 items-end justify-between gap-[20px]">
          <div className="bg-white border-[0.8px] border-gray4 rounded-[23px] h-[550px] w-[670px] box-border py-[80px] px-[70px] flex flex-col justify-between text-black">
            <p className="text-[26px]">이체 내용을 확인해주세요</p>
            <div className="flex flex-col gap-[5px] text-[24px] w-[530px]">
              {[
                ["받는 분", recipient.name],
                ["받는계좌", `${recipient.bank} ${formattedAccountNo}`],
                ["보낸 분", currentUser.name],
                ["출금계좌", fromAccount.name],
                ["수수료", `${fee.toLocaleString()} 원`],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-gray2 h-[50px] flex items-center justify-between">
                  <span>{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-[40px] items-center">
            <button
              onClick={() => navigate("/transfer", { state: { fromAccount, recipient } })}
              className="border border-gray4 rounded-[23px] h-[70px] w-[180px] text-[26px] text-black"
            >
              이전
            </button>
            <button
              disabled={amount <= 0}
              onClick={() => setShowPassword(true)}
              className={`rounded-[23px] h-[70px] w-[180px] text-[26px] text-white ${
                amount > 0 ? "bg-black" : "bg-[#d9d9d9]"
              }`}
            >
              확인
            </button>
          </div>
        </div>
      </div>

      {showPassword && (
        <PasswordModal
          confirmLabel="이체하기"
          onCancel={() => setShowPassword(false)}
          onConfirm={() =>
            navigate("/transfer/done", {
              state: { fromAccount, recipient, amount, fee, completedAt: new Date().toISOString() },
            })
          }
        />
      )}
    </PageLayout>
  );
}
