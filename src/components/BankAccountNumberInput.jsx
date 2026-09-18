import { useRef } from "react";
import { getAccountFormat } from "../data/ko_bank";
import {
  stripToDigits,
  totalDigits,
  formatAccountNumber,
  digitCountBefore,
  indexAfterDigitCount,
} from "../utils/accountNumber";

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

  const handleKeyDown = (e) => {
    if (e.key !== "Backspace") return;
    const el = e.target;
    if (el.selectionStart !== el.selectionEnd) return;
    const cursor = el.selectionStart;
    if (cursor > 0 && displayValue[cursor - 1] === "-") {
      e.preventDefault();
      const digitsBeforeHyphen = digitCountBefore(displayValue, cursor - 1);
      const rawDigits = stripToDigits(displayValue);
      const nextRaw = rawDigits.slice(0, digitsBeforeHyphen - 1) + rawDigits.slice(digitsBeforeHyphen);
      commit(nextRaw, digitsBeforeHyphen - 1);
    }
  };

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
