export function stripToDigits(value) {
  return (value || "").replace(/\D/g, "");
}

export function totalDigits(groups) {
  return groups.reduce((sum, n) => sum + n, 0);
}

export function formatAccountNumber(rawValue, groups) {
  if (!groups) return stripToDigits(rawValue);
  const digits = stripToDigits(rawValue).slice(0, totalDigits(groups));
  const parts = [];
  let idx = 0;
  for (const size of groups) {
    if (idx >= digits.length) break;
    parts.push(digits.slice(idx, idx + size));
    idx += size;
  }
  return parts.join("-");
}

export function digitCountBefore(str, index) {
  let count = 0;
  for (let i = 0; i < index && i < str.length; i++) {
    if (/\d/.test(str[i])) count++;
  }
  return count;
}

export function indexAfterDigitCount(str, digitCount) {
  if (digitCount <= 0) return 0;
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (/\d/.test(str[i])) {
      count++;
      if (count === digitCount) return i + 1;
    }
  }
  return str.length;
}
