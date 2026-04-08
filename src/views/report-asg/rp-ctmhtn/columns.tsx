import { typeDecimal } from "@src/utility/Utils"
import { ColumnsTable } from "es-grid-template"

export const headerColumns: any = [
  {
    field: 'sectorName',
    fieldOriginal: 'sectorName',
    headerText: "Sector",
    width: 250,
    maxWidth: 300,
    minWidth: 180,
    type: 'string'
  },
  {
    field: 'currencyCode',
    fieldOriginal: 'currencyCode',
    headerText: "Currency",
    width: 120,
    maxWidth: 200,
    minWidth: 50,
    type: 'string'
  }
]

export const headerColumns2: ColumnsTable = [
  {
    field: 'total',
    headerText: "sum",
    children: [
      {
        field: 'totalAmount',
        editType: 'numeric',
        type: 'number',
        format: {
          decimalScale: typeDecimal('overseaMoney')
        },
        headerText: 'totalAmount',
        allowFiltering: false,
        sorter: false,
        width: 200,
        minWidth: 250,
        maxWidth: 150,
        textAlign: 'right'
      },
      {
        field: 'totalAmountQd',
        editType: 'numeric',
        type: 'number',
        format: {
          decimalScale: typeDecimal('exchangeMoney')
        },
        headerText: 'totalAmountExchange',
        headerTooltip: 'Tổng tiền quy đổi',
        allowFiltering: false,
        sorter: false,
        width: 200,
        minWidth: 250,
        maxWidth: 150,
        textAlign: 'right'
      },
      {
        field: 'totalRate',
        editType: 'numeric',
        type: 'number',
        format: {
          decimalScale: typeDecimal('rate')
        },
        headerText: 'Ratio',
        allowFiltering: false,
        sorter: false,
        width: 120,
        minWidth: 200,
        maxWidth: 80,
        textAlign: 'right'
      }
    ],
    width: 200,
    maxWidth: 350,
    minWidth: 150
  }
]

export const headerColumns2Export: ColumnsTable = [
  {
    field: 'totalAmount',
    editType: 'numeric',
    type: 'number',
    format: {
      decimalScale: typeDecimal('overseaMoney')
    },
    headerText: 'totalAmount',
    allowFiltering: false,
    sorter: false,
    width: 200,
    minWidth: 250,
    maxWidth: 150,
    textAlign: 'right'
  },
  {
    field: 'totalAmountQd',
    editType: 'numeric',
    type: 'number',
    format: {
      decimalScale: typeDecimal('exchangeMoney')
    },
    headerText: 'totalAmountExchange',
    headerTooltip: 'Tổng tiền quy đổi',
    allowFiltering: false,
    sorter: false,
    width: 200,
    minWidth: 250,
    maxWidth: 150,
    textAlign: 'right'
  },
  {
    field: 'totalRate',
    editType: 'numeric',
    type: 'number',
    format: {
      decimalScale: typeDecimal('rate')
    },
    headerText: 'Ratio',
    allowFiltering: false,
    sorter: false,
    width: 120,
    minWidth: 200,
    maxWidth: 80,
    textAlign: 'right'
  }
]