import { useEffect, useState } from "react";
import { demoUserPin } from "../data/mockData";

export function usePinVerification(onSuccess) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("idle");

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
    if (status === "error") return;
    setValue(raw.replace(/\D/g, "").slice(0, 6));
  };

  return { value, status, setDigits };
}
