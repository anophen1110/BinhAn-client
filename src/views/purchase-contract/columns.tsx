import { Fragment, useContext } from "react"
import { formatBytes, formatDateTime } from "@utils/Utils"
import { FileText, Image } from "becoxy-icons"
import { useTranslation } from 'react-i18next'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate } from "@utils/Common"
import { PurchaseContractContext } from './useContext'
import { isNullOrUndefined, isNumberEmptyOrZero, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { usePurchaseContract } from "./hooks"
import { dateTemplate, numberExchangeMoneyTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberRatioTemplate, numberUnitpriceOverseaTemplate } from "@src/utility/tableTemplate"
import { connectString } from '@src/utility/context/map-object'
import { IColumnTable } from "react-table-edit"
import { ColumnTable } from "es-grid-template"
import { getOption } from "@src/utility/stores/getOption"
import { Badge } from "reactstrap"
import { IFDataPurchaseContractDetail } from "@src/domain/models/IPurchaseContractDetail"
import { columnsSelectTable_Code_CodeInternal, columnsSelectTable_Code_Name, columnsSelectTable_Key_Label, columnsSelectTable_Manufacturers, columnsSelectTable_Product } from "@src/utility/selectTable"
import { t } from "i18next"
import { typeDecimal } from "@src/utility/Utils"
import * as Icon from 'becoxy-icons'
import { loadOptionsObject, loadSaleOrderSOCbx } from "../shared-modal/function/loadOption"

const statusObj: any = {
  3: 'light-danger',
  2: 'light-success',
  1: 'light-warning',
  0: 'light-secondary'
}

const statusTemplate = (props: any) => {
  const ApprovedStatus = getOption({ name: 'TRANG_THAI_DUYET' })
  return (
    <Badge className='text-capitalize' color={statusObj[props.status]}>
      {ApprovedStatus.find((a: any) => a.value === props.status)?.label}
    </Badge>
  )
}

const approvedTemplate = (props: any) => {
  const optionHinhThucMua = getOption({ name: 'HINH_THUC_MUA' })
  return (
    <>
      {optionHinhThucMua.find((a: any) => a.value === props.purchaseForm)?.label}
    </>
  )
}

const DateTimeTemplate = (props: any) => {
  return (
    <Fragment>
      {isNullOrUndefined(props[props.column.field]) ? '' : formatDateTime(props[props.column.field])}
    </Fragment>
  )
}

const renderFilePreview = (file: any) => {
  if (file.type.startsWith('image')) {
    return <Image fontSize={20} />
  } else {
    return <FileText fontSize={20} />
  }
}

const filterOptions = { operator: 'contains', mode: 'Immediate' }
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "contractNumber",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'vendor',
    headerText: "Vendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 250,
    headerTemplate,
    type: 'string',
    filter: filterOptions,
    template: (props:any) => props.vendorName 
  },
  {
    isPrimaryKey: true,
    field: 'contractTypeId',
    headerText: "contractType",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 200,
    maxWidth: 250,
    minWidth: 200,
    headerTemplate,
    type: 'string',
    typeFilter: 'Checkbox',
    hideOperator: true,
    template: (props: any) => props.contractTypeName
  },
  {
    isPrimaryKey: true,
    field: 'currencyCode',
    headerText: "Currency",
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'signDate',
    headerText: "signDate",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Center',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    headerTemplate,
    template: DateTimeTemplate
  },
  {
    isPrimaryKey: true,
    field: 'startDate',
    headerText: "startDate",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Center',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    headerTemplate,
    template: dateTemplate
  },
  {
    isPrimaryKey: true,
    field: 'endDate',
    headerText: "endDate",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Center',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    headerTemplate,
    template: dateTemplate
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Center',
    template: statusTemplate,
    typeFilter: 'Checkbox',
    type: 'string',
    hideOperator: true
  },
  {
    isPrimaryKey: false,
    field: 'totalAmount',
    headerText: "TotalContract",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    template: numberOverseaMoneyTemplate
  }
]

export const ColumnsOrder: IGridColumns[] = [

  {
    isPrimaryKey: true,
    field: 'orderNumber',
    headerText: "OrderNumber",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'date',
    headerText: "Date",
    visible: true,
    textAlign: 'Center',
    width: 180,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate,
    template: dateTemplate
  },
  {
    isPrimaryKey: true,
    field: 'status',
    headerText: "status",
    visible: true,
    textAlign: 'Center',
    width: 80,
    maxWidth: 200,
    minWidth: 160,
    headerTemplate,
    template: statusTemplate

  },
  {
    isPrimaryKey: true,
    field: 'ItemID',
    headerText: "ItemID",
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'Quantity',
    headerText: "Quantity",
    textAlign: 'Right',
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'CurrencyID',
    headerText: "CurrencyID",
    visible: true,
    width: 80,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'ExchangeRate',
    headerText: "ExchangeRate",
    textAlign: 'Right',
    visible: true,
    width: 110,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'Amount',
    headerText: "Amount",
    textAlign: 'Right',
    visible: true,
    width: 110,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'AmountExchange',
    headerText: "AmountExchange",
    textAlign: 'Right',
    visible: true,
    width: 110,
    headerTemplate
  }
]

export const headerColumnsAttachments = [
  {
    isPrimaryKey: true,
    field: 'icon',
    headerText: 'Icon',
    visible: true,
    width: '100',
    template: renderFilePreview
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: 'Tiêu đề',
    visible: true,
    width: '100'
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: 'Tên tệp',
    visible: true,
    width: '100'
  },
  {
    isPrimaryKey: true,
    field: 'size',
    headerText: 'Kính thước',
    visible: true,
    width: '100',
    template: formatBytes
  }
]
const styleCus = {
  width: '17px',
  height: '17px',
  display: 'flex',
  justifyContent: 'center',
  borderRadius: '10px',
  alignItems: 'center',
  marginLeft: '10px',
  cursor: 'pointer'
}
export const UPLTemplate = (props: any) => {
  const {
    setDataSet,
    handleModal
  } = useContext(PurchaseContractContext)
  return (
    <div>
      <div className="d-flex justify-content-end">
        <div>
          {numberQuantityTemplate(props)}
        </div>
        <div onClick={() => {
          setDataSet((old: any) => ({ ...old, inventory: { ...props } }))
          handleModal('inventory')
        }} color='light' style={styleCus} className='e-outline b-1'>
          i
        </div>
      </div>
    </div>

  )
}

export const ColumnsPaymentPlan: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'ExpectedDate',
    headerText: 'ExpectedDate',
    textAlign: 'Center',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'Type',
    headerText: 'Type',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'Status',
    headerText: 'Status',
    textAlign: 'Center',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'OrderID',
    headerText: 'OrderID',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'Percent',
    headerText: 'Percent',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'Amount',
    headerText: 'Amount',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'Note',
    headerText: 'Note',
    visible: true,
    width: '100',
    headerTemplate
  }
]

export const ColumnsAddendum = [
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: 'Name',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'customerID',
    headerText: 'CustomerID',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'signDate',
    headerText: 'SignDate',
    textAlign: 'Center',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'totalAmountNoVAT',
    headerText: 'TotalAmountNoVAT',
    visible: true,
    width: '100',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'status',
    headerText: 'status',
    textAlign: 'Center',
    visible: true,
    width: '100',
    headerTemplate
  }
]
const typeTemplate = (props: any) => {
  return (
    <Fragment>
      {props.column?.source.find((a: any) => a.value === props[props.column.field])?.label}
    </Fragment>
  )
}

export const ViewPOTemplate = (props: any) => {
  const {
    setDataModal
  } = useContext(PurchaseContractContext)
  const { getPOByContractDetailIdApi } = usePurchaseContract()
  const getData = () => {
    getPOByContractDetailIdApi(props.id)
      .unwrap()
      .then((rs: any) => {
        if (rs) {
          setTimeout(() => {
            setDataModal((old: any) => ({ ...old, listPO: rs ?? [] }))
            //setOpenModalView(!openModalView)
          }, 100)
        }
      })
      .catch()
  }
  return (
    <div>
      <div className="d-flex justify-content-center">
        <div onClick={() => {
          getData()
        }} color='light' style={styleCus} className='e-outline b-1'>
          i
        </div>
      </div>
    </div>

  )
}

const ColumnsOrderDetail: IGridColumns[] = [
  {
    field: 'productName',
    headerText: "Product",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 200,
    maxWidth: 180,
    minWidth: 300,
    headerTemplate
  },
  {
    field: 'stockQuantity',
    headerText: "stockQuantity",
    visible: true,
    width: 130,
    minWidth: 150,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: UPLTemplate
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 100,
    headerTemplate
  },
  {
    field: 'quantity',
    headerText: "quantity",
    visible: true,
    width: 110,
    minWidth: 100,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: numberQuantityTemplate
  },
  {
    field: 'unitPrice',
    headerText: "unitPrice",
    visible: true,
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'discountType',
    headerText: "discountType",
    visible: true,
    width: 110,
    minWidth: 100,
    maxWidth: 130,
    headerTemplate,
    description: 'discountTypeDes',
    template: typeTemplate
  },
  {
    field: 'discountPercent',
    headerText: "Discount",
    visible: true,
    width: 80,
    minWidth: 50,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right'
  },
  {
    field: 'discountAmount',
    headerText: "amountDiscount",
    description: 'amountDiscountDes',
    visible: true,
    width: 160,
    minWidth: 160,
    maxWidth: 160,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'amountNoTax',
    headerText: "amountNoTax",
    description: 'amountNoTaxDes',
    visible: true,
    width: 160,
    minWidth: 160,
    maxWidth: 160,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'tax',
    headerText: "tax",
    visible: true,
    width: 110,
    minWidth: 100,
    maxWidth: 130,
    headerTemplate
  },
  {
    field: 'amountTax',
    headerText: "amountTax",
    visible: true,
    width: 160,
    minWidth: 160,
    maxWidth: 160,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'totalAmount',
    headerText: "totalAmountTax",
    visible: true,
    width: 160,
    minWidth: 160,
    maxWidth: 160,
    headerTemplate,
    textAlign: 'Right',
    description: 'totalAmountTaxDes',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 250,
    minWidth: 300,
    maxWidth: 200,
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
    template: numberQuantityTemplate,
    show: 'View'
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
    template: numberQuantityTemplate,
    show: 'View'
  },
  {
    field: 'ponumber',
    headerText: "Purchase order",
    visible: true,
    textAlign: 'center',
    width: 120,
    minWidth: 120,
    maxWidth: 120,
    headerTemplate,
    template: ViewPOTemplate,
    show: 'View'
  }
]

export const ColumnsOrderDetailIndex: IGridColumns[] = [
  {
    width: 40,
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    field: 'productCode',
    headerText: "productCode",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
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
    freeze: 'Left',
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'stockQuantity',
    headerText: "stockQuantity",
    visible: true,
    width: 130,
    minWidth: 150,
    maxWidth: 130,
    headerTemplate,
    textAlign: 'Right',
    template: UPLTemplate,
    allowSorting: false,
    allowFiltering: false
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'quantity',
    headerText: "quantity",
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
    headerText: "unitPrice",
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
    width: 160,
    minWidth: 160,
    maxWidth: 160,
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
    width: 110,
    minWidth: 100,
    maxWidth: 130,
    headerTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'amountTax',
    headerText: "amountTax",
    visible: true,
    width: 160,
    minWidth: 160,
    maxWidth: 160,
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
    width: 160,
    minWidth: 160,
    maxWidth: 160,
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
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 250,
    minWidth: 300,
    maxWidth: 200,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'quantityRemaining',
    headerText: "Qty not yet create DMH",
    headerDescription: "Qty not yet create purchase order",
    visible: true,
    textAlign: 'right',
    width: 150,
    minWidth: 150,
    maxWidth: 200,
    headerTemplate,
    template: numberQuantityTemplate,
    allowSorting: false,
    allowFiltering: false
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
    template: numberQuantityTemplate,
    allowSorting: false,
    allowFiltering: false
  },
  {
    field: 'ponumber',
    headerText: "Purchase order",
    visible: true,
    textAlign: 'center',
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate,
    template: ViewPOTemplate,
    allowSorting: false,
    allowFiltering: false
  }
]

export const columnSBPO: IGridColumns[] = [
  {
    width: 45,
    type: 'checkbox',
    textAlign: 'left'
  },
  {
    field: 'code',
    headerText: "Purchase order number",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'purchaseDate',
    headerText: "orderDate",
    visible: true,
    textAlign: 'Center',
    width: 200,
    headerTemplate,
    template: DateTimeTemplate
  },
  {
    field: 'amountAll',
    headerText: "totalAmount",
    textAlign: 'right',
    visible: true,
    width: 200,
    minWidth: 200,
    maxWidth: 350,
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    field: 'purchaseForm',
    headerText: "purchaseForm",
    visible: true,
    textAlign: 'Center',
    width: 180,
    maxWidth: 200,
    minWidth: 180,
    template: approvedTemplate,
    headerTemplate
  },
  {
    field: 'status',
    headerText: "Status",
    visible: true,
    textAlign: 'Center',
    width: 200,
    maxWidth: 200,
    minWidth: 100,
    template: statusTemplate,
    headerTemplate,
    freeze: 'Right'
  }
]

export const headerColumnsExcel: IGridColumns[] = [
  {
    field: 'row',
    headerText: "Row",
    visible: true,
    width: 60,
    freeze: 'Left'
  },
  {
    field: 'errors',
    headerText: "Listerror",
    freeze: 'Left',
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 200,
    template: (props: any) => {
      const {t} = useTranslation()
      const data = props.errors?.map((a: string) => connectString(t, a.split(' ')))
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
  },
  {
    field: 'productCode',
    headerText: "productCode",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150
  },
  {
    field: 'productName',
    headerText: "productName",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    clipMode: 'EllipsisWithTooltip'
  }, {
    field: 'unitCode',
    headerText: "unitCode",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130
  },
  {
    field: 'quantity',
    headerText: "purchaseQuantity",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    editType: 'numeric',
    textAlign: 'right',
    template: numberQuantityTemplate
  },
  {
    field: 'unitPrice',
    headerText: "UnitPrice",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    editType: 'numeric',
    textAlign: 'right',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'discountPercent',
    headerText: "percentDiscount",
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    editType: 'numeric',
    textAlign: 'right',
    template: numberRatioTemplate
  },
  {
    field: 'tax',
    headerText: "Tax",
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300
  }
]

export const columnPurchaseContract = () => {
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
      field: 'unitCode',
      headerText: "dvt",
      visible: true,
      width: 150,
      minWidth: 80,
      maxWidth: 250
    },
    {
      field: 'quantity',
      headerText: "purchaseQuantity",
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
      minWidth: 80,
      maxWidth: 400
    },
    {
      field: 'amountTax',
      headerText: "VATMoney",
      visible: true,
      textAlign: 'right',
      width: 130,
      minWidth: 100,
      maxWidth: 400,
      haveSum: true
    },
    {
      field: 'requestDate',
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
    },
    {
      field: 'warehouseName',
      headerText: "Warehouse",
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'note',
      headerText: "Note",
      visible: true,
      width: 300,
      minWidth: 100,
      maxWidth: 350
    }
  ]
  return columnsPrint
}

export const renderColumnsDetail = ({
  windowSize, 
  watch, 
  typeModal,
  optionProduct, 
  loadOptionProduct, 
  getProductPagingApi, 
  widthColumnProduct, 
  optionTaxCategory,
  optionSoNumber,
  optionProductNameInternal,
  optionSector,
  optionManufacturer,
  optionCustomer,
  optionOrigin
}: {
  windowSize:any,
  watch:any,
  typeModal:any,
  optionProduct: any,
  loadOptionProduct: any,
  getProductPagingApi: any,
  widthColumnProduct: any,
  optionTaxCategory: any,
  optionSoNumber:any
  optionProductNameInternal: any
  optionSector: any
  optionManufacturer: any
  optionCustomer: any
  optionOrigin: any
}) => {
  const commandItems: any = [
    {
      id: 'ATTACHFILE',
      title: '',
      icon: <Icon.Paperclip fontSize={16} />,
      tooltip: "Đính kèm file ",
      template:(e:any) => {
        return (<div
          style={{ position: 'relative', display: 'inline-block', cursor: 'pointer', paddingRight:20 }}
        >
          <Icon.Paperclip fontSize={15} />
          <span style={{ position: 'absolute', fontSize:13 }}>{`(${e.file?.length  ?? 0})`}</span>
        </div>)
      }},
        
    { id: 'DELETE',  visible: typeModal !== 'View', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }
  ]
  const headerColumns: ColumnTable<IFDataPurchaseContractDetail>[] = [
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
      field: 'productCode',
      editType: 'selectTable',
      headerText: 'ProductCodeNB',
      fixedType: 'left',
      isClearable: true,
      editEnable: (rowData) => isStringNullOrEmpty(rowData?.purchaseRequestDetailId),
      editSelectSettings: {
        columns: columnsSelectTable_Product,
        options: optionProduct,
        inputKey: 'code',
        loadOptions: (a: any, b: any) => loadOptionProduct(a, b, getProductPagingApi, t),
        menuWidth: widthColumnProduct(windowSize)
      },
      headerTooltip: t("ProductCodeNB") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 450
    },
    {
      field: 'productName',
      headerText: "ProductNameNB",
      width: 300,
      minWidth: 250,
      maxWidth: 550,
      headerTooltip: t("ProductNameNB") as string,
      fixedType: 'left'
    },
    {
      field: 'productCodeNcc',
      editType: 'selectTable',
      headerText: 'ProductCodeNCC',
      visible: true,
      editEnable: true,
      isClearable: true,
      editSelectSettings: {
        options: (a) => a?.optionProductNcc ?? [],
        inputKey: 'code',
        fieldKey: 'code',
        columns: columnsSelectTable_Code_Name,
        menuWidth: 600
      },
      width: 200,
      minWidth: 150,
      maxWidth: 450
    },
    {
      field: 'productNameNcc',
      headerText: "ProductNameNCC",
      headerTooltip: t("ProductNameNCC") as string,
      width: 300,
      minWidth: 250,
      maxWidth: 550
    },
    {
      field: 'productCodeKh',
      editType: 'selectTable',
      headerText: 'ProductCodeKH',
      visible: true,
      editEnable: true,
      isClearable: true,
      editSelectSettings: {
        options: (a) => a?.optionProductKh ?? [],
        inputKey: 'code',
        fieldKey: 'code',
        columns: columnsSelectTable_Code_Name,
        menuWidth: 600
      },
      width: 200,
      minWidth: 150,
      maxWidth: 450
    },
    {
      field: 'productNameKh',
      headerText: "ProductNameKH",
      width: 300,
      minWidth: 250,
      maxWidth: 550
    },
    {
      field: 'specificationCode',
      headerText: "Specification",
      editEnable: true,
      width: 300,
      minWidth: 250,
      maxWidth: 550
    },
    {
      field: 'finishedProductName',
      editType: 'select',
      headerText: 'FinishedProductName', 
      visible: true,
      editEnable: true,
      isClearable: true,
      editSelectSettings: {
        options: (a) => {
          return a?.soId ? optionProductNameInternal?.filter((b:any) => String(b.id) === String(a?.soId)) : optionProductNameInternal
        },
        inputKey: 'productNameInternal',
        fieldValue: 'productNameInternal',
        fieldKey: 'productNameInternal',
        menuWidth: 600
      },
      template: (props) => {
        return <>{props.rowData?.finishedProductName ?? ''}</>
      },
      width: 300,
      minWidth: 150,
      maxWidth: 450
    },
    {
      field: 'unitNameRequest',
      headerText: "UnitRequest",
      width: 140,
      minWidth: 100,
      maxWidth: 550,
      visible: false,
      editEnable: false
    },
    {
      field: 'quantityRequest',
      editType: 'numeric',
      type: 'number',
      headerText: 'QuantityPurchaseRequest',
      haveSum: true,
      width: 175,
      minWidth: 110,
      maxWidth: 150,
      visible: false,
      textAlign: 'right',
      editEnable: false,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'unitCode',
      editType: 'select',
      headerText: 'Unit',
      visible: true,
      isClearable: true,
      editSelectSettings: {
        options: (a) => a?.optionUnit ?? [],
        columns: columnsSelectTable_Key_Label,
        menuWidth: 300,
        inputKey: "label"
      },
      template: (props) => {
        return <>{props.rowData?.unitName ?? ''}</>
      },
      editEnable: true,
      headerTooltip: t("Unit") as string,
      width: 140,
      minWidth: 100,
      maxWidth: 150
    },
    {
      field: 'quantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'Quantity',
      haveSum: true,
      width: 150,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      editEnable: true,
      headerTooltip: t("Quantity") as string,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'mass',
      editType: 'numeric',
      type: 'number',
      headerText: 'Mass(Kg)',
      editEnable: true,
      haveSum: true,
      width: 170,
      minWidth: 110,
      maxWidth: 200,
      textAlign: 'right',
      headerTooltip: t("Mass(Kg)") as string,
      format: {
        decimalScale: typeDecimal('quantity')
      }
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
      width: 160,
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
        options: (a) => a?.optionUnitQd ?? [],
        columns: columnsSelectTable_Key_Label,
        menuWidth: 300,
        inputKey: "label"
      },
      template: (props) => {
        return <>{props.rowData?.subUnitName ?? ''}</>
      },
      headerTooltip: t("MainUnit") as string,
      width: 140,
      minWidth: 100,
      maxWidth: 150
    },
    {
      field: 'unitPrice',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      },
      editEnable: true,
      headerText: "UnitPrice",
      isSummary: false,
      visible: true,
      textAlign: 'right',
      headerTooltip: t("UnitPrice") as string,
      width: 160,
      minWidth: 110,
      maxWidth: 200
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
      field: 'taxCategoryId',
      editType: 'select',
      headerText: 'VAT',
      editSelectSettings: {
        options: optionTaxCategory ?? [],
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 300
      },
      editEnable: true,
      template: (props: any) => props.rowData?.tax,
      isClearable: true,
      width: 160,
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
      width: 160,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right',
      visible: true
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
      width: 160,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right',
      visible: watch('currencyCode') !== 'VND'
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
      width: 200,
      minWidth: 150,
      maxWidth: 220,
      textAlign: 'right',
      visible: true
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
      width: 200,
      minWidth: 150,
      maxWidth: 220,
      textAlign: 'right',
      visible: watch('currencyCode') !== 'VND' 
    },
    { // % thuế nhập khẩu
      field: 'decimalField6',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      headerText: 'Import tax %',
      editEnable: true,
      headerTooltip: t("Import tax %") as string,
      width: 150,
      isSummary: false,
      minWidth: 120,
      maxWidth: 200,
      textAlign: 'center',
      visible: true
    },
    {
      field: 'decimalField3',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: watch('textField1') === 'TN' || isNumberEmptyOrZero(watch('decimalField10')), //Loại phân bổ khác tự nhập || Tổng mua hàng trống
      headerText: "Purchase cost",
      visible: true,
      textAlign: 'right',
      width: 180,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'boolField1',
      type: 'checkbox',
      editType: 'checkbox',
      headerText: 'Invoice',
      editEnable: true,
      width: 130,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'requestDate',
      type: 'date',
      editType: 'date',
      headerText: 'RequestDateGoods',
      editEnable: true,
      headerTooltip: t("RequestDateGoods") as string,
      width: 190,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'expectedDate',
      type: 'date',
      editType: 'date',
      headerText: 'ReceiveDateExpected',
      editEnable: true,
      headerTooltip: t("ReceiveDateExpected") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 200,
      visible: watch('purchaseForm') !== 1
    },
    {
      field: 'sectorCode',
      editType: 'select',
      editEnable: true,
      isClearable: true,
      headerText: "Sector",
      editSelectSettings: {
        options: optionSector,
        fieldKey: 'code',
        inputKey: 'name',
        menuWidth: 200
      },
      template: (props) => props.rowData.sectorName,
      headerTooltip: t("Sector") as string,
      width: 200,
      minWidth: 160,
      maxWidth: 300
    },
    {
      field: 'soCode',
      editType: 'selectTable',
      editEnable: true,
      isClearable: true,
      headerText: "SaleOrderNumber",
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
      headerTooltip: t("SaleOrderNumber") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'manufacturerCode',
      editType: 'selectTable',
      editEnable: true,
      isClearable: true,
      headerText: "Manufacturers",
      editSelectSettings: {
        options: optionManufacturer,
        columns: columnsSelectTable_Manufacturers,
        fieldKey: 'code',
        inputKey: 'manufacturerName'
      },
      template: (props) => props.rowData.manufacturerName,
      headerTooltip: t("Manufacturers") as string,
      width: 250,
      minWidth: 160,
      maxWidth: 500
    },
    {
      field: 'originId',
      editType: 'select',
      editEnable: true,
      isClearable: true,
      headerText: "Origin",
      editSelectSettings: {
        options: optionOrigin,
        fieldKey: 'id',
        inputKey: 'name',
        menuWidth: 200
      },
      template: (props) => props.rowData.originName,
      headerTooltip: t("Origin") as string,
      width: 250,
      minWidth: 160
    },
    {
      field: 'customerId',
      headerText: "Customer",
      editType: 'selectTable',
      editEnable: true,
      visible: true,
      editSelectSettings: {
        options: optionCustomer ?? [],
        columns: columnsSelectTable_Code_Name,
        menuWidth: 500,
        fieldKey: 'id',
        inputKey: 'name',
        loadOptions: (a: any, b: any) => loadOptionsObject(a, b, 2)
      },
      template: (props: any) => {
        return <>{props.rowData?.customerName ?? ''}</>
      },
      isClearable: true,
      width: 250,
      minWidth: 150,
      maxWidth: 500
    },
    {
      field: 'textField3',
      editType: 'text',
      headerText: 'Warranty',
      editEnable: true,
      headerTooltip: t("Origin") as string,
      width: 200,
      minWidth: 150
    },
    {
      field: 'decimalField4',
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      },
      editEnable: true,
      headerText: "UnitPriceImport",
      visible: true,
      isSummary: false,
      textAlign: 'right',
      width: 190,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 250,
      minWidth: 150
    },
    {
      field: 'command',
      textAlign: "center",
      fixedType: 'right',
      width: 80,
      minWidth: 70,
      maxWidth: 100,
      commandItems
    }
  ]
  return headerColumns
}