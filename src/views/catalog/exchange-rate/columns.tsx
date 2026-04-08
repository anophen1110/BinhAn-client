import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate, statusTemplate } from '@src/utility/Common'
import { Fragment } from 'react'

const formatNumberWithCommas = (number: any) => {
  if (number === null || isNaN(number)) {
    return ''
  }
  const numStr = number.toString()
  const decimalIndex = numStr.indexOf('.')
  let integerPart = decimalIndex === -1 ? numStr : numStr.slice(0, decimalIndex)
  const decimalPart = decimalIndex === -1 ? '' : numStr.slice(decimalIndex)
  integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return integerPart + decimalPart
}
const exchangeRateTemplate = (props: any) => {
  
  return (
    <Fragment>
      {formatNumberWithCommas(props[props.column?.field])}
    </Fragment>
  )
}
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'fromCurrency',
    headerText: "Original currency",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'toCurrency',
    headerText: "Currency exchange",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'calculation',
    headerText: "calculation",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },

  {
    isPrimaryKey: true,
    field: 'rate',
    headerText: "ExchangeRate",
    textAlign: 'right',
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate,
    type: 'number',
    typeFilter: 'Number',
    template: exchangeRateTemplate
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 110,
    headerTemplate,
    hideOperator: true,
    allowFiltering: true,
    typeFilter: "Checkbox",
    template: statusTemplate
  }
]