import { Fragment, useContext } from "react"
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { IContext, PurchaseTrackContext } from './useContext'
import { useTranslation } from 'react-i18next'
import { Badge, Button } from "reactstrap"
import { dateTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberUnitpriceExchangeTemplate, numberUnitpriceOverseaTemplate } from "@src/utility/tableTemplate"
import { IBeColumnTable } from "be-table-template"
import { typeDecimal } from "@src/utility/Utils"
import { ColumnTable } from "es-grid-template"
import { IExpectedDelivery } from "@src/domain/models/IExpectedDelivery"
import { t } from "i18next"
import { getOption } from "@src/utility/stores/getOption"

const filterOptions = { operator: 'contains', mode: 'Immediate' }

const styleCus1 = {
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
    setDataModalInventory,
    handleModalInventory
  } = useContext(PurchaseTrackContext)

  return (
    <div>
      <div className="d-flex justify-content-end">
        {numberQuantityTemplate(props)}
        <div onClick={() => {
          setDataModalInventory(props)
          handleModalInventory()
        }} color='light' style={styleCus1} className='e-outline b-1'>
          i
        </div>
      </div>
    </div>
  )
}

const statusPr: any = {
  1: 'primary',
  0: 'info'
}

const priorityTemplate = (props: any) => {
  const PriorityLevel = getOption({name: 'MUC_DO_UU_TIEN'})
  return (
    <Badge className='text-capitalize' color={statusPr[props.priorityLevel]} pill>
      {PriorityLevel.find((a: any) => a.value === props[props.column.field])?.label ?? ''}
    </Badge>
  )
}

const orderStatusTemp = (props: any) => {
  const OrderStatus = getOption({name: 'TRANG_THAI_DAT_HANG'})
  return (
    <Badge className='text-capitalize' color={statusPr[props[props.column.field]]} pill>
      {OrderStatus.find((a: any) => a.value === props[props.column.field])?.label ?? ''}
    </Badge>
  )
}

export const headerColumns: IGridColumns[] = [
  {
    width: 40,
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    isPrimaryKey: true,
    field: 'id',
    headerText: "ID",
    visible: true,
    width: '0'
  },
  {
    field: 'requestCode',
    headerText: "requestNumber",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    template: (props: any) => <u className='text-primary cursor-pointer' onClick={() => window.open('/purchase-request', props.requestId)}>
      {props.requestCode}
    </u>,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions,
    freeze: 'Left'
  },
  {
    field: 'productCode',
    headerText: "ProductCodeNCC",
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    freeze: 'Left',
    clipMode: 'EllipsisWithTooltip',
    template: (props: any) => `${props.productCode} - ${props.productName}`
  },
  {
    field: 'productName',
    headerText: "ProductNameNCC",
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    freeze: 'Left',
    clipMode: 'EllipsisWithTooltip',
    template: (props: any) => `${props.productCode} - ${props.productName}`
  },
  {
    field: 'purchaseTypeId',
    headerText: "requestType",
    visible: true,
    width: 175,
    maxWidth: 175,
    minWidth: 175,
    clipMode: 'EllipsisWithTooltip',
    typeFilter: 'Checkbox',
    hideOperator: true,
    template: (props:any) => {
      return props?.purchaseTypeId ? props.purchaseType : ''
    } 
  },
  {
    field: 'requestByName',
    headerText: "requestEmployee",
    visible: true,
    width: 175,
    maxWidth: 175,
    minWidth: 175,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'requestDate',
    headerText: "requestDate",
    visible: true,
    width: 150,
    maxWidth: 250,
    minWidth: 100,
    template: dateTemplate,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true
  },
  {
    field: 'deliveryDate',
    headerText: "NeedDate",
    visible: true,
    width: 140,
    maxWidth: 200,
    minWidth: 100,
    template: dateTemplate,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true
  },
  {
    field: 'priorityLevel',
    headerText: "priorityLevel",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Center',
    template: priorityTemplate,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    typeFilter: 'Dropdown',
    hideOperator: true
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    description: "Unit",
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'stockQuantity',
    headerText: "stockQuantity",
    visible: true,
    width: 135,
    maxWidth: 135,
    minWidth: 135,
    textAlign: 'Right',
    template: UPLTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'quantityApproved',
    headerText: "quantityApproved",
    visible: true,
    width: 135,
    maxWidth: 135,
    minWidth: 135,
    textAlign: 'Right',
    description: 'quantityApprovedDes',
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'quantityPurchase',
    headerText: "purchaseQuantity",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Right',
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'orderStatus',
    headerText: "OrderStatus",
    visible: true,
    width: 160,
    maxWidth: 160,
    minWidth: 160,
    textAlign: 'Center',
    template: orderStatusTemp,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    typeFilter: 'Dropdown',
    hideOperator: true
  },
  {
    field: 'currencyCode',
    headerText: "CurrencyEstimate",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'unitPrice',
    headerText: "unitPriceEstimate",
    visible: false,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    clipMode: 'EllipsisWithTooltip',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'amount',
    headerText: "amountEstimate",
    visible: false,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    clipMode: 'EllipsisWithTooltip',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'vendorName',
    headerText: "vendorEstimate",
    visible: false,
    width: 400,
    maxWidth: 400,
    minWidth: 400,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'chooseQuantity',
    headerText: "chooseQuantity",
    visible: false,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'chooseCurrency',
    headerText: "Currency",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'choosePrice',
    headerText: "unitPrice",
    visible: true,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    clipMode: 'EllipsisWithTooltip',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'chooseAmount',
    headerText: "amount",
    visible: false,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    clipMode: 'EllipsisWithTooltip',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'chooseVendorName',
    headerText: "Vendor",
    visible: true,
    width: 400,
    maxWidth: 400,
    minWidth: 400,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions
  }
]


export const headerPurchaseHistory: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'id',
    headerText: "",
    visible: true,
    width: '0'
  },
  {
    field: 'date',
    headerText: "Date of purchase",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    textAlign: 'Center',
    width: 150,
    maxWidth: 250,
    minWidth: 100
  },
  {
    field: 'number',
    headerText: "voucherNumber",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'Product',
    headerText: "Product",
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 300,
    clipMode: 'EllipsisWithTooltip'
  },

  {
    field: 'vendor',
    headerText: "Vendor",
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 300,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'unitPrice',
    headerText: "unitPrice",
    visible: true,
    width: 140,
    maxWidth: 140,
    minWidth: 140,
    textAlign: 'Right',
    clipMode: 'EllipsisWithTooltip',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'quantity',
    headerText: "quantity",
    visible: true,
    width: 140,
    maxWidth: 140,
    minWidth: 140,
    textAlign: 'Right',
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate
  },
  {
    field: 'currencyCode',
    headerText: "Currency",
    visible: true,
    width: 140,
    maxWidth: 140,
    minWidth: 140,
    textAlign: 'Right',
    clipMode: 'EllipsisWithTooltip'
  }
]


const styleCus = {
  width: '100%',
  height: '21px',
  display: 'flex',
  justifyContent: 'center',
  borderRadius: '10px',
  alignItems: 'center',
  fontSize: '11px',
  cursor: 'pointer'
}

const UPLTemplate2 = (props: any) => {
  const { t } = useTranslation()
  const {
    setOpenSidebarCV,
    setDataSidebarCV
  } = useContext<IContext>(PurchaseTrackContext)
  
  return (
    <Fragment>
      <Button onClick={() => {
        // setDataSelected([props])
        setDataSidebarCV(props)
        setOpenSidebarCV(true)
      }} color='primary' style={styleCus} className='e-outline b-1'>
        {t('chooseVendor')}
      </Button>
    </Fragment>
  )
}

export const headerColumnsTwo: IGridColumns[] = [
  {
    field: 'id',
    headerText: "ID",
    visible: true,
    width: '0'
  },
  {
    field: 'product',
    headerText: "Product",
    visible: true,
    clipMode: 'EllipsisWithTooltip',
    width: 250,
    maxWidth: 300,
    minWidth: 200,
    freeze: 'Left'
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100
  },
  {
    field: 'quantityApproved',
    headerText: "quantityApproved",
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    textAlign: 'Right',
    template: numberQuantityTemplate
  },
  {
    field: 'currencyCode',
    headerText: "CurrencyEstimate",
    visible: true,
    width: 140,
    maxWidth: 150,
    minWidth: 140
  },
  {
    field: 'unitPrice',
    headerText: "unitPriceEstimate",
    visible: true,
    width: 140,
    maxWidth: 150,
    minWidth: 140,
    textAlign: 'Right',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'amount',
    headerText: "amountEstimate",
    visible: true,
    width: 140,
    maxWidth: 150,
    minWidth: 140,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'vendorName',
    headerText: "vendorEstimate",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 300,
    maxWidth: 350,
    minWidth: 300,
    textAlign: 'Left'
  },

  {
    field: '#',
    headerText: "",
    visible: true,
    width: 110,
    maxWidth: 110,
    minWidth: 110,
    textAlign: 'Center',
    template: UPLTemplate2
  },
  {
    field: 'chooseVendorName',
    headerText: "Vendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 300,
    maxWidth: 350,
    minWidth: 300,
    textAlign: 'Left'
  },
  {
    field: 'chooseQuantity',
    headerText: "quantity",
    visible: true,
    width: 140,
    maxWidth: 140,
    minWidth: 140,
    textAlign: 'Right',
    template: numberQuantityTemplate
  },
  {
    field: 'choosePrice',
    headerText: "unitPrice",
    visible: true,
    width: 140,
    maxWidth: 140,
    minWidth: 140,
    textAlign: 'Right',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'chooseAmount',
    headerText: "amount",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'chooseCurrency',
    headerText: "Currency",
    visible: true,
    width: 150,
    maxWidth: 170,
    minWidth: 130
  }
]

const headerTemp = (props: any) => {
  const { t } = useTranslation()
  return <div title={isNullOrUndefined(props?.headerDescription) ? '' : t(props?.headerDescription)}>
    {props.headerText}
  </div>
}

export const vendorPriceListColumn: IGridColumns[] = [
  {
    field: '#',
    type: 'checkbox',
    width: '40',
    textAlign: "Center"
  },
  {
    field: 'priceList',
    headerText: "PriceList",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 200,
    maxWidth: 200,
    minWidth: 200
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 200,
    maxWidth: 200,
    minWidth: 200
  },
  {
    field: 'quantityMin',
    headerText: "minQty",
    headerDescription: 'quantityMin',
    visible: true,
    width: 90,
    maxWidth: 90,
    minWidth: 90,
    textAlign: 'Right',
    headerTemplate: headerTemp,
    template: numberQuantityTemplate
  },
  {
    field: 'unitName',
    headerText: "dvt",
    headerDescription: 'Unit',
    visible: true,
    width: 90,
    maxWidth: 90,
    minWidth: 90,
    headerTemplate: headerTemp
  },
  {
    field: 'price',
    headerText: "unitPrice",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 90,
    maxWidth: 90,
    minWidth: 90,
    textAlign: 'Right',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'priceExchange',
    headerText: "unitPriceExchange",
    headerDescription: "unitPriceExchangeDes",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 90,
    maxWidth: 90,
    minWidth: 90,
    textAlign: 'Right',
    template: numberUnitpriceExchangeTemplate,
    headerTemplate: headerTemp
  }
]

export const historyColumn: IGridColumns[] = [
  {
    field: '#',
    type: 'checkbox',
    width: '40',
    textAlign: "Center"
  },
  {
    field: 'purchaseOrderCode',
    headerText: "Purchase order",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 130,
    maxWidth: 140,
    minWidth: 140
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 250,
    maxWidth: 300,
    minWidth: 200
  },
  {
    field: 'unitName',
    headerText: "dvt",
    headerDescription: 'Unit',
    visible: true,
    width: 90,
    maxWidth: 90,
    minWidth: 90,
    headerTemplate: headerTemp
  },
  {
    field: 'quantity',
    headerText: "quantity",
    visible: true,
    width: 90,
    maxWidth: 90,
    minWidth: 90,
    textAlign: 'Right',
    template: numberQuantityTemplate
  },
  {
    field: 'unitPrice',
    headerText: "unitPrice",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 90,
    maxWidth: 90,
    minWidth: 90,
    textAlign: 'Right',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'priceExchange',
    headerText: "unitPriceExchange",
    headerDescription: "unitPriceExchangeDes",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 90,
    maxWidth: 90,
    minWidth: 90,
    textAlign: 'Right',
    template: numberUnitpriceExchangeTemplate,
    headerTemplate: headerTemp
  },
  {
    field: 'purchaseDate',
    headerText: "PurchaseDate",
    textAlign: 'Center',
    visible: true,
    width: 140,
    maxWidth: 220,
    minWidth: 10,
    template: dateTemplate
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
    textAlign: 'Right',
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
    type: 'string',
    filter: filterOptions
  }
]

export const columnsDetail: IBeColumnTable[] = [
  {
    field: 'productCodeNcc',
    headerText: "ProductCodeNCC",
    visible: true,
    width: 170,
    minWidth: 150,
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
    width: 170,
    minWidth: 150,
    maxWidth: 250,
    type: 'string'
  },
  {
    field: 'requestDate',
    headerText: "DateNeed",
    visible: true,
    width: 170,
    minWidth: 150,
    maxWidth: 250,
    textAlign: 'center',
    type: 'date'
  },
  {
    field: 'requestDate',
    headerText: "ReceiveDateExpected",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 250,
    textAlign: 'center',
    type: 'date'
  },
  {
    field: 'requestDate',
    headerText: "ReceiveDateActual",
    visible: true,
    width: 180,
    minWidth: 150,
    maxWidth: 250,
    textAlign: 'center',
    type: 'date'
  },
  {
    field: 'quantity',
    headerText: "ReceiveQuantityExpected",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 180,
    minWidth: 150,
    maxWidth: 250,
    type: 'number',
    haveSum: true
  },
  {
    field: 'quantity',
    headerText: "ReceiveQuantityActual",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 180,
    minWidth: 150,
    maxWidth: 250,
    type: 'number',
    haveSum: true
  },
  {
    field: 'quantity',
    headerText: "QuantityOK",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 150,
    minWidth: 100,
    maxWidth: 250,
    type: 'number',
    haveSum: true
  },
  {
    field: 'quantity',
    headerText: "QuantityNG",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 150,
    minWidth: 100,
    maxWidth: 250,
    type: 'number',
    haveSum: true
  }
]

export const renderColumnsDetail = ({
  
}: {
  
}) => {
  const headerColumns: ColumnTable<IExpectedDelivery>[] = [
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
      field: 'productCodeKh',
      editType: 'text',
      headerText: 'ProductCodeKH',
      editEnable: false,
      headerTooltip: t("ProductCodeKH") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'productNameKh',
      editType: 'text',
      headerText: "ProductNameKH",
      editEnable: false,
      headerTooltip: t("ProductNameKH") as string,
      width: 250,
      minWidth: 250,
      maxWidth: 350
    },
    {
      field: 'productCode',
      editType: 'text',
      headerText: 'ProductCodeNB',
      editEnable: false,
      headerTooltip: t("ProductCodeNB") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'quantity',
      editType: 'numeric',
      headerText: "Quantity",
      editEnable: false,
      textAlign: 'right',
      headerTooltip: t("Quantity") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'expectedDate',
      editType: 'date',
      type: 'date',
      headerText: "Expected Date",
      editEnable: true,
      headerTooltip: t("Expected Date") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'quantityExpected',
      editType: 'numeric',
      headerText: "PlannedQuantity",
      editEnable: true,
      textAlign: 'right',
      headerTooltip: t("PlannedQuantity") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 200
    }
  ]
  return headerColumns
}