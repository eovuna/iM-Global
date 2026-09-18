import { useContext } from "react";
import { createPortal } from "react-dom";
import { usePinVerification } from "../hooks/usePinVerification";
import { ScaleContext } from "../context/ScaleContext";

export default function PasswordModal({ onCancel, onConfirm, confirmLabel = "이체하기" }) {
  const { value, status, setDigits } = usePinVerification(onConfirm);
  const scale = useContext(ScaleContext);

  // 화면 전체를 덮는 오버레이라서, 뷰포트 스케일링 래퍼(transform 적용) 밖으로
  // portal을 태워 실제 브라우저 뷰포트 기준으로 위치가 잡히게 한다. 오버레이
  // 자체는 스케일 안 걸린 실제 화면을 그대로 덮어야 하니 놔두고, 안쪽 카드만
  // 같은 scale로 축소해서 나머지 화면과 비율이 맞게 한다.
  return createPortal(
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div
        className="bg-white border-[0.8px] border-gray4 rounded-[23px] p-[100px] flex flex-col items-center w-[814px] h-[575px] box-border"
        style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}
      >
        <div className="flex flex-col items-center gap-[20px] mb-[50px]">
          <p className="text-[26px] text-black">간편비밀번호 6자리를 입력하세요</p>
          <div className="h-[24px]">
            {status === "success" && (
              <p className="text-[18px] text-[#00a08a]">비밀번호가 일치합니다</p>
            )}
            {status === "error" && (
              <p className="text-[18px] text-[#b91f1f]">비밀번호가 일치하지 않습니다</p>
            )}
          </div>
        </div>
        <div className="flex gap-[15px] mb-[100px]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`size-[60px] rounded-full border ${
                i < value.length ? "bg-black border-black" : "border-[#d9d9d9]"
              }`}
            />
          ))}

          {/* 실제 키보드 입력을 받는 숨김 input - 사용자가 직접 타이핑 */}
          <input
            type="tel"
            inputMode="numeric"
            maxLength={6}
            value={value}
            onChange={(e) => setDigits(e.target.value)}
            className="w-0 h-0 opacity-0"
            autoFocus
          />
        </div>

        <div className="flex items-center justify-center gap-[130px]">
          <button
            onClick={onCancel}
            className="border-[0.8px] border-gray4 rounded-[23px] h-[70px] w-[200px] text-[26px] text-black"
          >
            취소
          </button>
          <button
            disabled={status !== "success"}
            className={`rounded-[23px] h-[70px] w-[200px] text-[26px] ${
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
