import { useEffect, useState } from "react";
import { demoUserPin } from "../data/mockData";

export function usePinVerification(onSuccess) {
  const [value, setValue] = useState("");
  const status = value.length < 6 ? "idle" : value === demoUserPin ? "success" : "error";

  useEffect(() => {
    if (status === "success") {
      const t = setTimeout(() => onSuccess?.(), 600);
      return () => clearTimeout(t);
    }
    if (status === "error") {
      const t = setTimeout(() => setValue(""), 900);
      return () => clearTimeout(t);
    }
  }, [status, onSuccess]);

  const setDigits = (raw) => {
    if (status === "error") return;
    setValue(raw.replace(/\D/g, "").slice(0, 6));
  };

  return { value, status, setDigits };
}
