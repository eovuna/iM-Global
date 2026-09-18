// 계좌번호 자동 하이픈 포맷팅에 쓰이는 순수 함수 모음.

export function stripToDigits(value) {
  return (value || "").replace(/\D/g, "");
}

export function totalDigits(groups) {
  return groups.reduce((sum, n) => sum + n, 0);
}

// raw 숫자 문자열을 그룹 단위 배열에 맞춰 "123-45-678901-2" 형태로 변환한다.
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

// 포맷된 문자열에서 index 앞에 등장한 숫자(digit) 개수를 센다.
export function digitCountBefore(str, index) {
  let count = 0;
  for (let i = 0; i < index && i < str.length; i++) {
    if (/\d/.test(str[i])) count++;
  }
  return count;
}

// 포맷된 문자열에서 앞에서부터 digitCount번째 숫자 바로 뒤의 커서 위치를 찾는다.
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
