import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import PasswordModal from "../../components/PasswordModal";
import { remitFallbackRates } from "../../data/mockData";
import dancingDdockdi from "../../assets/character/dancing_ddockdi.mp4";

export default function RemitCheck() {
  const location = useLocation();
  const navigate = useNavigate();
  const { country, recipient, purpose, amount, fee } = location.state || {};
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!country || !recipient) navigate("/remit");
  }, [country, recipient, navigate]);

  if (!country || !recipient) return null;

  const rateToKrw = remitFallbackRates[country.code] || 1;
  const received = Math.round(amount / rateToKrw);

  return (
    <PageLayout title="해외송금">
      <div className="flex h-[689px] items-center gap-[70px] w-[1620px] pl-[40px]">
        <div className="bg-white border-[0.8px] border-gray4 rounded-[23px] h-[689px] w-[1000px] shrink-0 box-border py-[80px] px-[70px] flex flex-col gap-[50px]">
          <p className="text-[26px] text-black">송금 내용을 확인해주세요</p>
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
                className="border-b border-gray3 box-border flex items-center justify-between gap-[20px] py-[16px] px-[50px] text-[24px] text-black"
              >
                <span>{k}</span>
                <span className={k === "받는 금액" ? "font-medium" : ""}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col h-[689px] items-end justify-between w-[550px] shrink-0">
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
          <div className="flex gap-[40px] items-center">
            <button onClick={() => navigate("/remit/amount", { state: { country, recipient, purpose, amount, fee } })} className="bg-white border border-gray4 rounded-[23px] h-[70px] w-[180px] text-[26px] text-black">
              이전
            </button>
            <button
              disabled={amount <= 0}
              onClick={() => setShowPassword(true)}
              className={`rounded-[23px] h-[70px] w-[180px] text-[26px] text-white ${amount > 0 ? "bg-black" : "bg-[#d9d9d9]"}`}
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
              state: { country, recipient, amount, fee, completedAt: new Date().toISOString() },
            })
          }
        />
      )}
    </PageLayout>
  );
}
