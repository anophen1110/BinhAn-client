import { headerTemplate } from '@src/utility/Common'
import { Badge } from 'reactstrap'
import { dateTimeTemplate, numberOverseaMoneyTemplate } from '@src/utility/tableTemplate'
import {  statusObjApproved } from '@src/domain/constants/constantSelect'
import { t } from 'i18next'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { ColumnTable } from 'es-grid-template'
import * as Icon from 'becoxy-icons'
import { formatDateTime } from '@src/utility/Utils'
import { getOption } from '@src/utility/stores/getOption'

const statusTemplate = (props: any) => {
  const confirmStatus = getOption({name: 'TRANG_THAI_DUYET'})
  return (
    <Badge className='text-capitalize' color={statusObjApproved[props.status]} pill>
      {confirmStatus.find((a: any) => a.value === props.status)?.label ?? ''}
    </Badge>
  )
}
export const typePayment = [
  { value: 1, label: t('TicketPaymentWithPurchaseOrder') },
  { value: 2, label: t('TicketPaymentWithAdvanceRequest') },
  { value: 3, label: t('TicketPaymentWithPaymentRequest') },
  { value: 4, label: t('TicketReceiptGGHM') },
  { value: 5, label: t('TicketReceiptTLHM') }
]
const typeTemplate = (props: any) => {
  return typePayment.find((a: any) => a.value === props.type)?.label ?? ''
}

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "voucherNumber",
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 200,
    headerTemplate,
    type: 'string'
  },
  {
    isPrimaryKey: true,
    field: 'date',
    headerText: "voucherDate",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    template: dateTimeTemplate,
    type: 'string',
    hideOperator: true,
    typeFilter: 'DateRange',
    textAlign: "center"
  },
  {
    isPrimaryKey: true,
    field: 'type',
    headerText: "TypeTicket",
    visible: true,
    clipMode: 'EllipsisWithTooltip',
    width: 250,
    minWidth: 250,
    maxWidth: 250,
    headerTemplate,
    template: typeTemplate,
    type: 'string',
    typeFilter: 'Checkbox',
    hideOperator: true
  },
  {
    isPrimaryKey: true,
    field: 'recordCode',
    headerText: "Reference",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    type: 'string'
  },
  {
    isPrimaryKey: true,
    field: 'vendorName',
    headerText: "Vendor",
    visible: true,
    width: 300,
    minWidth: 250,
    maxWidth: 350,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'amount',
    headerText: "Into money",
    visible: true,
    textAlign: 'right',
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    headerTemplate,
    template: numberOverseaMoneyTemplate,
    allowFiltering: true,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    isPrimaryKey: false,
    field: 'currencyCode',
    headerText: "Currency",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    type: 'string',
    textAlign: "center"
  },
  {
    isPrimaryKey: false,
    field: 'employeeName',
    headerText: "personInCharge",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 250,
    headerTemplate,
    type: 'string'
  },
  {
    isPrimaryKey: false,
    field: 'note',
    headerText: "Note",
    visible: false,
    width: 300,
    minWidth: 250,
    maxWidth: 350,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  },
  {
    isPrimaryKey: true,
    field: 'status',
    headerText: "Status",
    textAlign: 'center',
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    template: statusTemplate,
    type: 'string',
    typeFilter: 'Checkbox',
    hideOperator: true
  }
]

export const renderColumnsDetail = ({
  listItemDetail, dataTable, typeModal
}: {
  listItemDetail: any,
  dataTable: any,
  typeModal: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<any>[] = [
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
      field: 'recordId',
      headerText: "Purchase order",
      editType: 'select',
      editEnable: true,
      visible: true,
      editSelectSettings: {
        options: listItemDetail,
        menuWidth: 500,
        validateOption: (row: any) => {
          return listItemDetail.filter((item: any) => !dataTable.find((a: any) => a.recordId === item.value && row.recordId !== item.value))
        }
      },
      template: (row) => row.rowData?.recordCode ?? '',
      headerTooltip: t("Purchase order") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'purchaseDate',
      type: 'datetime',
      editType: 'datetime',
      headerText: 'PurchaseDate',
      editEnable: false,
      template: (row: any) => formatDateTime(row.rowData.purchaseDate),
      headerTooltip: t("PurchaseDate") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'requestAmount',
      type: 'number',
      editType: 'numeric',
      editEnable: false,
      headerText: 'requestAmount',
      headerTooltip: t("requestAmount") as string,
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'requestAmountExchange',
      editType: 'numeric',
      type: 'number',
      editEnable: false,
      headerText: 'requestAmountExchange',
      headerTooltip: t("requestAmountExchange") as string,
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'amount',
      editType: 'numeric',
      type: 'number',
      editEnable: true,
      haveSum: true,
      headerText: 'PaymentAmount',
      headerTooltip: t("PaymentAmount") as string,
      width: 100,
      minWidth: 115,
      maxWidth: 130,
      textAlign: 'right'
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