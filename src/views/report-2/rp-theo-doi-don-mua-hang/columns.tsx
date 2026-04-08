import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate } from "@utils/Common"
import { statusObjApproved } from "@src/domain/constants/constantSelect"
import { useTranslation } from "react-i18next"
import { Badge } from "reactstrap"
import { dateTemplate, dateTimeTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate } from "@src/utility/tableTemplate"

const statusTemplate = (props: any) => {
  const { t } = useTranslation()
  return (
    <Badge className='text-capitalize' color={statusObjApproved[props.paymentStatus]} pill>
      {t(props.column.source.find((a: any) => a.value === props.paymentStatus)?.label ?? '')}
    </Badge>
  )
}

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'purchaseOrderCode',
    headerText: "PON",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    template: (props: any) => <u className='text-primary cursor-pointer' onClick={() => window.open('/purchase-order', props.purchaseOrderId)}>
      {props.purchaseOrderCode}
    </u>,

    clipMode: 'EllipsisWithTooltip',
    freeze:'Left'
  },
  {
    field: 'productCode',
    headerText: "itemCode",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    freeze:'Left'
  },
  {
    field: 'productName',
    headerText: "itemName",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 350,
    maxWidth: 500,
    minWidth: 300,
    headerTemplate,
    freeze:'Left'
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 150,
    headerTemplate
  },
  {
    field: 'purchaseTypeName',
    headerText: "PurchaseType",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'textField2',
    headerText: "ProjectWorkorder",
    width: 200,
    maxWidth: 600,
    minWidth: 100,
    type: 'string'
  },
  {
    field: 'textField3',
    headerText: "OrderNumber",
    width: 200,
    maxWidth: 600,
    minWidth: 100,
    type: 'string'
  },
  {
    field: 'textField4',
    headerText: "Work Order",
    width: 200,
    maxWidth: 600,
    minWidth: 100,
    type: 'string'
  },
  {
    field: 'currencyCode',
    headerText: "Currency",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'quantity',
    headerText: "QtyPO",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    typeFilter: 'Number',
    template: numberQuantityTemplate,
    type: 'number',
    haveSum: true,
    typdeDecimal: 'quantity'
  },
  {
    field: 'quantityRequest',
    headerText: "QtyRequest",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    typeFilter: 'Number',
    template: numberQuantityTemplate,
    type: 'number',
    haveSum: true,
    typdeDecimal: 'quantity'
  },
  {
    field: 'quantityImport',
    headerText: "QtyReceived",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    typeFilter: 'Number',
    template: numberQuantityTemplate,
    type: 'number',
    haveSum: true,
    typdeDecimal: 'quantity'
  },
  {
    field: 'unitPrice',
    headerText: "UnitPrice",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    typeFilter: 'Number',
    template: numberUnitpriceOverseaTemplate,
    type: 'number',
    haveSum: true,
    typdeDecimal: 'unitPriceOversea'
  },
  {
    field: 'totalAmount',
    headerText: "amount",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    typeFilter: 'Number',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    haveSum: true,
    typdeDecimal: 'overseaMoney'
  },
  {
    field: 'expectedDate',
    headerText: "expectedDate",
    visible: true,
    textAlign:'Center',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    typeExport: 'date',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    template: dateTemplate
  },
  {
    field: 'purchaseOrderDate',
    headerText: "orderDate",
    textAlign:'Center',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    typeExport: 'datetime',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    template: dateTimeTemplate
  },
  {
    field: 'importDate',
    headerText: "ReceiveDate",
    textAlign:'Center',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: dateTemplate,
    typeExport: 'date',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true
  },
  {
    field: 'purchaseEmployeeName',
    headerText: "OrderEmployee",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 200,
    maxWidth: 200,
    minWidth: 200,
    headerTemplate
  },
  {
    field: 'paymentStatus',
    headerText: "paymentStatus",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 170,
    maxWidth: 170,
    minWidth: 170,
    textAlign: 'Center', 
    typeExport: 'option',
    template: statusTemplate,
    typeFilter: 'Checkbox',
    hideOperator: true,
    headerTemplate
  }
]

export const detailColumns: IGridColumns[] = [
  {
    field: 'productName',
    headerText: "Product",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 350,
    maxWidth: 400,
    minWidth: 300,
    headerTemplate,
    template: (props:any) => `${props.productCode} - ${props.productName}`
  },
  {
    field: 'expectedDate',
    headerText: "expectedDate",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    headerTemplate,
    template: dateTemplate
  },
  {
    field: 'quantityExpected',
    headerText: "QuantityExpected",
    visible: true,
    width: 110,
    maxWidth: 110,
    minWidth: 110,
    headerTemplate,
    textAlign: 'Right',
    template: numberQuantityTemplate
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip'
  }
]