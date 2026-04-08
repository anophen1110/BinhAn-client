import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { headerTemplate} from "@utils/Common"
import { dateTemplate, numberOverseaMoneyTemplate } from "@src/utility/tableTemplate"

const filterOptions = { operator: 'contains', mode: 'Immediate' }
export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'purchaseOrderCode',
    headerText: "Purchase order",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    template: (props: any) => <u className='text-primary cursor-pointer' onClick={() => window.open('/purchase-order', props.purchaseOrderId)}>
      {props.purchaseOrderCode}
    </u>,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'requestDate',
    headerText: "requestDate",
    textAlign: 'center',
    visible: true,
    width: 160,
    maxWidth: 160,
    minWidth: 160,
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true,
    typeExport:'date',
    headerTemplate,
    template: dateTemplate
  },
  {
    isPrimaryKey: true,
    field: 'requestCode',
    headerText: "requestNumber",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    template: (props: any) => <u className='text-primary cursor-pointer' onClick={() => window.open('/advance-request', props.requestId)}>
      {props.requestCode}
    </u>,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions,
    freeze:"Left"
    
  },
  {
    isPrimaryKey: true,
    field: 'vendorName',
    headerText: "Vendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 400,
    maxWidth: 400,
    minWidth: 400,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'expireDate',
    headerText: "paymentDate",
    textAlign:'Center',
    visible: true,
    width: 160,
    maxWidth: 160,
    minWidth: 160,
    type: 'string',
    typeFilter: 'DateRange',
    typeExport: 'date',
    hideOperator: true,
    headerTemplate,
    template: dateTemplate
  },
  {
    isPrimaryKey: true,
    field: 'orderAmount',
    headerText: "OrderValue",
    visible: true,
    textAlign: 'Right',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: numberOverseaMoneyTemplate,
    typeFilter: 'Number',
    type: 'number'
  },
  {
    isPrimaryKey: true,
    field: 'discountAmount',
    headerText: "DiscountValue",
    visible: true,
    textAlign: 'Right',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: numberOverseaMoneyTemplate,
    typeFilter: 'Number',
    type: 'number'
  },
  {
    isPrimaryKey: true,
    field: 'returnAmount',
    headerText: "AmountReturn",
    visible: true,
    textAlign: 'Right',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: numberOverseaMoneyTemplate,
    typeFilter: 'Number',
    type: 'number'
  },
  {
    isPrimaryKey: true,
    field: 'totalAmount',
    headerText: "TotalAmount",
    visible: true,
    textAlign: 'Right',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: numberOverseaMoneyTemplate,
    typeFilter: 'Number',
    type: 'number'
  },
  {
    isPrimaryKey: true,
    field: 'advanceAmount',
    headerText: "RequestValue",
    visible: true,
    textAlign: 'Right',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: numberOverseaMoneyTemplate,
    typeFilter: 'Number',
    type: 'number'
  },
  {
    isPrimaryKey: true,
    field: 'remainingAmount',
    headerText: "Remaining",
    visible: true,
    textAlign: 'Right',
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    template: numberOverseaMoneyTemplate,
    typeFilter: 'Number',
    type: 'number'
  }
]
