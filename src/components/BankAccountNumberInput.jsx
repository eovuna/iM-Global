import { useRef } from "react";
import { getAccountFormat } from "../data/ko_bank";
import {
  stripToDigits,
  totalDigits,
  formatAccountNumber,
  digitCountBefore,
  indexAfterDigitCount,
} from "../utils/accountNumber";

// 은행별 계좌번호 자동 하이픈 입력 컴포넌트.
// value/onChange는 하이픈이 제거된 순수 숫자(raw)를 기준으로 동작하고,
// 화면에 보이는 하이픈 포맷은 bank에 매핑된 그룹 단위로 내부에서 계산해 렌더링한다.
export default function BankAccountNumberInput({
  bank,
  value,
  onChange,
  placeholder = "계좌번호 입력",
  className = "",
  disabled = false,
}) {
  const inputRef = useRef(null);
  const groups = getAccountFormat(bank);
  const maxDigits = groups ? totalDigits(groups) : null;
  const displayValue = groups ? formatAccountNumber(value, groups) : stripToDigits(value);

  const commit = (nextRawDigits, desiredDigitCountAfterChange) => {
    const capped = maxDigits ? nextRawDigits.slice(0, maxDigits) : nextRawDigits;
    onChange(capped);

    const el = inputRef.current;
    if (el) {
      const nextDisplay = groups ? formatAccountNumber(capped, groups) : capped;
      const cursorAt = indexAfterDigitCount(nextDisplay, desiredDigitCountAfterChange);
      requestAnimationFrame(() => el.setSelectionRange(cursorAt, cursorAt));
    }
  };

  const handleChange = (e) => {
    const nativeValue = e.target.value;
    const cursor = e.target.selectionStart ?? nativeValue.length;
    const digitsBeforeCursor = digitCountBefore(nativeValue, cursor);
    commit(stripToDigits(nativeValue), digitsBeforeCursor);
  };

  // 하이픈 바로 뒤에서 백스페이스를 누르면 하이픈 앞 숫자까지 함께 지운다.
  const handleKeyDown = (e) => {
    if (e.key !== "Backspace") return;
    const el = e.target;
    if (el.selectionStart !== el.selectionEnd) return; // 범위 선택 중이면 기본 동작에 맡김
    const cursor = el.selectionStart;
    if (cursor > 0 && displayValue[cursor - 1] === "-") {
      e.preventDefault();
      const digitsBeforeHyphen = digitCountBefore(displayValue, cursor - 1);
      const rawDigits = stripToDigits(displayValue);
      const nextRaw = rawDigits.slice(0, digitsBeforeHyphen - 1) + rawDigits.slice(digitsBeforeHyphen);
      commit(nextRaw, digitsBeforeHyphen - 1);
    }
  };

  // 하이픈 포함/미포함 상관없이 붙여넣은 텍스트에서 숫자만 뽑아 재포맷한다.
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedDigits = stripToDigits(e.clipboardData.getData("text"));
    const el = e.target;
    const cursor = el.selectionStart ?? displayValue.length;
    const digitsBeforeCursor = digitCountBefore(displayValue, cursor);
    const currentRaw = stripToDigits(displayValue);
    const nextRaw =
      currentRaw.slice(0, digitsBeforeCursor) + pastedDigits + currentRaw.slice(digitsBeforeCursor);
    commit(nextRaw, digitsBeforeCursor + pastedDigits.length);
  };

  const isDisabled = disabled || !bank;

  return (
    <input
      ref={inputRef}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      value={displayValue}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      disabled={isDisabled}
      placeholder={bank ? placeholder : "은행을 먼저 선택하세요"}
      className={className}
    />
  );
}
