import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import PasswordModal from "../../components/PasswordModal";
import { useIsMobile } from "../../hooks/useIsMobile";
import dancingDdockdi from "../../assets/character/dancing_ddockdi.mp4";

export default function RemitCheck() {
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { country, recipient, purpose, amount, fee, rateToKrw } = location.state || {};
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!country || !recipient) navigate("/remit");
  }, [country, recipient, navigate]);

  if (!country || !recipient) return null;

  const received = Math.round(amount / (rateToKrw || 1));

  return (
    <PageLayout title="해외송금">
      <div className="flex flex-col lg:flex-row h-auto lg:h-[689px] lg:items-center gap-[16px] lg:gap-[70px] w-full lg:w-[1620px] lg:pl-[40px]">
        <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[689px] w-full lg:w-[1000px] shrink-0 box-border py-[19px] lg:py-[80px] px-[24px] lg:px-[70px] flex flex-col gap-[16px] lg:gap-[50px]">
          <p className="text-[16px] lg:text-[26px] text-black">송금 내용을 확인해주세요</p>
          <div className="flex flex-col w-full">
            {[
              ["받는 분", recipient.name],
              ["받는 은행", recipient.bank],
              ["송금 목적", purpose],
              ["보내는 금액", `₩ ${amount.toLocaleString()}`],
              ["받는 금액", `${received.toLocaleString()} ${country.code}`],
              ["수수료", `${fee.toLocaleString()} 원`],
            ].map(([k, v]) => (
              <div
                key={k}
                className="border-b last:border-b-0 lg:last:border-b border-gray3 box-border flex items-center justify-between gap-[16px] lg:gap-[20px] py-[13px] lg:py-[16px] px-[3px] lg:px-[50px] text-[14px] lg:text-[24px] text-black"
              >
                <span>{k}</span>
                <span className={k === "받는 금액" ? "font-medium" : ""}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col h-auto lg:h-[689px] gap-[16px] lg:gap-0 lg:items-end lg:justify-between w-full lg:w-[550px] shrink-0">
          {!isMobile && (
            <div className="flex-1 flex items-center justify-center w-full">
              <div className="w-[280px] h-[280px] overflow-hidden rounded-[23px] -translate-y-[15px]">
                <video
                  src={dancingDdockdi}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover scale-110"
                />
              </div>
            </div>
          )}
          <div className="flex w-full gap-[10px] lg:w-auto lg:gap-[40px] items-center">
            <button onClick={() => navigate("/remit/amount", { state: { country, recipient, purpose, amount, fee, rateToKrw } })} className="bg-white border border-gray4 rounded-[18px] lg:rounded-[23px] w-full h-[45px] lg:h-[70px] lg:w-[180px] text-[16px] lg:text-[26px] text-black">
              이전
            </button>
            <button
              disabled={amount <= 0}
              onClick={() => setShowPassword(true)}
              className={`rounded-[18px] lg:rounded-[23px] w-full h-[45px] lg:h-[70px] lg:w-[180px] text-[16px] lg:text-[26px] text-white ${amount > 0 ? "bg-black" : "bg-[#d9d9d9]"}`}
            >
              확인
            </button>
          </div>
        </div>
      </div>

      {showPassword && (
        <PasswordModal
          confirmLabel="송금하기"
          onCancel={() => setShowPassword(false)}
          onConfirm={() =>
            navigate("/remit/done", {
              state: { country, recipient, amount, fee, rateToKrw, completedAt: new Date().toISOString() },
            })
          }
        />
      )}
    </PageLayout>
  );
}
