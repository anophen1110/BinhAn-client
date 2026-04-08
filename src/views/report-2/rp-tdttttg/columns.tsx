import { renderLink, typeDecimal } from '@src/utility/Utils'
import { userSubject } from '@src/configs/acl/ability'
import { ColumnsTable } from "es-grid-template"
import { Badge } from "reactstrap"
import { statusObjApproved } from "@src/domain/constants/constantSelect"
import IconViewPaymentPlan from '@src/views/shared-modal/component/viewPaymentPlan'
import { getOption } from '@src/utility/stores/getOption'

export const headerColumns: ColumnsTable = [
  {
    field: 'purchaseOrderCode',
    headerText: "Purchase order",
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    template: (props) => {
      return <div className='d-flex justify-content-between'>
        <u className='text-primary cursor-pointer' onClick={() => window.open(renderLink(userSubject.PurchaseOrder), props.rowData.purchaseOrderId)}>
          {props.value}
        </u>
        <IconViewPaymentPlan data={props.rowData} />
      </div>
    },
    type: 'string',
    fixed: 'left'
  },
  {
    field: 'purchaseType',
    headerText: "PurchaseType",
    width: 200,
    maxWidth: 300,
    minWidth: 120,
    type: 'string'
  },
  {
    field: 'purchaseOrderDate',
    headerText: "PurchaseDate",
    width: 150,
    maxWidth: 160,
    minWidth: 100,
    type: 'date',
    typeFilter: 'DateRange',
    textAlign: 'center',
    hideOperator: true,
    fixed: 'left'
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    width: 400,
    maxWidth: 600,
    minWidth: 300,
    type: 'string'
  },
  {
    field: 'projectName',
    headerText: "ProjectWorkorder",
    width: 200,
    maxWidth: 600,
    minWidth: 100,
    type: 'string'
  },
  {
    field: 'textField1',
    headerText: "OrderNumber",
    width: 200,
    maxWidth: 600,
    minWidth: 100,
    type: 'string'
  },
  {
    field: 'textField2',
    headerText: "Work Order",
    width: 200,
    maxWidth: 600,
    minWidth: 100,
    type: 'string'
  },
  {
    field: 'purchaseEmployeeName',
    headerText: "personInCharge",
    width: 150,
    maxWidth: 160,
    minWidth: 100,
    type: 'string'
  },
  {
    field: 'status',
    headerText: "Status",
    width: 150,
    maxWidth: 160,
    minWidth: 100,
    type: 'string',
    textAlign: 'center',
    template: (props) => {
      const ApprovedStatus = getOption({name: 'TRANG_THAI_DUYET'})
      return <Badge className='text-capitalize' color={statusObjApproved[props.rowData.status]} pill>
        {ApprovedStatus.find((a: any) => a.value === props.rowData.status)?.label ?? ''}
      </Badge>
    }
  },
  {
    field: 'purchaseAmount',
    headerText: "OrderValue",
    textAlign: 'right',
    width: 170,
    maxWidth: 170,
    minWidth: 170,
    typeFilter: 'Number',
    type: 'number',
    format: {
      decimalScale: typeDecimal('overseaMoney')
    },
    isSummary: true
  },
  {
    field: 'paidAmount',
    headerText: "Paid",
    textAlign: 'right',
    width: 170,
    maxWidth: 170,
    minWidth: 170,
    typeFilter: 'Number',
    type: 'number',
    format: {
      decimalScale: typeDecimal('overseaMoney')
    },
    isSummary: true
  },
  {
    field: 'remainingAmount',
    headerText: "Remaining",
    textAlign: 'right',
    width: 170,
    maxWidth: 170,
    minWidth: 170,
    typeFilter: 'Number',
    type: 'number',
    format: {
      decimalScale: typeDecimal('overseaMoney')
    },
    isSummary: true
  },
  {
    field: 'percent',
    headerText: "PaymentPercent",
    textAlign: 'right',
    width: 170,
    maxWidth: 170,
    minWidth: 170,
    typeFilter: 'Number',
    type: 'number',
    format: {
      decimalScale: typeDecimal('ratio')
    },
    isSummary: false
  },
  {
    field: 'statusPayment',
    headerText: "Payment status",
    width: 150,
    maxWidth: 160,
    minWidth: 100,
    type: 'string',
    template: (props) => {
      const PaymentStatus = getOption({name: 'TRANG_THAI_THANH_TOAN'})
      return <Badge className='text-capitalize' color={statusObjApproved[props.rowData.statusPayment]} pill>
        {PaymentStatus.find((a: any) => a.value === props.rowData.statusPayment)?.label ?? ''}
      </Badge>
    }
  }
]