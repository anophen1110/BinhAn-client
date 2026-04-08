import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate } from "@utils/Common"
import { useTranslation } from "react-i18next"
import { Badge } from "reactstrap"
import { dateTemplate, dateTimeTemplate, numberQuantityTemplate } from "@src/utility/tableTemplate"
import {  statusObjApproved } from "@src/domain/constants/constantSelect"
import { getOption } from '@src/utility/stores/getOption'

const receiptStatusTemplate = (props: any) => {
  const {t} = useTranslation()
  const ReceiptStatus = getOption({ name: 'TRANG_THAI_NHAN_HANG' })
  return (
    <Badge className='text-capitalize' color={statusObjApproved[props[props.column.field]]} pill>
      {t(ReceiptStatus.find((a: any) => a.value === props[props.column.field])?.label ?? '')}
    </Badge>
  )
}

const filterOptions = { operator: 'contains', mode: 'Immediate' }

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
    type: 'string',
    filter: filterOptions,
    freeze:"Left"
  },
  {
    field: 'productCode',
    headerText: "itemCode",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    freeze:"Left"
  },
  {
    field: 'productName',
    headerText: "itemName",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 350,
    maxWidth: 400,
    minWidth: 300,
    headerTemplate,
    freeze:"Left"
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 150,
    minWidth: 150,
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
    headerTemplate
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
    field: 'employeeName',
    headerText: "OrderEmployee",
    visible: true,
    width: 200,
    minWidth: 200,
    maxWidth: 200,
    headerTemplate
  },
  {
    field: 'purchaseOrderDate',
    headerText: "orderDate",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: dateTimeTemplate,
    typeExport: 'datetime',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    textAlign: 'center'
    
  },
  {
    field: 'expectedDate',
    headerText: "expectedDate",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: dateTemplate,
    typeExport: 'date',
    textAlign: 'center',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true
  },
  {
    field: 'importDate',
    headerText: "ReceiveDate",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'center',
    headerTemplate,
    template: dateTemplate,
    typeExport: 'date',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true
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
    haveSum: true,
    typdeDecimal: 'quantity'
  },
  {
    field: 'quantityImport',
    headerText: "QtyImport",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    textAlign: 'Right',
    typeFilter: 'Number',
    template: numberQuantityTemplate,
    haveSum: true,
    typdeDecimal: 'quantity'
  },
  {
    field: 'importStatus',
    headerText: "ReceiveStatus",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 170,
    maxWidth: 170,
    minWidth: 170,
    headerTemplate,
    template: receiptStatusTemplate,
    allowFiltering: true,
    typeFilter: "Checkbox",
    hideOperator: true,
    typeExport: 'option'
  }
]