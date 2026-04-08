import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { Badge, Button, Input } from 'reactstrap'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { connectString } from '@src/utility/context/map-object'
import { dateTemplate, dateTimeTemplate, numberExchangeMoneyTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberRatioTemplate, numberUnitpriceOverseaTemplate, widthColumnProduct } from "@src/utility/tableTemplate"
import { headerTemplate } from '@src/utility/Common'
import { IBeColumnTable } from "be-table-template"
import { filterIncludes, findItem, typeDecimal } from "@src/utility/Utils"
import { IColumnTable } from "react-table-edit"
import { t } from "i18next"
import { ISelectDefault } from "@src/domain/models"
import { columnsSelectTable_Code_CodeInternal, columnsSelectTable_Code_Name, columnsSelectTable_Key_Label, columnsSelectTable_Product } from '@src/utility/selectTable'
import { IFDataPurchaseOrderDetail } from "@src/domain/models/IPurchaseOrderDetail"
import * as Icon from 'becoxy-icons'
import { isNumberEmptyOrZero, isStringNullOrEmpty } from "@src/utility/hooks/isNullOrUndefined"
import { ColumnTable } from "es-grid-template"
import { loadOptionsVendor, loadSaleOrderSOCbx } from "../shared-modal/function/loadOption"
import { IFDataBinLocationLog } from "@src/domain/models/IBinLocationLog"
import { IFDataPOInvoice } from "@src/domain/models/IPOInvoice"
import { typePayment } from '@src/views/payment-invoice/columns'
import { BASE_URL_PIM_CDN } from "@src/domain/constants"

export const OrderApprovedStatus: ISelectDefault[] = [
  {
    value: 0,
    label: t('draft')
  },
  {
    value: 2,
    label: t('approved')
  },
  {
    value: 4,
    label: t('Closed')
  }
]


const filterOptions = { operator: 'contains', mode: 'Immediate' }


export const columnsDetail: IBeColumnTable[] = [
  // {
  //   width: 50,
  //   field: 'checkbox',
  //   fixedType: 'left'
  // },
  {
    field: '',
    headerText: 'STT',
    textAlign: 'center',
    headerTextAlign: 'center',
    template: (props: any) => {
      return (props.indexRow + 1)
    },
    fixedType: 'left',
    width: 50,
    minWidth: 50,
    maxWidth: 50
  },
  {
    field: 'productCodeNcc',
    headerText: "ProductCodeNCC",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 250,
    type: 'string',
    fixedType: 'left'
  },
  {
    field: 'productNameNcc',
    headerText: "ProductNameNCC",
    visible: true,
    width: 300,
    minWidth: 100,
    maxWidth: 350,
    type: 'string'
  },
  {
    field: 'productCode',
    headerText: "ProductCodeNB",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 250,
    type: 'string',
    fixedType: 'left'
  },
  {
    field: 'subUnitName',
    headerText: "Unit",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 300,
    type: 'string'
  },
  {
    field: 'subQuantity',
    headerText: "purchaseQuantity",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 120,
    minWidth: 100,
    maxWidth: 200,
    type: 'number',
    haveSum: true
  },
  {
    field: 'unitName',
    headerText: "UnitMainDes",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 300,
    type: 'string'
  },
  {
    field: 'quantity',
    headerText: "quantityExchange",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 120,
    minWidth: 100,
    maxWidth: 200,
    type: 'number',
    haveSum: true
  },
  {
    field: 'quantityActual',
    headerText: "Actual quantity of goods",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 120,
    minWidth: 100,
    maxWidth: 200,
    type: 'number',
    haveSum: true
  },
  {
    field: 'unitPrice',
    headerText: "UnitPrice",
    visible: true,
    textAlign: 'right',
    width: 120,
    minWidth: 100,
    maxWidth: 400,
    format: {
      decimalScale: typeDecimal('unitPriceOversea')
    },
    type: 'number'
  },
  {
    field: 'amount',
    type: 'number',
    headerText: "Into money",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('overseaMoney')
    },
    width: 130,
    minWidth: 100,
    maxWidth: 400,
    haveSum: true
  },
  {
    field: 'amountExchange',
    type: 'number',
    headerText: "Into money Qd",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('exchangeMoney')
    },
    width: 130,
    minWidth: 100,
    maxWidth: 400,
    haveSum: true
  },
  {
    field: 'tax',
    type: 'number',
    headerText: "VAT",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('exchangeMoney')
    },
    width: 130,
    minWidth: 100,
    maxWidth: 400
  },
  {
    field: 'expectedDate',
    headerText: "ReceiveDateExpected",
    visible: true,
    width: 120,
    minWidth: 80,
    maxWidth: 200,
    textAlign: 'center',
    type: 'date'
  },
  {
    field: 'sonumber',
    headerText: "SoNumber",
    visible: true,
    width: 140,
    minWidth: 80,
    maxWidth: 200,
    type: 'string'
  }
]


export const ColumnsInvoice: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'serial',
    headerText: "serialInvoice",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'number',
    headerText: "numberInvoice",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'date',
    headerText: "dateInvoice",
    visible: true,
    textAlign: 'Center',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: dateTimeTemplate
  },
  {
    isPrimaryKey: true,
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 250,
    maxWidth: 300,
    minWidth: 200,
    headerTemplate
  }
]

export const ColumnsOrderDetailIndex_Qd: IGridColumns[] = [
  {
    width: 50,
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    field: 'productCode',
    headerText: "productCode",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions,
    freeze: 'Left'
  },
  {
    field: 'productName',
    headerText: "productName",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 400,
    maxWidth: 400,
    minWidth: 400,
    headerTemplate,
    type: 'string',
    filter: filterOptions,
    freeze: 'Left'
  },
  {
    field: 'warehouseName',
    headerText: "warehouse",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 200,
    minWidth: 200,
    maxWidth: 200,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'stockQuantity',
    headerText: "stockQuantity",
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 120,
    headerTemplate,
    textAlign: 'Right',
    allowSorting: false,
    allowFiltering: false
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 120,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'quantity',
    headerText: "purchaseQuantity",
    visible: true,
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: numberQuantityTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'unitPrice',
    headerText: "purchaseUnitPrice",
    visible: true,
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: numberUnitpriceOverseaTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  { //thành tiền
    field: 'amount',
    editType: 'numeric',
    headerText: 'Into money',
    visible: true,
    textAlign: 'Right',
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  { //thành tiền
    field: 'amountQd',
    editType: 'numeric',
    headerText: 'Into money Qd',
    visible: true,
    textAlign: 'Right',
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    template: numberExchangeMoneyTemplate,
    type: 'number',
    typeFilter: 'Number',
    note: 'Qd'
  },
  {
    field: 'discountPercent',
    headerText: "percentDiscount",
    visible: true,
    width: 110,
    minWidth: 100,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: numberRatioTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'discountAmount',
    headerText: "amountDiscount",
    description: 'amountDiscountDes',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'discountAmountQd',
    headerText: "amountDiscountExchange",
    description: 'amountDiscountExchangeDes',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberExchangeMoneyTemplate,
    type: 'number',
    typeFilter: 'Number',
    note: 'Qd'
  },
  {
    field: 'discountAmountDistribution',
    headerText: "DiscountAmountDistribution",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'discountAmountDistributionQd',
    headerText: "DiscountAmountDistributionQd",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberExchangeMoneyTemplate,
    type: 'number',
    typeFilter: 'Number',
    note: 'Qd'
  },
  {
    field: 'totalDiscountAmount',
    headerText: "TotalAmountDiscount",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'totalDiscountAmountQd',
    headerText: "TotalAmountDiscountQd",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberExchangeMoneyTemplate,
    type: 'number',
    typeFilter: 'Number',
    note: 'Qd'
  },
  {
    field: 'amountNoTax',
    headerText: "amountNoTax",
    description: 'amountNoTaxDes',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'amountNoTaxQd',
    headerText: "amountNoTaxExchange",
    description: 'amountNoTaxDes',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberExchangeMoneyTemplate,
    type: 'number',
    typeFilter: 'Number',
    note: 'Qd'
  },
  {
    field: 'tax',
    headerText: "tax",
    visible: true,
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'amountTax',
    headerText: "amountTax",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'amountTaxQd',
    headerText: "amountTaxQd",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberExchangeMoneyTemplate,
    type: 'number',
    typeFilter: 'Number',
    note: 'Qd'
  },
  {
    field: 'totalAmount',
    headerText: "totalAmountTax",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    description: 'totalAmountTaxDes',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'totalAmountQd',
    headerText: "totalAmountTaxQd",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    description: 'totalAmountTaxDes',
    template: numberExchangeMoneyTemplate,
    type: 'number',
    typeFilter: 'Number',
    note: 'Qd'
  },
  {
    field: 'expectedDate',
    headerText: "expectedDate",
    visible: true,
    width: 180,
    minWidth: 180,
    maxWidth: 180,
    textAlign: 'Center',
    headerTemplate,
    template: dateTemplate,
    type: 'string',
    typeFilter: 'DateRange'
  },
  {
    field: 'purchaseRequestCode',
    headerText: "Purchase request",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'actualQuantityReturned',
    headerText: "quantityReturn",
    clipMode: 'EllipsisWithTooltip',
    textAlign: 'Right',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    template: numberQuantityTemplate,
    allowSorting: false,
    allowFiltering: false
  },
  {
    field: 'note',
    headerText: "Note",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 300,
    minWidth: 300,
    maxWidth: 400,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  }
]

export const ColumnsOrderDetailIndex: IGridColumns[] = [
  {
    width: 50,
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    field: 'productCode',
    headerText: "productCode",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions,
    freeze: 'Left'
  },

  {
    field: 'warehouseName',
    headerText: "warehouse",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 200,
    minWidth: 200,
    maxWidth: 200,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'stockQuantity',
    headerText: "stockQuantity",
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 120,
    headerTemplate,
    textAlign: 'Right',
    allowSorting: false,
    allowFiltering: false
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 120,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'quantity',
    headerText: "purchaseQuantity",
    visible: true,
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: numberQuantityTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'unitPrice',
    headerText: "purchaseUnitPrice",
    visible: true,
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    haveSum: false,
    textAlign: 'Right',
    template: numberUnitpriceOverseaTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  { //thành tiền
    field: 'amount',
    editType: 'numeric',
    headerText: 'Into money',
    visible: true,
    textAlign: 'Right',
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'discountPercent',
    headerText: "percentDiscount",
    visible: true,
    width: 110,
    minWidth: 100,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: numberRatioTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'discountAmount',
    headerText: "amountDiscount",
    description: 'amountDiscountDes',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'discountAmountDistribution',
    headerText: "DiscountAmountDistribution",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'totalDiscountAmount',
    headerText: "TotalAmountDiscount",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'amountNoTax',
    headerText: "amountNoTax",
    description: 'amountNoTaxDes',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'tax',
    headerText: "tax",
    visible: true,
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'amountTax',
    headerText: "amountTax",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'totalAmount',
    headerText: "totalAmountTax",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    description: 'totalAmountTaxDes',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'expectedDate',
    headerText: "expectedDate",
    visible: true,
    width: 180,
    minWidth: 180,
    maxWidth: 180,
    textAlign: 'Center',
    headerTemplate,
    template: dateTemplate,
    type: 'string',
    typeFilter: 'DateRange'
  },
  {
    field: 'purchaseRequestCode',
    headerText: "Purchase request",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'actualQuantityReturned',
    headerText: "quantityReturn",
    clipMode: 'EllipsisWithTooltip',
    textAlign: 'Right',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    template: numberQuantityTemplate,
    allowSorting: false,
    allowFiltering: false
  },
  {
    field: 'note',
    headerText: "Note",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 300,
    minWidth: 300,
    maxWidth: 400,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  }
]


export const columnSBPR: IGridColumns[] = [
  {
    field: 'code',
    headerText: "TicketNumber",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'requestDate',
    headerText: "requestDate",
    visible: true,
    textAlign: 'Center',
    width: 120,
    minWidth: 120,
    maxWidth: 120,
    headerTemplate,
    template: dateTemplate
  },
  {
    field: 'proposal',
    headerText: "RequestPurpose",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 300,
    minWidth: 300,
    maxWidth: 300,
    headerTemplate
  },
  {
    field: 'currencyCode',
    headerText: "Currency",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'quantityApproved',
    headerText: "TotalQuantityApproved",
    headerTemplate,
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    template: numberQuantityTemplate
  },
  {
    field: 'quantityPurchase',
    headerText: "purchaseQuantity",
    headerTemplate,
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    template: numberQuantityTemplate
  },
  {
    field: 'quantityRemaining',
    headerText: "Qty not yet create DMH",
    headerTemplate,
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    template: numberQuantityTemplate
  }
]

const statusPr: any = {
  1: 'primary',
  0: 'info'
}


const priorityLevelTemplate = (props: any) => {
  const { t } = useTranslation()
  return (
    <Badge className='text-capitalize' color={statusPr[props.priorityLevel]} pill>
      {props.priorityLevel === 0 ? t("Normal") : t("Urgent")}
    </Badge>
  )
}

export const columnSBPRDetail: IGridColumns[] = [
  {
    width: 50,
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    field: 'productName',
    headerText: "Product",
    visible: true,
    width: 300,
    minWidth: 200,
    maxWidth: 350,
    headerTemplate,
    template: (props: any) => `${props.productCode} - ${props.productName}`,
    clipMode: 'EllipsisWithTooltip',
    freeze: 'Left'
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 150,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    visible: true,
    width: 300,
    minWidth: 300,
    maxWidth: 400,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    field: 'quantityApproved',
    headerText: "QuantityApproved",
    visible: true,
    textAlign: 'right',
    width: 150,
    minWidth: 150,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate
  },
  {
    field: 'unitPrice',
    headerText: "UnitPriceExpected",
    visible: true,
    textAlign: 'right',
    width: 150,
    minWidth: 150,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'amount',
    headerText: "AmountExpected",
    visible: true,
    textAlign: 'right',
    width: 130,
    minWidth: 130,
    maxWidth: 180,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'deliveryDate',
    headerText: "DateNeed",
    visible: true,
    width: 140,
    textAlign: 'Center',
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: dateTemplate
  },
  {
    field: 'priorityLevel',
    headerText: "priorityLevel",
    visible: true,
    width: 140,
    textAlign: 'Center',
    clipMode: 'EllipsisWithTooltip',
    template: priorityLevelTemplate,
    headerTemplate
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 250,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    field: 'quantityRemaining',
    headerText: "Qty not yet create DMH",
    visible: true,
    textAlign: 'right',
    width: 150,
    minWidth: 150,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate
  },
  {
    field: 'quantityPurchase',
    headerText: "purchaseQuantity",
    visible: true,
    textAlign: 'right',
    width: 150,
    minWidth: 150,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate
  }
]

const templateError = (props: any) => {
  const { t } = useTranslation()

  const data = props[props.column.field]?.map((a: string) => connectString(t, a.split(' ')))

  return (
    <Fragment>
      <div style={{ color: 'red' }}>
        {data?.length === 0 ? '' : data.map((item: any, index: any) => (
          <div key={index}>{item}</div>
        ))}
      </div>
    </Fragment>
  )
}


export const headerColumnsExcel: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'row',
    headerText: "Row",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 60,
    headerTemplate,
    textAlign: 'center',
    freeze: 'Left'
  },
  {
    isPrimaryKey: true,
    field: 'errors',
    headerText: "Listerror",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 200,
    headerTemplate,
    template: templateError,
    freeze: 'Left'
  },
  {
    field: 'productCode',
    headerText: "productCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate

  },
  {
    field: 'productName',
    headerText: "productName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    headerTemplate

  },
  {
    field: 'warehouseName',
    headerText: "Warehouse",
    clipMode: "EllipsisWithTooltip",
    type: 'string',
    visible: true,
    width: 150,
    maxWidth: 200,
    minWidth: 100,
    headerTemplate,
    template: (props: any) => {
      return props?.warehouseName ?? ''
    }
  },
  {
    field: 'unitCode',
    headerText: "unitCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate

  },
  {
    field: 'unitName',
    headerText: "UnitName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate

  },
  {
    field: 'quantity',
    headerText: "purchaseQuantity",
    clipMode: "EllipsisWithTooltip",
    type: 'number',
    textAlign: 'Right',
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    field: 'unitPrice',
    headerText: "UnitPrice",
    clipMode: "EllipsisWithTooltip",
    type: 'number',
    textAlign: 'Right',
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate,
    template: numberUnitpriceOverseaTemplate

  },
  {
    field: 'discountPercent',
    headerText: "percentDiscount",
    clipMode: "EllipsisWithTooltip",
    textAlign: 'Right',
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    template: numberRatioTemplate
  },

  {
    isPrimaryKey: true,
    field: 'tax',
    headerText: "Tax",
    clipMode: "EllipsisWithTooltip",
    type: 'string',
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate
  },
  {
    field: 'expectedDate',
    editType: 'date',
    headerText: 'expectedDate',
    width: 170,
    minWidth: 170,
    maxWidth: 170,
    headerTemplate,
    template: dateTemplate
  },
  {
    field: 'note',
    headerText: "Note",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    headerTemplate
  }
]

export const columnPurchaseOrder = () => {
  const columnsPrint: IColumnTable[] = [
    {
      field: '',
      headerText: 'STT',
      textAlign: 'center',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      fixedType: 'left',
      width: 50,
      minWidth: 50,
      maxWidth: 50
    },
    {
      field: 'productCodeNcc',
      headerText: "ProductCodeNCC",
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250,
      fixedType: 'left'
    },
    {
      field: 'productNameNcc',
      headerText: "ProductNameNCC",
      visible: true,
      width: 300,
      minWidth: 100,
      maxWidth: 350
    },
    {
      field: 'productCode',
      headerText: "ProductCodeNB",
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'subUnitName',
      headerText: "Unit",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'subQuantity',
      headerText: "purchaseQuantity",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200,
      haveSum: true
    },
    {
      field: 'unitName',
      headerText: "UnitMainDes",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantity',
      headerText: "quantityExchange",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200,
      haveSum: true
    },
    {
      field: 'quantityActual',
      headerText: "Actual quantity of goods",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200,
      haveSum: true
    },
    {
      field: 'unitPrice',
      headerText: "UnitPrice",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'amount',
      headerText: "Into money",
      visible: true,
      textAlign: 'right',
      width: 130,
      minWidth: 100,
      maxWidth: 400,
      haveSum: true
    },
    {
      field: 'amountExchange',
      headerText: "Into money Qd",
      visible: true,
      textAlign: 'right',
      width: 130,
      minWidth: 100,
      maxWidth: 400,
      haveSum: true
    },
    {
      field: 'tax',
      headerText: "VAT",
      visible: true,
      textAlign: 'right',
      width: 130,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'expectedDate',
      headerText: "ReceiveDateExpected",
      visible: true,
      width: 120,
      minWidth: 80,
      maxWidth: 200,
      textAlign: 'center'
    },
    {
      field: 'sonumber',
      headerText: "SoNumber",
      visible: true,
      width: 140,
      minWidth: 80,
      maxWidth: 200
    }
  ]
  return columnsPrint
}

export const renderColumnsDetail = ({
  optionProduct, isUpdateDeliveryInformation, isUpdateMass, isUpdateImportTax, isUpdateUnitPrice, optionUnit, optionClassify,
  diffOrder, loadOptionProduct, getProductPagingApi, watch, optionTaxCategory,
  typeModal, windowSize, optionSoNumber, optionManufacturer
}: {
  optionClassify: any[],
  optionUnit: any[],
  optionProduct: any,
  isUpdateDeliveryInformation: boolean,
  isUpdateMass: boolean,
  isUpdateImportTax: boolean,
  isUpdateUnitPrice: boolean,
  diffOrder: boolean,
  loadOptionProduct: any,
  getProductPagingApi: any
  watch: any,
  optionTaxCategory: any
  typeModal: string,
  optionSector: any
  optionSoNumber: any
  optionManufacturer: any
  optionCustomer: any
  optionOrigin: any
  windowSize: any
  // optionInputPrice: any
}) => {
  const editEnable = !(isUpdateDeliveryInformation || isUpdateImportTax || isUpdateUnitPrice)
  const isAdd = typeModal === 'Add' || typeModal === 'Edit' || typeModal === 'Duplicate'
  //const isUpdateMass = typeModal === 'UpdateMass'
  const commandItems: any = [
    {
      id: 'ATTACHFILE',
      title: '',
      icon: <Icon.Paperclip fontSize={16} />,
      tooltip: "Đính kèm file ",
      template: (e: any) => {
        return (<div
          style={{ position: 'relative', display: 'inline-block', cursor: 'pointer', paddingRight: 20 }}
        >
          <Icon.Paperclip fontSize={15} />
          <span style={{ position: 'absolute', fontSize: 13 }}>{`(${e.file?.length ?? 0})`}</span>
        </div>)
      }
    },
    { id: 'EXPECTED_DELIVERY', title: '', icon: <Icon.Clock fontSize={16} />, tooltip: t("ExpectedDelivery") },
    { id: 'DELETE', title: '', visible: typeModal !== 'View', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }
  ]

  const noidia = watch('purchaseForm') === 0
  const headerColumns: ColumnTable<IFDataPurchaseOrderDetail>[] = [
    {
      field: '#',
      headerText: 'NO',
      textAlign: 'center',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'productCodeRequest',
      editType: 'text',
      headerText: 'ProductCodeRequest',
      fixedType: 'left',
      isClearable: true,
      editEnable: false,
      headerTooltip: t("ProductCodeRequest") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 450,
      visible: !isStringNullOrEmpty(watch('purchaseRequestCode'))
    },
    {
      field: 'productCode',
      editType: 'selectTable',
      headerText: 'ProductCodeOrder',
      fixedType: 'left',
      isClearable: true,
      editEnable: isAdd,
      editSelectSettings: {
        columns: columnsSelectTable_Product,
        options: optionProduct,
        inputKey: 'code',
        loadOptions: (a: any, b: any) => loadOptionProduct(a, b, getProductPagingApi, t),
        menuWidth: widthColumnProduct(windowSize),
        toolbarItems: [
          {
            template: <Button outline color="primary" onClick={() => window.open(`${BASE_URL_PIM_CDN}/product`)} >
              {t('add') as any}
            </Button >,
            align: 'left'
          }
        ]
      },
      headerTooltip: t("ProductCodeOrder") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 450
    },
    {
      field: 'productName',
      headerText: "ProductNameOrder",
      width: 300,
      minWidth: 250,
      maxWidth: 550,
      headerTooltip: t("ProductNameOrder") as string,
      fixedType: 'left'
    },
    {
      field: 'unitNameRequest',
      headerText: "UnitByPR",
      width: 170,
      minWidth: 100,
      maxWidth: 550,
      editEnable: false,
      visible: !isStringNullOrEmpty(watch('purchaseRequestCode'))
    },
    {
      field: 'unitCode',
      editType: 'selectTable',
      headerText: 'UnitPurchaseVendor',
      visible: true,
      isClearable: true,
      editSelectSettings: {
        options: optionUnit,
        columns: columnsSelectTable_Code_Name,
        menuWidth: 300,
        fieldLabel: 'name',
        inputKey: "name"
      },
      template: (props) => {
        return <>{props.rowData?.unitName ?? ''}</>
      },
      editEnable: isAdd && diffOrder,
      headerTooltip: t("UnitPurchaseVendor") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'manufacturerCode',
      editType: 'selectTable',
      editEnable: isAdd,
      isClearable: true,
      headerText: "Manufacturers",
      editSelectSettings: {
        options: optionManufacturer,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'code',
        inputKey: 'name',
        menuWidth: 500,
        loadOptions: (a: any, b: any) => b(filterIncludes(optionManufacturer ?? [], ['code', 'name', 'label', 'key'], a ?? ''))
      },
      template: (props) => props.rowData.manufacturerName,
      headerTooltip: t("Manufacturers") as string,
      width: 200,
      minWidth: 160,
      maxWidth: 300
    },
    {
      field: 'specificationCode',
      headerText: "Specification",
      editEnable: isAdd,
      width: 300,
      minWidth: 250,
      maxWidth: 550
    },
    {
      field: 'unitPriceTarget',
      editType: 'numeric',
      type: 'number',
      headerText: 'UnitPrice target',
      haveSum: true,
      width: 160,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      editEnable: isAdd,
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      },
      visible: !isStringNullOrEmpty(watch('purchaseRequestCode'))
    },
    {
      field: 'unitPrice',
      editType: 'numeric',
      type: 'number',
      headerText: 'UnitPricePurchase',
      haveSum: true,
      width: 160,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      editEnable: isAdd,
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      }
    },
    {
      field: 'quantityRequest',
      editType: 'numeric',
      type: 'number',
      headerText: 'QuantityPR',
      haveSum: true,
      width: 160,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      editEnable: false,
      format: {
        decimalScale: typeDecimal('quantity')
      },
      visible: !isStringNullOrEmpty(watch('purchaseRequestCode'))
    },
    {
      field: 'availableStockQuantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'AvailableStockQuantity',
      editEnable: false,
      isSummary: true,
      width: 170,
      minWidth: 110,
      maxWidth: 200,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      visible: !isStringNullOrEmpty(watch('purchaseRequestCode'))
    },
    {
      field: 'quantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'purchaseQuantity',
      haveSum: true,
      width: 160,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      editEnable: isAdd,
      headerTooltip: t("purchaseQuantity") as string,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'mass',
      editType: 'numeric',
      type: 'number',
      headerText: 'QuantityCalculationMoney',
      haveSum: true,
      width: 160,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      editEnable: isAdd || isUpdateMass,
      headerTooltip: t("QuantityCalculationMoney") as string,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    { //thành tiền
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('overseaMoney')
      },
      editEnable: false,
      headerText: 'Into money',
      textAlign: 'right',
      haveSum: true,
      headerTooltip: t("Into money") as string,
      width: 160,
      minWidth: 150,
      maxWidth: 200
    },
    { //thành tiền
      field: 'amountQd',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      headerText: 'Into money Qd',
      textAlign: 'right',
      haveSum: true,
      headerTooltip: t("Into money Qd") as string,
      width: 160,
      minWidth: 150,
      maxWidth: 200,
      visible: watch('currencyCode') !== 'VND'
    },
    {
      field: 'deliveryDate',
      type: 'date',
      editType: 'date',
      headerText: 'DeliveryDate',
      editEnable: isAdd,
      width: 170,
      minWidth: 150,
      maxWidth: 200
    },

    {
      field: 'soCode',
      editType: 'selectTable',
      editEnable: isAdd,
      isClearable: true,
      headerText: "OrderNumber/Project",
      editSelectSettings: {
        options: optionSoNumber ?? [],
        columns: columnsSelectTable_Code_CodeInternal,
        loadOptions: (a: any, b: any) => loadSaleOrderSOCbx(a, b),
        fieldKey: 'code',
        fieldLabel: 'code',
        inputKey: 'saleOrderCode',
        menuWidth: 500
      },
      template(args) {
        return args.rowData.saleOrderNumber
      },
      headerTooltip: t("OrderNumber/Project") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'subQuantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'quantityExchange',
      editEnable: false,
      visible: false,
      haveSum: true,
      format: {
        decimalScale: typeDecimal('quantity')
      },
      textAlign: 'right',
      headerTooltip: t("quantityExchange") as string,
      width: 150,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'subUnitCode',
      editType: 'select',
      headerText: 'MainUnit',
      editEnable: false,
      visible: false,
      isClearable: true,
      editSelectSettings: {
        options: optionUnit,
        columns: columnsSelectTable_Code_Name,
        menuWidth: 300,
        inputKey: "label"
      },
      template: (props) => {
        return <>{props.rowData?.subUnitName ?? ''}</>
      },
      headerTooltip: t("MainUnit") as string,
      width: 130,
      minWidth: 100,
      maxWidth: 150
    },
    {
      field: 'taxCategoryId',
      editType: 'select',
      headerText: 'VAT',
      editSelectSettings: {
        options: optionTaxCategory ?? [],
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 300
      },
      editEnable: isAdd || isUpdateImportTax,
      template: (props: any) => props.rowData?.tax,
      isClearable: true,
      width: 150,
      minWidth: 110,
      maxWidth: 200
    },
    { // tiền thuế
      field: 'amountTax',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      headerText: 'VATMoney',
      headerTooltip: t("VATMoney") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right',
      visible: noidia
    },
    { // tiền thuế
      field: 'amountTaxQd',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      haveSum: true,
      headerText: 'VATMoneyQd',
      headerTooltip: t("VATMoneyQd") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right',
      visible: watch('currencyCode') !== 'VND' && noidia
    },
    { //tổng tiền
      field: 'totalAmount',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('overseaMoney')
      },
      haveSum: true,
      headerText: 'TotalMoneyAfterVAT',
      headerTooltip: t("TotalMoneyAfterVAT") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right',
      visible: noidia
    },
    { //tổng tiền
      field: 'totalAmountQd',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      haveSum: true,
      headerText: 'TotalMoneyAfterVATQd',
      headerTooltip: t("TotalMoneyAfterVATQd") as string,
      width: 180,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right',
      visible: watch('currencyCode') !== 'VND' && noidia
    },
    { // % thuế nhập khẩu
      field: 'decimalField6',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      headerText: 'Import tax %',
      editEnable: isAdd || isUpdateImportTax,
      headerTooltip: t("Import tax %") as string,
      isSummary: false,
      width: 150,
      minWidth: 120,
      maxWidth: 200,
      textAlign: 'center',
      visible: !noidia
    },
    {
      field: 'classify',
      editType: 'select',
      editEnable: isAdd,
      isClearable: true,
      headerText: "Classify",
      editSelectSettings: {
        options: optionClassify,
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 200
      },
      template: (record) => optionClassify.find((a: any) => a.value === record.rowData.classify)?.label ?? '',
      width: 160,
      minWidth: 160,
      maxWidth: 300
    },
    {
      field: 'decimalField3',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('unitPriceExchange') : typeDecimal('unitPriceOversea')
      },
      editEnable: (watch('textField1') === 'TN' || isNumberEmptyOrZero(watch('decimalField10'))) && isAdd, //Loại phân bổ khác tự nhập || Tổng mua hàng trống
      headerText: "Purchase cost",
      visible: true,
      textAlign: 'right',
      width: 170,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'requestDate',
      type: 'date',
      editType: 'date',
      headerText: 'DateNeed',
      editEnable: isAdd,
      headerTooltip: t("DateNeed") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'expectedDate',
      type: 'date',
      editType: 'date',
      headerText: 'ReceiveDateExpected',
      editEnable: isAdd,
      headerTooltip: t("ReceiveDateExpected") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 200
    },

    {
      field: 'decimalField4',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      },
      editEnable: isAdd || isUpdateImportTax,
      headerText: "UnitPriceImport",
      haveSum: false,
      visible: true,
      textAlign: 'right',
      width: 160,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: isAdd,
      headerTooltip: t("Note") as string,
      width: 300
    },
    {
      field: 'command',
      headerText: 'Actions',
      visible: editEnable,
      textAlign: "center",
      fixedType: 'right',
      disable: editEnable,
      width: 120,
      commandItems,
      showInColumnChoose: false

    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsReceiptGoods = ({
  optionDeliveryCondition, optionVendor, optionPackingMethod,
  optionPort, optionShippingMethod, optionIp, typeModal
}: {
  optionDeliveryCondition: any,
  optionVendor: any,
  optionShippingMethod: any,
  optionPackingMethod: any
  optionPort: any
  typeModal: any
  optionIp: any[]
}) => {

  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]

  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'NO',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'code',
      type: 'string',
      editType: 'text',
      headerText: 'DeclarationNumber',
      editEnable: true,
      headerTooltip: t("DeclarationNumber") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 300,
      fixedType: 'left'
    },
    {
      field: 'date',
      headerText: "DeclarationDate",
      editType: 'date',
      type: 'date',
      visible: true,
      editEnable: true,
      headerTooltip: t("DeclarationDate") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250,
      fixedType: 'left'
    },
    {
      field: 'requestImportWarehouseCode',
      type: 'string',
      editType: 'text',
      headerText: 'NumberTicketRequestImportWarehouse',
      editEnable: false,
      headerTooltip: t("NumberTicketRequestImportWarehouse") as string,
      template: (props) => optionIp.filter(a => a?.columnText1 === props.rowData.code).map(a => a?.columnText1).join('; '),
      width: 250,
      minWidth: 120,
      maxWidth: 400
    },
    {
      field: 'deliveryCondition',
      editType: 'selectTable',
      headerText: 'Delivery conditions',
      editEnable: true,
      editSelectSettings: {
        options: optionDeliveryCondition,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        fieldLabel: 'label',
        inputKey: 'label',
        menuWidth: 400
      },
      template: (props) => findItem(optionDeliveryCondition, 'key', props.rowData?.deliveryCondition)?.label,
      isClearable: true,
      headerTooltip: t("Delivery conditions") as string,
      width: 200,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'shippingUnitCode',
      editType: 'selectTable',
      headerText: 'Shipping unit',
      editEnable: true,
      editSelectSettings: {
        options: optionVendor,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        inputKey: 'label',
        menuWidth: 400,
        loadOptions: (a, b) => {
          const l = filterIncludes(optionVendor ?? [], ['code', 'name', 'label', 'key'], a ?? '')
          return l.length > 0 ? b(l) : loadOptionsVendor(a, b)
        }
      },
      template: (props) => findItem(optionVendor, 'key', props.rowData?.shippingUnitCode)?.label,
      isClearable: true,
      headerTooltip: t("Shipping unit") as string,
      width: 300,
      minWidth: 120,
      maxWidth: 500
    },
    {//phương thức vận chuyển
      field: 'shippingMethod',
      editType: 'selectTable',
      headerText: 'shippingMethod',
      editEnable: true,
      editSelectSettings: {
        options: optionShippingMethod,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        fieldLabel: 'label',
        inputKey: 'label',
        menuWidth: 400
      },
      template: (props) => findItem(optionShippingMethod, 'key', props.rowData?.shippingMethod)?.label,
      isClearable: true,
      headerTooltip: t("shippingMethod") as string,
      width: 300,
      minWidth: 120,
      maxWidth: 500
    },
    {//phương thức vận chuyển
      field: 'packingMethod',
      editType: 'selectTable',
      headerText: 'packingMethod',
      editEnable: true,
      editSelectSettings: {
        options: optionPackingMethod,
        columns: columnsSelectTable_Key_Label,
        fieldKey: 'value',
        fieldLabel: 'label',
        inputKey: 'label',
        menuWidth: 400
      },
      template: (props) => findItem(optionPackingMethod, 'value', props.rowData?.packingMethod)?.label,
      isClearable: true,
      headerTooltip: t("packingMethod") as string,
      width: 200,
      minWidth: 120,
      maxWidth: 500
    },
    {//Cảng đi
      field: 'departurePortCode',
      editType: 'selectTable',
      headerText: 'Departure port',
      editEnable: true,
      editSelectSettings: {
        options: optionPort,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        inputKey: 'label',
        menuWidth: 400
      },
      template: (args) => {
        return findItem(optionPort, 'code', args.value)?.label
      },
      isClearable: true,
      headerTooltip: t("Departure port") as string,
      width: 200,
      minWidth: 120,
      maxWidth: 500
    },
    {//Cảng đến
      field: 'arrivalPortCode',
      editType: 'selectTable',
      headerText: 'Port of arrival',
      editEnable: true,
      editSelectSettings: {
        options: optionPort,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        inputKey: 'label',
        menuWidth: 400
      },
      template: (args) => {
        return findItem(optionPort, 'code', args.value)?.label
      },
      isClearable: true,
      headerTooltip: t("Port of arrival") as string,
      width: 200,
      minWidth: 120,
      maxWidth: 500
    },
    {
      field: 'etd',
      headerText: "ETD",
      editType: 'date',
      type: 'date',
      visible: true,
      editEnable: true,
      width: 120,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'eta',
      headerText: "ETA",
      editType: 'date',
      type: 'date',
      visible: true,
      editEnable: true,
      width: 120,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'atd',
      headerText: "ATD",
      editType: 'date',
      type: 'date',
      visible: true,
      editEnable: true,
      width: 120,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'ata',
      headerText: "ATA",
      editType: 'date',
      type: 'date',
      visible: true,
      editEnable: true,
      width: 120,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'billOfLadingNumber',
      editType: 'text',
      headerText: 'Bill of lading number',
      editEnable: true,
      headerTooltip: t("Bill of lading number") as string,
      width: 200,
      maxWidth: 120,
      minWidth: 250
    },
    {
      field: 'command',
      visible: !(typeModal === 'View' || typeModal === 'UpdateUnitPrice' || typeModal === 'UpdateImportTax' || typeModal === 'UpdatePurchaseCost'),
      textAlign: "center",
      fixedType: 'right',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsPurchaseCost = ({
  typePayment, optionCurrency, optionVendor, nhapKhau,
  optionTaxCategory, optionCustomsDeclarationNumber, typeModal
}: {
  typePayment: any,
  nhapKhau: any,
  optionCurrency: any,
  optionTaxCategory: any,
  optionCustomsDeclarationNumber: any
  optionVendor: any
  typeModal: any
}) => {

  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]

  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'boolField1',
      headerText: "IsIpCost",
      headerTooltip: t("IsImportCost") as string,
      textAlign: 'center',
      editType: 'checkbox',
      type: 'checkbox',
      allowFiltering: false,
      sorter: false,
      editEnable: true,
      width: 150,
      fixedType: 'left'
    },
    {
      field: 'costId',
      headerText: "Cost name",
      editType: 'selectTable',
      visible: true,
      editEnable: true,
      editSelectSettings: {
        options: typePayment,
        columns: columnsSelectTable_Code_Name,
        menuWidth: 500,
        fieldKey: 'id',
        fieldLabel: 'name',
        inputKey: 'name'
      },
      template: (row: any) => typePayment.find((a: any) => a.value === row.rowData.costId)?.label,
      headerTooltip: t("Cost") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 300,
      fixedType: 'left'
    },
    {
      field: 'amountCost',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('overseaMoney')
      },
      headerText: 'Cost amount',
      editEnable: true,
      headerTooltip: t("Cost amount") as string,
      width: 170,
      minWidth: 120,
      maxWidth: 200,
      textAlign: 'right',
      fixedType: 'left'
    },
    {
      field: 'currencyCode',
      headerText: "Currency",
      editType: 'selectTable',
      visible: nhapKhau,
      editEnable: true,
      editSelectSettings: {
        options: optionCurrency,
        columns: columnsSelectTable_Code_Name,
        menuWidth: 500,
        fieldLabel: 'label',
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      },
      headerTooltip: t("Currency") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'exchangeRate',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('rate')
      },
      headerText: 'exchangeRate',
      textAlign: 'right',
      editEnable: true,
      isSummary: false,
      visible: nhapKhau,
      headerTooltip: t("exchangeRate") as string,
      width: 150,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'amountCostQd',
      type: 'number',
      editType: 'numeric',
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      headerText: 'Cost amount Qd',
      editEnable: false,
      visible: nhapKhau,
      headerTooltip: t("Cost amount Qd") as string,
      width: 180,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'taxId',
      editType: 'select',
      headerText: 'VAT',
      editEnable: true,
      tooltipDescription: (row: any) => optionTaxCategory?.find((a: any) => a.value === row.taxId)?.label,
      editSelectSettings: {
        options: optionTaxCategory ?? [],
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 300

      },
      template: (row: any) => optionTaxCategory.find((a: any) => a.value === row.rowData.taxId)?.label,
      isClearable: true,
      width: 150,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'amountTax',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: nhapKhau ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      },
      headerText: 'AmountVAT',
      textAlign: 'right',
      editEnable: false,
      headerTooltip: t("AmountVAT") as string,
      width: 170,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'shippingUnitCode',
      editType: 'selectTable',
      headerText: 'Business/Shipping unit',
      visible: !nhapKhau,
      editEnable: true,
      editSelectSettings: {
        options: optionVendor,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        fieldLabel: 'label',
        inputKey: 'label',
        menuWidth: 500,
        loadOptions: (a, b) => {
          const l = filterIncludes(optionVendor ?? [], ['code', 'name', 'label', 'key'], a ?? '')
          return l.length > 0 ? b(l) : loadOptionsVendor(a, b)
        }
      },
      template: (row) => row.rowData.shippingUnitName,
      isClearable: true,
      headerTooltip: t("Business/Shipping unit") as string,
      width: 300,
      minWidth: 120,
      maxWidth: 500
    },
    {
      field: 'serviceProviderCode',
      editType: 'selectTable',
      headerText: 'ExportInvoice unit des',
      visible: !nhapKhau,
      editEnable: true,
      editSelectSettings: {
        options: optionVendor,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        fieldLabel: 'label',
        inputKey: 'label',
        menuWidth: 500,
        loadOptions: (a, b) => {
          const l = filterIncludes(optionVendor ?? [], ['code', 'name', 'label', 'key'], a ?? '')
          return l.length > 0 ? b(l) : loadOptionsVendor(a, b)
        }
      },
      template: (row) => row.rowData.serviceProviderName,
      isClearable: true,
      headerTooltip: t("ExportInvoice unit des") as string,
      width: 300,
      minWidth: 120,
      maxWidth: 500
    },
    {
      field: 'shippingDate',
      type: 'date',
      editType: 'date',
      headerText: 'ShippingDate',
      editEnable: true,
      visible: !nhapKhau,
      width: 180,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'customsDeclarationNumber',
      editType: 'select',
      headerText: 'CustomsDeclarationNumber',
      editEnable: true,
      visible: nhapKhau,
      editSelectSettings: {
        options: optionCustomsDeclarationNumber,
        fieldKey: 'code',
        fieldLabel: 'code',
        inputKey: 'code',
        menuWidth: 300
      },
      isClearable: true,
      headerTooltip: t("CustomsDeclarationNumber") as string,
      width: 200,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'billOfLadingNumber',
      type: 'string',
      editType: 'text',
      headerText: 'Bill of lading number',
      editEnable: false,
      visible: nhapKhau,
      headerTooltip: t("Bill of lading number") as string,
      width: 150,
      minWidth: 120,
      maxWidth: 250
    },
    {
      field: 'invoiceCode',
      headerText: "numberInvoice",
      editType: 'text',
      visible: true,
      editEnable: true,
      headerTooltip: t("numberInvoice") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'invoiceDate',
      headerText: "dateInvoice",
      editType: 'date',
      type: 'date',
      visible: true,
      editEnable: true,
      headerTooltip: t("dateInvoice") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'invoiceForm',
      headerText: "Invoice form",
      editType: 'text',
      visible: true,
      editEnable: true,
      headerTooltip: t("Invoice form") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'invoiceSymbol',
      headerText: "Invoice symbol",
      editType: 'text',
      visible: true,
      editEnable: true,
      headerTooltip: t("Invoice symbol") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'shippingUnitCode1',
      editType: 'selectTable',
      headerText: 'Business/Shipping unit',
      visible: nhapKhau,
      editEnable: true,
      editSelectSettings: {
        options: optionVendor,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        fieldLabel: 'label',
        inputKey: 'label',
        menuWidth: 500,
        loadOptions: (a, b) => {
          const l = filterIncludes(optionVendor ?? [], ['code', 'name', 'label', 'key'], a ?? '')
          return l.length > 0 ? b(l) : loadOptionsVendor(a, b)
        }
      },
      template: (row) => row.rowData.shippingUnitName,
      isClearable: true,
      headerTooltip: t("Business/Shipping unit") as string,
      width: 300,
      minWidth: 120,
      maxWidth: 500
    },
    {
      field: 'serviceProviderCode1',
      editType: 'selectTable',
      headerText: 'ExportInvoice unit des',
      visible: nhapKhau,
      editEnable: true,
      editSelectSettings: {
        options: optionVendor,
        columns: columnsSelectTable_Code_Name,
        fieldKey: 'key',
        fieldLabel: 'label',
        inputKey: 'label',
        menuWidth: 500,
        loadOptions: (a, b) => {
          const l = filterIncludes(optionVendor ?? [], ['code', 'name', 'label', 'key'], a ?? '')
          return l.length > 0 ? b(l) : loadOptionsVendor(a, b)
        }
      },
      template: (row) => row.rowData.serviceProviderName,
      isClearable: true,
      headerTooltip: t("ExportInvoice unit des") as string,
      width: 300,
      minWidth: 120,
      maxWidth: 500
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 300,
      maxWidth: 500,
      minWidth: 120
    },
    {
      field: 'command',
      visible: !(typeModal === 'View' || typeModal === 'UpdateUnitPrice' || typeModal === 'UpdateImportTax' || typeModal === 'UpdateDeliveryInformation'),
      textAlign: "center",
      fixedType: 'right',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      commandItems
    }
  ]
  return headerColumns
}

export const renderColumnProductItemList = ({
  watch
}: {
  watch: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<IFDataBinLocationLog>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    
    {
      field: 'poNumber',
      editType: 'text',
      headerText: 'ponumber',
      headerTooltip: t("ponumber") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'orderCode',
      editType: 'text',
      headerText: 'OrderNumber/Project',
      headerTooltip: t("OrderNumber/Project") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'purchaseRequestCode',
      editType: 'text',
      headerText: 'PurchaseRequestCode',
      headerTooltip: t("PurchaseRequestCode") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    
    {
      field: 'productCode',
      headerText: "ProductCodeOrder",
      headerTooltip: t("ProductCodeOrder") as string,
      width: 250,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'productName',
      headerText: "ProductNameOrder",
      headerTooltip: t("ProductNameOrder") as string,
      width: 300,
      minWidth: 250,
      maxWidth: 600
    },
    {
      field: 'unitName',
      headerText: 'dvt',
      headerTooltip: t("dvt") as string,
      width: 130,
      minWidth: 100,
      maxWidth: 150
    },
    {
      field: 'quantityPO',
      editType: 'numeric',
      type: 'number',
      headerText: 'QtyPO',
      textAlign: 'right',
      haveSum: true,
      headerTooltip: t("QtyPO") as string,
      width: 150,
      minWidth: 110,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'quantityRemaining',
      editType: 'numeric',
      type: 'number',
      headerText: 'RemainQty',
      textAlign: 'right',
      haveSum: true,
      headerTooltip: t("RemainQty") as string,
      width: 150,
      minWidth: 110,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'quantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'QtyRequest',
      editEnable: !watch('checkAll'),
      haveSum: true,
      headerTooltip: t("QtyRequest") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'mass',
      editType: 'numeric',
      type: 'number',
      headerText: 'QuantityCalculationMoney',
      editEnable: !watch('checkAll'),
      haveSum: true,
      headerTooltip: t("QuantityCalculationMoney") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'needDate',
      type: 'date',
      editType: 'select',
      headerText: 'NeedDate',
      editEnable: false,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'manufacturerName',
      headerText: "Manufacturer",
      editType: 'text',
      editEnable: false,
      width: 250,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'deliveryDate',
      type: 'date',
      editType: 'select',
      headerText: 'ExpectedDeliveryDate',
      editEnable: true,
      editSelectSettings: {
        options: (props) => props.expectedDelivery ?? [],
        menuWidth: 200,
        fieldKey: 'expectedDate',
        inputKey: 'value'
      },
      headerTooltip: t("ExpectedDeliveryDate") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'employeeNameRequest',
      headerText: "requestEmployeePurchase",
      editType: 'text',
      editEnable: false,
      width: 250,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'departmentNameRequest',
      headerText: "DepartmentRequestPurchase",
      editType: 'text',
      editEnable: false,
      width: 250,
      minWidth: 150,
      maxWidth: 600
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 500
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      fixedType: 'right',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnReturnOrder = ({

}: {

  }) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<IFDataPurchaseOrderDetail>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'productCodeNcc',
      headerText: "ProductCodeNCC",
      headerTooltip: t("ProductCodeNCC") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'productNameNcc',
      headerText: "ProductNameNCC",
      headerTooltip: t("ProductNameNCC") as string,
      width: 300,
      minWidth: 250,
      maxWidth: 600
    },
    {
      field: 'productCode',
      headerText: "ProductCodeNB",
      headerTooltip: t("ProductCodeNB") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'unitName',
      headerText: 'dvt',
      headerTooltip: t("dvt") as string,
      width: 130,
      minWidth: 100,
      maxWidth: 150
    },
    {
      field: 'quantityNg',
      editType: 'numeric',
      type: 'number',
      headerText: 'QuantityNG',
      textAlign: 'right',
      headerTooltip: t("QuantityNG") as string,
      width: 150,
      minWidth: 110,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'decimalField8',
      editType: 'numeric',
      type: 'number',
      headerText: 'TotalQuantityReturned',
      textAlign: 'right',
      headerTooltip: t("TotalQuantityReturned") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 250,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'decimalField7',
      editType: 'numeric',
      type: 'number',
      headerText: 'QuantityReturnThisTime',
      editEnable: true,
      headerTooltip: t("QuantityReturnThisTime") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'reason',
      editType: 'text',
      headerText: 'Reason',
      headerTooltip: t("Reason") as string,
      editEnable: true,
      width: 200,
      minWidth: 150,
      maxWidth: 500
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      fixedType: 'right',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsInvoice = ({

}: {

  }) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<IFDataPOInvoice>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'formNo',
      headerText: "FormNoInvoice",
      editType: 'text',
      visible: true,
      editEnable: true,
      headerTooltip: t("FormNoInvoice") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'serial',
      headerText: "Serial",
      editType: 'text',
      visible: true,
      editEnable: true,
      headerTooltip: t("Serial") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'number',
      headerText: "numberInvoice",
      editType: 'text',
      visible: true,
      editEnable: true,
      headerTooltip: t("numberInvoice") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'date',
      type: 'date',
      editType: 'date',
      headerText: 'dateInvoice',
      visible: true,
      editEnable: true,
      headerTooltip: t("dateInvoice") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 120,
      minWidth: 120
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      fixedType: 'right',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsPaymentPlan = ({
  typePayment, watch, isView
}: {
  typePayment: any
  watch: any
  isView: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'description',
      editEnable: true,
      headerTooltip: t("description") as string,
      width: 250,
      maxWidth: 600,
      minWidth: 120
    },
    {
      field: 'typePayment',
      headerText: "TypePayment",
      editType: 'select',
      visible: true,
      editEnable: true,
      editSelectSettings: {
        options: typePayment,
        menuWidth: 500,
        inputKey: 'label'
      },
      template: (row: any) => typePayment.find((a: any) => a.value === row.rowData.typePayment)?.label,
      headerTooltip: t("TypePayment") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'date',
      type: 'date',
      editType: 'date',
      headerText: 'ExpectedPaymentDate',
      editEnable: true,
      headerTooltip: t("ExpectedPaymentDate") as string,
      width: 120,
      minWidth: 120,
      maxWidth: 120
    },
    {
      field: 'percent',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      headerText: 'PaymentPercent',
      headerTooltip: t("PaymentPercent") as string,
      format: {
        decimalScale: typeDecimal('ratio')
      },
      width: 120,
      minWidth: 120,
      maxWidth: 120,
      textAlign: 'right'
    },
    {
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      headerText: 'PaymentValueOriginal',
      headerTooltip: t("PaymentValueOriginal") as string,
      format: {
        decimalScale: typeDecimal('overseaMoney')
      },
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    {
      field: 'amountQd',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      visible: watch('currencyCode') !== 'VND',
      headerText: 'Payment value Qd',
      headerTooltip: t("Payment value Qd") as string,
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    {
      field: 'command',
      visible: !isView,
      textAlign: "center",
      fixedType: 'right',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsPaid = ({
  optionStatus
}: {
  optionStatus: any
}) => {
  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'parentCode',
      headerText: "voucherNumber",
      editType: 'text',
      visible: true,
      headerTooltip: t("voucherNumber") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    // {
    //   field: 'referenceCode',
    //   headerText: "requestNumber",
    //   editType: 'text',
    //   visible: true,
    //   width: 150,
    //   minWidth: 150,
    //   maxWidth: 250,
    //   template: (props: any) => {
    //     return <u className='text-primary cursor-pointer' onClick={() => window.open(props.rowData.referenceLink, props.rowData.referenceId)}>
    //       {props.rowData.referenceCode}
    //     </u>
    //   }
    // },
    {
      field: 'type',
      headerText: "TypeTicket",
      editType: 'text',
      showTooltip: true,
      ellipsis: false,
      editEnable: false,
      visible: true,
      template: (row: any) => {
        return typePayment.find((a: any) => a.value === row.rowData.parentType)?.label
      },
      headerTooltip: t("TypeTicket") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'date',
      type: 'date',
      editType: 'datetime',
      headerText: 'voucherDate',
      editEnable: true,
      headerTooltip: t("voucherDate") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'paymentMethodName',
      headerText: "Payment method",
      editType: 'text',
      visible: true,
      headerTooltip: t("Payment method") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'accBankReceiveNumber',
      headerText: "AccReceive",
      editType: 'text',
      visible: true,
      headerTooltip: t("AccReceive") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'accBankReceiveName',
      headerText: "AccReceiveName",
      editType: 'text',
      visible: true,
      headerTooltip: t("AccReceiveName") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'bankShortName',
      headerText: "Bank",
      editType: 'text',
      visible: true,
      headerTooltip: t("Bank") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      headerText: 'AmountOfMoney',
      headerTooltip: t("AmountOfMoney") as string,
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'employeeName',
      headerText: "personInCharge",
      editType: 'text',
      template: (row: any) => {
        return row.rowData.employeeCode ? `${row.rowData.employeeCode} - ${row.rowData.employeeName}` : ''
      },
      visible: true,
      headerTooltip: t("personInCharge") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'status',
      headerText: "Status",
      editType: 'text',
      visible: true,
      template: (row: any) => optionStatus.find((a: any) => a.value === row.rowData.status)?.label ?? '',
      headerTooltip: t("Status") as string,
      width: 120,
      minWidth: 120,
      maxWidth: 120
    },
    {
      field: 'reason',
      editType: 'text',
      headerText: 'ReasonInOutMoney',
      editEnable: true,
      headerTooltip: t("ReasonInOutMoney") as string,
      width: 120,
      minWidth: 120
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsSidebarExpectedDate = ({
  typeModal
}: {
  typeModal: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'actualQuantityImported',
      headerText: "QtyImport",
      type: 'number',
      editType: 'numeric',
      visible: true,
      headerTooltip: t("QtyImport") as string,
      width: 110,
      minWidth: 100,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'quantityExpected',
      headerText: "QuantityExpected",
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      visible: true,
      headerTooltip: t("QuantityExpected") as string,
      width: 110,
      minWidth: 100,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'expectedDate',
      headerText: "expectedDate",
      type: 'date',
      editType: 'date',
      editEnable: true,
      visible: true,
      headerTooltip: t("expectedDate") as string,
      width: 180,
      minWidth: 180,
      maxWidth: 180,
      textAlign: 'center'
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      editEnable: true,
      visible: true,
      headerTooltip: t("Note") as string,
      width: 220,
      minWidth: 300,
      maxWidth: 200
    },
    {
      field: 'command',
      visible: !(typeModal === 'View'),
      textAlign: "center",
      fixedType: 'right',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}