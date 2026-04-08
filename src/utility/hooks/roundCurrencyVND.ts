
export const roundCurrencyVND = (currencyCode?: string, d?: number) => {
  return currencyCode === 'VND' ? Math.round(d ?? 0) : (d ?? 0)
}
