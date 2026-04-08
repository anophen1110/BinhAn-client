import {Fragment} from "react"
import { IColumnTable } from "react-table-edit"
import { ColumnTable } from "es-grid-template"
import { typeDecimal } from '@src/utility/Utils'
import { IFAdvanceRequestDetail } from "@src/domain/models/IAdvanceRequestDetail"
import { t } from "i18next"
import * as Icon from 'becoxy-icons'
import { columnsSelectTable_AccountNumber2, columnsSelectTable_Img_Code_Name, columnsSelectTable_Key_Label } from "@src/utility/selectTable"

export const columnAdvanceRequest = () => {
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
      field: 'purchaseOrderCode',
      headerText: "Purchase order",
      visible: true,
      width: 200,
      maxWidth: 400,
      minWidth: 200,
      fixedType: 'left'
    },
    {
      field: 'purchaseDate',
      headerText: "PurchaseDate",
      textAlign: 'center',
      fixedType: 'left',
      visible: true,
      width: 150,
      maxWidth: 200,
      minWidth: 150
    },
    // {
    //   field: 'currencyCode',
    //   headerText: "Currency",
    //   visible: true,
    //   width: 100,
    //   maxWidth: 100,
    //   minWidth: 100,
    //   type: 'string'
    // },
    {
      field: 'amount',
      headerText: "totalAmount",
      textAlign: 'right',
      visible: true,
      width: 150,
      maxWidth: 300,
      minWidth: 150
    },
    // {
    //   field: 'amountExchange',
    //   headerText: "totalAmountExchange",
    //   textAlign: 'right',
    //   type: 'number',
    //   typeFilter: 'Number',
    //   visible: true,
    //   allowFiltering: false,
    //   allowSorting: false,
    //   width: 200,
    //   maxWidth: 400,
    //   minWidth: 200,
    //   format: {
    //     decimalScale: typeDecimal('quantity')
    //   }
    // }, 
    // {
    //   field: 'requestedAmount',
    //   headerText: "requestedAmount",
    //   textAlign: 'right',
    //   visible: true,
    //   allowFiltering: false,
    //   allowSorting: false,
    //   width: 150,
    //   maxWidth: 300,
    //   minWidth: 150,
    //   format: {
    //     decimalScale: typeDecimal('quantity')
    //   }
    // },
    // {
    //   field: 'advanceAmount',
    //   headerText: "amountPaid",
    //   textAlign: 'right',
    //   type: 'number',
    //   typeFilter: 'Number',
    //   visible: true,
    //   width: 150,
    //   maxWidth: 300,
    //   minWidth: 150,
    //   format: {
    //     decimalScale: typeDecimal('quantity')
    //   }
    // }, 
    // {
    //   field: 'advanceAmountExchange',
    //   headerText: "amountPaidExchange",
    //   textAlign: 'right',
    //   visible: true,
    //   allowFiltering: false,
    //   allowSorting: false,
    //   width: 200,
    //   maxWidth: 400,
    //   minWidth: 200,
    //   format: {
    //     decimalScale: typeDecimal('quantity')
    //   }
    // }, 
    {
      field: 'requestType',
      headerText: "Request type",
      visible: true,
      width: 140,
      maxWidth: 200,
      minWidth: 140
    },
    {
      field: 'requestPercent',
      headerText: "Request percent",
      textAlign: 'right',
      visible: true,
      width: 120,
      maxWidth: 200,
      minWidth: 120
    },
    {
      field: 'requestAmount',
      headerText: "requestAmount",
      textAlign: 'right',
      visible: true,
      width: 150,
      maxWidth: 300,
      minWidth: 150
    }, 
    // {
    //   field: 'requestAmountExchange',
    //   headerText: "requestAmountExchange",
    //   textAlign: 'right',
    //   visible: true,
    //   allowFiltering: false,
    //   allowSorting: false,
    //   width: 200,
    //   maxWidth: 400,
    //   minWidth: 200,
    //   format: {
    //     decimalScale: typeDecimal('quantity')
    //   }
    // }, 
    {
      field: 'note',
      headerText: "Note",
      visible: true,
      width: 300,
      maxWidth: 500,
      minWidth: 300
    }
  ]
  return columnsPrint
}

export const renderColumnDetail = ({
  typeModal,
  watch,
  optionBank,
  optionAccountNumber,
  optionPaymentMethod,
  optionType,
  optionTypeObject,
  optionObject,
  loadOptionsObject,
  optionCompletion
}: {
  typeModal: string,
  watch: any,
  optionBank: any[],
  optionAccountNumber: any[],
  optionPaymentMethod: any[],
  optionType: any[],
  optionTypeObject: any[],
  optionObject: any[],
  loadOptionsObject: any,
  optionCompletion: any[]
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumnsDetail: ColumnTable<IFAdvanceRequestDetail>[] = [
    {
      field: 'id',
      visible: false
    },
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
      field: 'vendorName',
      editType: 'text',
      headerText: 'Vendor',
      editEnable: false,
      headerTooltip: t("Vendor") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'typeObject',
      editType: 'select',
      headerText: 'Identity',
      editSelectSettings: {
        options: optionTypeObject,
        menuWidth: 300,
        fieldKey: 'value',
        inputKey: 'label'
      },
      template: (record) => {
        return <Fragment>{optionTypeObject.find((a: any) => a.value === record.rowData?.typeObject)?.label ?? ''}</Fragment>
      },
      editEnable: true,
      headerTooltip: t("Identity") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'objectCode',
      editType: 'selectTable',
      headerText: 'ObjectReceive',
      editSelectSettings: {
        options: optionObject,
        columns: columnsSelectTable_Img_Code_Name,
        menuWidth: 500,
        fieldKey: 'key',
        inputKey: 'label',
        loadOptions: (a: any, b: any) => loadOptionsObject(a, b)
      },
      template: (record) => {
        return <>{record.rowData?.objectName ?? ''}</>
      },
      editEnable: true,
      headerTooltip: t("ObjectReceive") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'vendorBankNumber',
      editType: optionAccountNumber.length > 0 ? 'selectTable' : 'text',
      headerText: 'AccountNumber',
      editSelectSettings: {
        options: optionAccountNumber,
        columns: columnsSelectTable_AccountNumber2,
        menuWidth: 500,
        fieldKey: 'value',
        inputKey: 'label',
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      },
      editEnable: true,
      headerTooltip: t("AccountNumber") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'vendorBankOwner',
      editType: 'text',
      headerText: 'AccountName',
      editEnable: true,
      headerTooltip: t("AccountName") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'vendorBankCode',
      editType: 'selectTable',
      headerText: 'Bank',
      editSelectSettings: {
        options: optionBank,
        columns: columnsSelectTable_Key_Label,
        menuWidth: 500,
        fieldKey: 'key',
        inputKey: 'label'
      },
      template: (record) => {
        return <>{record.rowData?.vendorBankName ?? ''}</>
      },
      editEnable: true,
      headerTooltip: t("Bank") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'paymentMethodCode',
      editType: 'select',
      headerText: 'paymentMethod',
      editSelectSettings: {
        options: optionPaymentMethod,
        menuWidth: 300,
        fieldKey: 'key',
        inputKey: 'label',
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      },
      template: (record) => {
        return <>{record.rowData?.paymentMethodName ?? ''}</>
      },
      editEnable: true,
      headerTooltip: t("paymentMethod") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'purchaseOrderCode',
      editType: 'text',
      headerText: 'ponumber',
      editEnable: false,
      headerTooltip: t("ponumber") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'purchaseDate',
      headerText: "orderDate",
      type: 'date',
      editType: 'date',
      textAlign: 'center',
      visible: true,
      headerTooltip: t("orderDate") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'requestType',
      editType: 'select',
      headerText: 'requestType',
      editSelectSettings: {
        options: optionType,
        menuWidth: 300,
        fieldKey: 'value',
        inputKey: 'label'
      },
      template: (record) => {
        return <Fragment>{optionType.find((a: any) => a.value === record.rowData?.requestType)?.label ?? ''}</Fragment>
      },
      editEnable: true,
      headerTooltip: t("requestType") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'amount',
      type: 'number',
      editType: 'numeric',
      headerText: 'TotalMoneyPaymnet',
      editEnable: false,
      haveSum: true,
      headerTooltip: t("TotalMoneyPaymnet") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'requestPercent',
      type: 'number',
      editType: 'numeric',
      headerText: 'AdvancePercent',
      editEnable: (rowData: any) => {
        return rowData.requestType === 0
      },
      haveSum: false,
      headerTooltip: t("AdvancePercent") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('overseaMoney')
      }
    },
    {
      field: 'requestAmount',
      type: 'number',
      editType: 'numeric',
      headerText: 'AdvanceRequestAmount',
      editEnable: true,
      haveSum: true,
      headerTooltip: t("AdvanceRequestAmount") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'advanceAmount',
      type: 'number',
      editType: 'numeric',
      headerText: 'amountPaid',
      editEnable: true,
      haveSum: true,
      visible:typeModal === 'View',
      headerTooltip: t("amountPaid") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'status',
      editType: 'text',
      headerText: 'AdvanceReimbursementStatus',
      template: (record) => {
        return <Fragment>{optionCompletion.find((a: any) => a.value === record.rowData?.status)?.label ?? ''}</Fragment>
      },
      editEnable: false,
      visible: typeModal === 'View',
      headerTooltip: t("AdvanceReimbursementStatus") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'command',
      textAlign: "center",
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      fixedType: 'right',
      commandItems,
      visible: typeModal === 'Edit'
    }
  ]
  return headerColumnsDetail
}