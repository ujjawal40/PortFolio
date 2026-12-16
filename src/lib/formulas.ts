// Formulas from the property-valuation write-up, implemented so the charts
// plot the exact functions the model uses. Logs are natural logs.

/** Eq. (5): weight for how long a ZIP has been in the index; 1.0 at 12 months, flat after 24. */
export function historyWeight(months: number): number {
  return Math.log(1 + Math.min(months, 24)) / Math.log(1 + 12);
}

/** Eq. (6): weight for transaction depth in the month, floored at 0.2. */
export function depthWeight(transactions: number): number {
  return Math.max(Math.log(1 + transactions) / 3, 0.2);
}

/** Eq. (7): combined reliability weight, capped at 1.0. */
export function reliabilityWeight(months: number, transactions: number): number {
  return Math.min(historyWeight(months) * depthWeight(transactions), 1);
}

/** Pinball (quantile) loss for quantile tau and residual u = y - y_hat. */
export function pinball(tau: number, u: number): number {
  return Math.max(tau * u, (tau - 1) * u);
}
