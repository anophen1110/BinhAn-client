import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { Badge } from "reactstrap"
import { dateTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate } from "@src/utility/tableTemplate"
import { ColumnTable } from "es-grid-template"
import { t } from "i18next"
import { typeDecimal } from "@src/utility/Utils"
import { getOption } from "@src/utility/stores/getOption"

const filterOptions = { operator: 'contains', mode: 'Immediate' }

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

export const renderColumnsListAdvanceRequest = ({
  
}: {
  
}) => {
  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'NO',
      textAlign: 'center',
      visible: false,
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'typeDocument',
      headerText: 'TypeTicket',
      editType: 'text',
      headerTooltip: t("TypeTicket") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'requestDate',
      headerText: "requestDate",
      type: 'date',
      editType: 'date',
      textAlign: 'center',
      headerTooltip: t("requestDate") as string,
      width: 130,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'requestCode',
      headerText: 'requestNumber',
      editType: 'text',
      headerTooltip: t("requestNumber") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'requestAmount',
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      headerText: 'requestAmount',
      headerTooltip: t("requestAmount") as string,
      format: {
        decimalScale: typeDecimal('overseaMoney')
      },
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      textAlign: 'right'
    },
    {
      field: 'currencyCode',
      headerText: 'MoneyType',
      editType: 'text',
      headerTooltip: t("MoneyType") as string,
      width: 100,
      minWidth: 80,
      maxWidth: 150
    },
    {
      field: 'ticketNumber',
      headerText: 'TicketPaymentNumber',
      editType: 'text',
      headerTooltip: t("TicketPaymentNumber") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'amountPayment',
      headerText: 'PaymentCost',
      type: 'number',
      editType: 'numeric',
      textAlign: 'right',
      headerTooltip: t("PaymentCost") as string,
      width: 130,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('overseaMoney') 
      }
    },
    {
      field: 'amountPaymentQd',
      headerText: 'PaymentCostQd',
      type: 'number',
      editType: 'numeric',
      textAlign: 'right',
      headerTooltip: t("PaymentCostQd") as string,
      width: 130,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('exchangeMoney') 
      }
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}