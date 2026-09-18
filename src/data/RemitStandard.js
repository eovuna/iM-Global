const remitFeeTiers = [
  { maxUsd: 500, fee: 2500 },
  { maxUsd: 2000, fee: 5000 },
  { maxUsd: 5000, fee: 7500 },
  { maxUsd: 20000, fee: 10000 },
  { maxUsd: Infinity, fee: 12500 },
];

export function getRemitFee(amountUsd) {
  const tier = remitFeeTiers.find((t) => amountUsd <= t.maxUsd);
  return tier ? tier.fee : remitFeeTiers[remitFeeTiers.length - 1].fee;
}
