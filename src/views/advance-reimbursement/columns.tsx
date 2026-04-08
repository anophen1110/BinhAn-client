import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { headerTemplate } from '@src/utility/Common'
import { numberOverseaMoneyTemplate } from "@src/utility/tableTemplate"
import { ColumnTable } from "es-grid-template"
import * as Icon from 'becoxy-icons'
import { typeDecimal } from '@src/utility/Utils'
import { t } from "i18next"
import { IFAdvanceReimbursementDetail } from "@src/domain/models/IAdvanceReimbursementDetail"

const filterOptions = { operator: 'contains', mode: 'Immediate' }
export const columnAdvanceReimbursement = () => {
  const columnsPrint: any[] = [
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
      field: 'description',
      headerText: "description",
      visible: true,
      width: 200,
      maxWidth: 400,
      minWidth: 200,
      fixedType: 'left'
    },
    {
      field: 'date',
      headerText: "voucherDate",
      textAlign: 'center',
      fixedType: 'left',
      visible: true,
      width: 150,
      maxWidth: 200,
      minWidth: 150
    },
    {
      field: 'amount',
      headerText: "AmountOfMoney",
      textAlign: 'right',
      editType: 'numeric',
      visible: true,
      width: 150,
      maxWidth: 300,
      minWidth: 150
    },
    {
      field: 'description',
      headerText: "Note",
      visible: true,
      width: 300,
      maxWidth: 500,
      minWidth: 300
    }
  ]
  return columnsPrint
}
export const headerPaymentColumns: IGridColumns[] = [
  {
    width: 20,
    type: 'checkbox',
    textAlign: 'center'
    //freeze: 'Left'
  },
  {
    isPrimaryKey: true,
    field: 'advanceRequestCode',
    headerText: "AdvanceRequestCode",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate,
    type: 'string',
    filter: filterOptions
    //freeze: 'Left'
  },

  {
    field: 'vendorName',
    headerText: "Supplier",
    visible: true,
    width: 200,
    maxWidth: 250,
    minWidth: 180,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'requestAmount',
    headerText: "Advance amount", 
    visible: true,
    width: 170,
    maxWidth: 170,
    minWidth: 170,
    headerTemplate,
    textAlign: 'Right',
    template: numberOverseaMoneyTemplate,
    type: 'number',
    typeFilter: 'Number'
  }
]
export const renderColumnDetail = ({
  typeModal
}: {
  typeModal: string
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumnsDetail: ColumnTable<IFAdvanceReimbursementDetail>[] = [
    {
      field: '#',
      headerText: 'NO',
      textAlign: 'center',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixed: 'left'
    },
    {
      field: 'advanceRequestCode',
      type:'string',
      headerText: 'AdvanceRequestCode',
      editEnable: false,
      headerTooltip: t("AdvanceRequestCode") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 300,
      textAlign: 'left',
      fixed: 'left'
    },
    {
      field: 'vendorName',
      type:'string',
      headerText: 'Supplier',
      editEnable: false,
      headerTooltip: t("Supplier") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 500,
      textAlign: 'left',
      fixed: 'left'
    },
    {
      field: 'accountName',
      type:'string',
      headerText: 'AccountName',
      editEnable: false,
      headerTooltip: t("AccountName") as string,
      width: 150,
      minWidth: 80,
      maxWidth: 250,
      textAlign: 'left'
    },
    {
      field: 'paymentMethodName',
      type:'string',
      headerText: 'Payment method',
      editEnable: false,
      headerTooltip: t("Payment method") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 200,
      textAlign: 'left'
    },
    {
      field: 'purchaseOrderCode',
      type:'string',
      headerText: 'ponumber',
      editEnable: false,
      headerTooltip: t("ponumber") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 200,
      textAlign: 'left'
    },
    {
      field: 'amountAdvance',
      type: 'number',
      editType: 'numeric',
      headerText: "Advance amount",
      editEnable: false,
      haveSum: true,
      headerTooltip: t("Advance amount") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 200,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      }
    },
    {
      field: 'invoiceNumber',
      type:'string',
      headerText: 'InvoiceNumber',
      editEnable: typeModal !== 'View',
      headerTooltip: t("InvoiceNumber") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 200,
      textAlign: 'left'
    },
    {
      field: 'invoiceDate',
      type: 'date',
      editType: 'date',
      editEnable: typeModal !== 'View',
      headerText: "InvoiceDate",
      visible: true,
      headerTooltip: t("InvoiceDate") as string,
      width: 120,
      minWidth: 80,
      maxWidth: 150,
      textAlign: 'center'
    },
    {
      field: 'description',
      type:'string',
      headerText: 'description',
      editEnable: typeModal !== 'View',
      headerTooltip: t("description") as string,
      width: 250,
      minWidth: 100,
      maxWidth: 500,
      textAlign: 'left'
    },
    {
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      headerText: "amount",
      editEnable: typeModal !== 'View',
      haveSum: true,
      headerTooltip: t("amount") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      }
    },
    {
      field: 'amountVariance',
      type: 'number',
      editType: 'numeric',
      headerText: "Excess deficiency",
      editEnable: typeModal !== 'View',
      haveSum: true,
      headerTooltip: t("Excess deficiency") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      }
    },
    {
      field: 'note',
      type:'string',
      headerText: 'Note',
      editEnable: typeModal !== 'View',
      headerTooltip: t("Note") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 500,
      textAlign: 'left'
    },
    {
      field: 'command',
      textAlign: "center",
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      fixedType: 'right',
      commandItems,
      visible: typeModal !== 'View'
    }
  ]
  return headerColumnsDetail
}