import { useContext } from "react";
import { createPortal } from "react-dom";
import { usePinVerification } from "../hooks/usePinVerification";
import { ScaleContext } from "../context/ScaleContext";

export default function PasswordModal({ onCancel, onConfirm, confirmLabel = "이체하기" }) {
  const { value, status, setDigits } = usePinVerification(onConfirm);
  const scale = useContext(ScaleContext);

  return createPortal(
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div
        className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] px-[29px] pt-[38px] pb-[19px] w-[calc(100%-40px)] max-w-[384px] lg:max-w-none lg:p-[100px] flex flex-col items-center lg:w-[814px] lg:h-[575px] box-border"
        style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}
      >
        <div className="relative flex flex-col items-center mb-[44px] lg:static lg:gap-[20px] lg:mb-[50px]">
          <p className="text-[16px] lg:text-[26px] text-black">간편비밀번호 6자리를 입력하세요</p>
          <div className="absolute top-full mt-[12px] whitespace-nowrap lg:static lg:mt-0 lg:h-[24px]">
            {status === "success" && (
              <p className="text-[12px] lg:text-[18px] text-[#00a08a]">비밀번호가 일치합니다</p>
            )}
            {status === "error" && (
              <p className="text-[12px] lg:text-[18px] text-[#b91f1f]">비밀번호가 일치하지 않습니다</p>
            )}
          </div>
        </div>
        <div className="relative flex gap-[6px] mb-[44px] lg:static lg:gap-[15px] lg:mb-[100px]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`size-[26px] lg:size-[60px] rounded-full border ${
                i < value.length ? "bg-black border-black" : "border-[#d9d9d9]"
              }`}
            />
          ))}

          <input
            type="tel"
            inputMode="numeric"
            maxLength={6}
            value={value}
            onChange={(e) => setDigits(e.target.value)}
            className="absolute lg:static w-0 h-0 opacity-0"
            autoFocus
          />
        </div>

        <div className="flex items-center justify-center w-full gap-[10px] lg:w-auto lg:gap-[130px]">
          <button
            onClick={onCancel}
            className="border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] w-[100px] h-[36px] lg:h-[70px] lg:w-[200px] text-[14px] lg:text-[26px] text-black"
          >
            취소
          </button>
          <button
            disabled={status !== "success"}
            className={`rounded-[18px] lg:rounded-[23px] w-[100px] h-[36px] lg:h-[70px] lg:w-[200px] text-[14px] lg:text-[26px] ${
              status === "success" ? "bg-black text-white" : "bg-[#d9d9d9] text-white"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
