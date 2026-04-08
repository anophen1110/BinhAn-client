import { TFunction } from 'i18next'

export { default as CardLayout } from './card-layout'
// export { default as ChartColumnLayout } from './chart-column-layout'
export { default as ChartMultiColumnLayout } from './chart-multi-column-layout'
// export { default as ChartBarLayout } from './chart-bar-layout'
// export { default as ChartPieLayout } from './chart-pie-layout'
export { default as ChartLineLayout } from './chart-line-layout'
// export { default as CardCount } from './card-count'
// export { default as CardMulti } from './card-multi'
// export { default as ChartTreeMapLayout } from './chart-tree-map-layout'
export { default as ChartBarMultiLayout } from './chart-bar-multi-layout'
// export { default as CardValuePurchase } from './card-value-purchase'
// export { default as TablePOMaxPayment } from './table-po-max-payment'

const _year = (new Date).getFullYear() ?? 0
export const getListYear = () => {
  return Array.from({ length: 30 }, (value, index) => _year - index).map((a: any) => ({ value: a, label: a }))
}

const currentYear = new Date().getFullYear()
const currentMonth = new Date().getMonth() + 1

export const getListMonth = (
  selectedYear: number,
  t: TFunction
) => {
  const maxMonth =
    selectedYear === currentYear ? currentMonth : 12

  return Array.from({ length: maxMonth }, (_, index) => maxMonth - index)
    .map((m) => ({
      value: m,
      label: `${t('Month')} ${m}`
    }))
}
