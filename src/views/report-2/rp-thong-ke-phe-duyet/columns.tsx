import { renderLink, typeDecimal } from '@src/utility/Utils'
import { userSubject } from '@src/configs/acl/ability'
import { ColumnsTable } from "es-grid-template"
import { t } from 'i18next'
export const typeScreen = [
  {value: 0, label: t("Purchase order") },
  {value: 1, label: t("AdvanceRequest") }
]
export const renderColumns = (type: number) => {
  const columnsPO: ColumnsTable = [
    {
      field: 'recordCode',
      headerText: "ponumber",
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      template: (props) => {      
        return <u className='text-primary cursor-pointer' onClick={() => window.open(renderLink(userSubject.PurchaseOrder), props.rowData.recorrdId)}>
          {props.value}
        </u>
      },
      ellipsis: false,
      type: 'string',
      fixed: 'left'
    },
    {
      field: 'purchaseType',
      headerText: "PurchaseType",
      width: 200,
      maxWidth: 400,
      minWidth: 120,
      type: 'string'
    },
    {
      field: 'recordDate',
      headerText: "OrderDate",
      width: 150,
      maxWidth: 160,
      minWidth: 100,
      type: 'date',
      typeFilter: 'DateRange',
      textAlign: 'center',
      hideOperator: true,
      fixed: 'left'
    }
  ]
  const columnsAdv: ColumnsTable = [
    {
      field: 'recordCode',
      headerText: "AdvanceRequestNumber",
      width: 150,
      maxWidth: 150,
      minWidth: 150,
      template: (props) => {      
        return <u className='text-primary cursor-pointer' onClick={() => window.open(renderLink(userSubject.AdvanceRequest), props.rowData.recorrdId)}>
          {props.value}
        </u>
      },
      ellipsis: false,
      type: 'string',
      fixed: 'left'
    },
    {
      field: 'recordDate',
      headerText: "RequestDate",
      width: 150,
      maxWidth: 160,
      minWidth: 100,
      type: 'date',
      typeFilter: 'DateRange',
      textAlign: 'center',
      hideOperator: true,
      fixed: 'left'
    }
  ]
  const headerColumns: ColumnsTable = [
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
      width: 150,
      maxWidth: 300,
      minWidth: 100,
      ellipsis: false,
      type: 'string'
    },
    {
      field: 'employeeName',
      headerText: "personInCharge",
      width: 160,
      maxWidth: 300,
      minWidth: 100,
      type: 'string'
    },
    {
      field: 'dateSentApproval',
      headerText: "DateSentApproval",
      width: 160,
      maxWidth: 160,
      minWidth: 100,
      type: 'date',
      typeFilter: 'DateRange',
      textAlign: 'center',
      hideOperator: true
    },
    {
      field: 'status',
      headerText: "StatusApprove",
      width: 150,
      maxWidth: 300,
      minWidth: 100,
      ellipsis: false,
      type: 'string'
    },
    {
      field: 'dateCompleteApproval',
      headerText: "DateCompleteApproval",
      width: 150,
      maxWidth: 160,
      minWidth: 100,
      type: 'date',
      typeFilter: 'DateRange',
      textAlign: 'center',
      ellipsis: false,
      hideOperator: true
    },
    {
      field: 'averageApprovalTime',
      headerText: "AverageApprovalTime",
      width: 150,
      maxWidth: 300,
      minWidth: 100,
      ellipsis: false,
      type: 'number',
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      }
    }
  ]
  return type === 0 ? [...columnsPO, ...headerColumns] : [...columnsAdv, ...headerColumns]
}