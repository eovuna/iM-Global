// 해외송금 모바일앱 수수료 기준 (USD 환산 금액 기준 구간별 정액 수수료)
const remitFeeTiers = [
  { maxUsd: 500, fee: 2500 },
  { maxUsd: 2000, fee: 5000 },
  { maxUsd: 5000, fee: 7500 },
  { maxUsd: 20000, fee: 10000 },
  { maxUsd: Infinity, fee: 12500 },
];

// 송금 금액(USD)에 해당하는 수수료를 반환
export function getRemitFee(amountUsd) {
  const tier = remitFeeTiers.find((t) => amountUsd <= t.maxUsd);
  return tier ? tier.fee : remitFeeTiers[remitFeeTiers.length - 1].fee;
}
