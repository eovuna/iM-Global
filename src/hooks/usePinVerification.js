import { useEffect, useState } from "react";
import { demoUserPin } from "../data/mockData";

/**
 * 간편비밀번호 6자리 입력 상태를 관리하는 훅.
 * - 6자리가 채워지면 자동으로 demoUserPin과 비교
 * - 일치: status = "success" (부모가 이 상태를 보고 onConfirm 실행)
 * - 불일치: status = "error" 잠깐 보여준 뒤 입력값 초기화
 */
export function usePinVerification(onSuccess) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("idle"); // idle | success | error

  useEffect(() => {
    if (value.length < 6) return;

    if (value === demoUserPin) {
      setStatus("success");
      const t = setTimeout(() => onSuccess?.(), 600);
      return () => clearTimeout(t);
    } else {
      setStatus("error");
      const t = setTimeout(() => {
        setValue("");
        setStatus("idle");
      }, 900);
      return () => clearTimeout(t);
    }
  }, [value]);

  const setDigits = (raw) => {
    if (status === "error") return; // 초기화 중에는 입력 무시
    setValue(raw.replace(/\D/g, "").slice(0, 6));
  };

  return { value, status, setDigits };
}
