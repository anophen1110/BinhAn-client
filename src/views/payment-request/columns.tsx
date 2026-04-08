// import initialAbility from '@configs/acl/initialAbility'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { dateTimeTemplate, numberUnitpriceOverseaTemplate } from "@src/utility/tableTemplate"
import { IColumnTable } from "react-table-edit"
import { ColumnTable } from "es-grid-template"
import { IFAdvanceRequestDetail } from "@src/domain/models/IAdvanceRequestDetail"
import { typeDecimal } from "@src/utility/Utils"
import { IFAdvanceRequestAttach } from '@src/domain/models/IAdvanceRequestAttach'
import * as Icon from 'becoxy-icons'
import { t } from 'i18next'
import { IFAdvanceRequestDeduction } from '@src/domain/models/IAdvanceRequestDeduction'
import { IFAdvanceRequestInvoice } from '@src/domain/models/IAdvanceRequestInvoice'
import { columnsSelectTable_Code_Name, columnsSelectTable_Key_Label } from '@src/utility/selectTable'

export const columnPaymentRequest = () => {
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
      field: 'textField1',
      headerText: "Nội dung",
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
      field: 'requestAmount',
      headerText: "requestAmount",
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
      field: 'note',
      headerText: "Note",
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

export const renderColumnsDetail = ({
  watch,
  isPayment,
  optionRequestType,
  optionCurrency,
  optionVendor,
  isPaymentRequestTax,
  isPaymentbefore,
  isPaymentRequestPurchase,
  ispurchaseForm,
  typeModal
}: {
  watch: any,
  isPaymentRequestPurchase: boolean,
  isImportWarehousePayment: boolean,
  isPaymentRequestTax: boolean,
  isPaymentbefore: boolean,
  isPayment: boolean,
  ispurchaseForm?: number,
  optionRequestType: any,
  optionCurrency: any
  optionVendor: any
  typeModal: any
}) => {
  const commandItems: any = [
    {
      id: 'ATTACHFILE',
      title: '',
      icon: <Icon.Paperclip fontSize={16} />,
      tooltip: "Đính kèm file ",
      template:(e:any) => {
        return (<div
          style={{ position: 'relative', display: 'inline-block', cursor: 'pointer', paddingRight:20 }}
        >
          <Icon.Paperclip fontSize={15} />
          <span style={{ position: 'absolute', fontSize:13 }}>{`(${e.file?.length  ?? 0})`}</span>
        </div>)
      }},
    { id: 'DELETE', title: '', visible: typeModal !== 'View', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }
  ]

  const headerColumns: ColumnTable<IFAdvanceRequestDetail>[] = [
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
      field: 'purchaseOrderCode',
      editType: 'text',
      headerText: 'Purchase order',
      editEnable: false,
      headerTooltip: t("Purchase order") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'purchaseDate',
      headerText: "PurchaseDate",
      editEnable: false,
      type: 'date',
      editType: 'date',
      textAlign: 'center',
      visible: true,
      headerTooltip: t("PurchaseDate") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'textField4',
      editType: 'text',
      headerText: 'CustomsDeclarationNumber',
      editEnable: false,
      visible: isPaymentRequestTax,
      headerTooltip: t("CustomsDeclarationNumber") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'declarationDate',
      editType: 'date',
      type: 'date',
      headerText: 'DeclarationDate',
      editEnable: false,
      visible: isPaymentRequestTax,
      headerTooltip: t("DeclarationDate") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'textField6',
      editType: 'text',
      headerText: 'Bill of lading number',
      editEnable: false,
      visible: isPaymentRequestTax,
      headerTooltip: t("Bill of lading number") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'textField1',
      editType: 'text',
      headerText: isPaymentRequestPurchase ? 'costContent' : 'paymentContent',
      visible: !isPaymentRequestTax,
      editEnable: true,
      headerTooltip: t(isPaymentRequestPurchase ? 'costContent' : "paymentContent") as string,
      width: 250,
      minWidth: 150
    },
    {
      field: 'decimalField2',
      type:'number',
      editType: 'numeric',
      headerText: 'orderValue',
      editEnable: false,
      haveSum: true,
      visible: isPaymentRequestPurchase,
      headerTooltip: t('orderValue') as string,
      width: 200,
      minWidth: 100,
      maxWidth: 500,
      textAlign: 'right',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'amount',
      type:'number',
      editType: 'numeric',
      headerText: isPaymentRequestPurchase ? 'TotalAmountCost' : isPaymentRequestTax ? 'TotalAmountTaxDonate' : 'TotalAmountOrder',
      editEnable: false,
      haveSum: true,
      visible: true,
      headerTooltip: t(isPaymentRequestPurchase ? 'TotalAmountCost' : isPaymentRequestTax ? 'TotalAmountTaxDonate' : 'TotalAmountOrder') as string,
      width: 200,
      minWidth: 100,
      maxWidth: 500,
      textAlign: 'right',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'amountOk',
      type: 'number',
      editType: 'numeric',
      headerText: 'AmountPreviousDNTT',
      editEnable: false,
      haveSum: true,
      visible: false,
      headerTooltip: t("AmountPreviousDNTT") as string,
      width: 210,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'advanceAmount',
      type:'number',
      editType: 'numeric',
      headerText: 'TotalImportValue',
      editEnable: false,
      haveSum: true,
      visible: isPayment,
      headerTooltip: t("TotalImportValue") as string,
      width: 180,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'amountPayment',
      type:'number',
      editType: 'numeric',
      headerText:'AmountNotDNTT',
      editEnable: false,
      haveSum: true,
      visible: !isPaymentRequestTax,
      headerTooltip:  t("AmountNotDNTT") as string,
      width: 190,
      minWidth: 100,
      maxWidth: 250,
      textAlign: 'right',
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'textField5',
      editType: 'text',
      headerText: 'VAT',
      textAlign: 'center',
      visible: isPaymentRequestPurchase,
      editEnable: false,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'requestType', // loại đề nghị
      headerText: "Request type",
      editType: 'select',
      editEnable: true,
      visible: !isPaymentRequestTax,
      editSelectSettings: {
        options: optionRequestType,
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 200
      },
      template: (record) => optionRequestType.find((a: any) => a.value === record.rowData.requestType)?.label ?? '',
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    { // chiết khấu
      field: 'requestPercent',
      type: 'number',
      editType: 'numeric',
      haveSum: false,
      visible: !isPaymentRequestTax,
      editEnable: ((item: any) => item.requestType === 0),
      headerText: 'Request percent', //% đề nghị
      format: {
        decimalScale: typeDecimal('overseaMoney')
      },

      width: 150,
      minWidth: 150,
      maxWidth: 200,
      textAlign: 'right'
    },
    {
      field: 'requestAmount', // số tiền đề nghị
      type: 'number',
      editType: 'numeric',
      headerText: "requestAmount",
      textAlign: 'right',
      haveSum: true,
      visible: !isPaymentRequestTax,
      editEnable: ((item: any) => item.requestType === 1),
      width: 170,
      minWidth: 100,
      maxWidth: 600,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('unitPriceOversea')
      }
    },
    {
      field: 'decimalField1', // Phí chuyển tiền
      type: 'number',
      editType: 'numeric',
      headerText: "Transfer money",
      textAlign: 'right',
      haveSum: true,
      visible: (isPayment || isPaymentbefore) && ispurchaseForm === 1,
      editEnable: true,
      width: 170,
      minWidth: 100,
      maxWidth: 600,
      format: {
        decimalScale: typeDecimal('overseaMoney')
      }
    },
    {
      field: 'currencyCode', // Tiền tệ
      headerText: "Currency",
      editType: 'select',
      editEnable: true,
      visible: isPaymentRequestPurchase ? false : (ispurchaseForm === 1 && !isPaymentRequestTax),
      editSelectSettings: {
        options: optionCurrency,
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 200
      },
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'textField2',
      editType: 'text',
      headerText: 'SaleOrderNumber',
      editEnable: false,
      visible: !isPaymentRequestPurchase && !isPaymentRequestTax,
      headerTooltip: t("SaleOrderNumber") as string,
      width: 170,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'textField3',
      editType: 'text',
      headerText: 'Customer',
      editEnable: false,
      visible: !isPaymentRequestPurchase && !isPaymentRequestTax,
      headerTooltip: t("Customer") as string,
      width: 300,
      minWidth: 150
    },
    {
      field: 'vendorCode',
      editType: 'selectTable',
      headerText: 'Vendor',
      editSelectSettings: {
        options: optionVendor,
        columns: columnsSelectTable_Code_Name,
        menuWidth: 500,
        fieldKey: 'value',
        inputKey: 'label'
      },
      editEnable: ispurchaseForm !== 1,
      visible: ispurchaseForm === 1,
      template: (record) => {
        return <>{record.rowData?.vendorName ?? ''}</>
      },
      headerTooltip: t("Bank") as string,
      width: 300,
      minWidth: 150
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 250,
      minWidth: 200,
      maxWidth: 350
    },
    {
      field: 'command',
      headerText: '',
      textAlign: "center",
      fixedType: 'right',
      width: 100,
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsAttach = ({
  watch, isImportWarehousePayment
}: {
  watch: any,
  isImportWarehousePayment: any
}) => {
  const headerColumns: ColumnTable<IFAdvanceRequestAttach>[] = [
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
      field: 'purchaseOrderCode',
      editType: 'text',
      headerText: 'ponumber',
      headerTooltip: t("ponumber") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'productCodeNcc',
      editType: 'text',
      headerText: 'ProductCodeNCC',
      headerTooltip: t("ProductCodeNCC") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'productNameNcc',
      editType: 'text',
      headerText: 'ProductNameNCC',
      headerTooltip: t("ProductNameNCC") as string,
      width: 250,
      minWidth: 200,
      maxWidth: 350
    },
    {
      field: 'productCode',
      editType: 'text',
      headerText: 'ProductCodeNB',
      headerTooltip: t("ProductCodeNB") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'productName',
      editType: 'text',
      headerText: 'ProductNameNB',
      headerTooltip: t("ProductNameNB") as string,
      width: 250,
      minWidth: 200,
      maxWidth: 350
    },
    {
      field: 'quantity',
      type:'number',
      editType: 'numeric',
      headerText: 'QtyPO',
      haveSum: true,
      headerTooltip: t("QtyPO") as string,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'quantityActualImport',
      type:'number',
      editType: 'numeric',
      headerText: 'QuantityGoods',
      haveSum: true,
      headerTooltip: t("QuantityGoods") as string,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'quantityOk',
      type:'number',
      editType: 'numeric',
      headerText: 'QuantityOK',
      haveSum: true,
      visible: !isImportWarehousePayment,
      headerTooltip: t("QuantityOK") as string,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'quantityImport',
      type:'number',
      editType: 'numeric',
      headerText: 'QtyImport',
      haveSum: true,
      visible: isImportWarehousePayment,
      headerTooltip: t("QtyImport") as string,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'unitPrice',
      type:'number',
      editType: 'numeric',
      headerText: 'UnitPrice',
      haveSum: true,
      visible: !isImportWarehousePayment,
      headerTooltip: t("UnitPrice") as string,
      textAlign: 'right',
      width: 170,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('unitPriceExchange') : typeDecimal('unitPriceOversea') 
      }
    },
    {
      field: 'amount',
      type:'number',
      editType: 'numeric',
      headerText: 'AmountPO',
      haveSum: true,
      visible: isImportWarehousePayment,
      headerTooltip: t("AmountPO") as string,
      textAlign: 'right',
      width: 170,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'amountImport',
      type:'number',
      editType: 'numeric',
      headerText: isImportWarehousePayment ? 'AmountImport' : 'Into money',
      haveSum: true,
      headerTooltip: isImportWarehousePayment ? t("AmountImport") as string : t("Into money") as string,
      textAlign: 'right',
      width: 170,
      minWidth: 100,
      maxWidth: 200,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      }
    },
    {
      field: 'invoiceCode',
      editType: 'text',
      headerText: 'InvoiceNumber',
      visible: isImportWarehousePayment,
      headerTooltip: t("InvoiceNumber") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'invoiceDate',
      headerText: "InvoiceDate",
      type: 'date',
      editType: 'date',
      textAlign: 'center',
      visible: isImportWarehousePayment,
      headerTooltip: t("InvoiceDate") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'importCode',
      editType: 'text',
      headerText: 'ImportCode',
      visible: isImportWarehousePayment,
      headerTooltip: t("ImportCode") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsDeduction = ({
  optionDocumentType, watch
}: {
  optionDocumentType: any,
  watch: any
}) => {
  const headerColumns: ColumnTable<IFAdvanceRequestDeduction>[] = [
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
      field: 'voucherTypeCode',
      editType: 'select',
      headerText: 'voucherType',
      editSelectSettings: {
        options: optionDocumentType,
        menuWidth: 300,
        fieldKey: 'label',
        inputKey: 'label'
      },
      editEnable: true,
      headerTooltip: t("voucherType") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'voucherNumber',
      editType: 'text',
      headerText: 'voucherNumber',
      editEnable: true,
      headerTooltip: t("voucherNumber") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'voucherDate',
      headerText: "voucherDate",
      type: 'date',
      editType: 'date',
      textAlign: 'center',
      visible: true,
      editEnable: true,
      headerTooltip: t("voucherDate") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'amount',
      editType: 'numeric',
      type: 'number',
      headerText: 'AmountOfMoney',
      textAlign: 'right',
      editEnable: true,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      },
      headerTooltip: t("AmountOfMoney") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 250,
      minWidth: 200,
      maxWidth: 350
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsInvoice = ({
  optionCurrency, watch
}: {
  optionCurrency: any,
  watch: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<IFAdvanceRequestInvoice>[] = [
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
      field: 'voucherTypeId',
      editType: 'text',
      headerText: 'voucherType',
      editEnable: false,
      headerTooltip: t("voucherType") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'invoiceNumber',
      editType: 'text',
      headerText: 'InvoiceNumber',
      editEnable: false,
      headerTooltip: t("InvoiceNumber") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'invoiceDate',
      headerText: "InvoiceDate",
      type: 'date',
      editType: 'date',
      textAlign: 'center',
      visible: true,
      headerTooltip: t("InvoiceDate") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'totalValueImport',
      editType: 'numeric',
      headerText: 'TotalValueImport',
      editEnable: false,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      },
      headerTooltip: t("TotalValueImport") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'totalAmountInvoice',
      editType: 'numeric',
      headerText: 'TotalAmountInvoice',
      editEnable: true,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      },
      headerTooltip: t("TotalAmountInvoice") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'currencyCode',
      editType: 'selectTable',
      headerText: 'MoneyType',
      editSelectSettings: {
        columns: columnsSelectTable_Key_Label,
        options: optionCurrency,
        menuWidth: 300,
        fieldKey: 'key',
        inputKey: 'key'
      },
      editEnable: true,
      headerTooltip: t("MoneyType") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'totalValueRequest',
      editType: 'numeric',
      headerText: 'TotalValueDNTT',
      editEnable: false,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      },
      headerTooltip: t("TotalValueDNTT") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'totalAmountRequest',
      editType: 'numeric',
      headerText: 'TotalAmountDNTT',
      editEnable: false,
      format: {
        decimalScale: watch('currencyCode') === 'VND' ? typeDecimal('exchangeMoney') : typeDecimal('overseaMoney')
      },
      headerTooltip: t("TotalAmountDNTT") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 250,
      minWidth: 200,
      maxWidth: 350
    },
    {
      field: 'command',
      headerText: 'Controller',
      visible: true,
      textAlign: "center",
      fixedType: 'right',
      headerTooltip: t("Controller") as string,
      width: 100,
      minWidth: 100,
      maxWidth: 100,
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const paymentRequestTaxSideBar: IGridColumns[] = [
  {
    width: 40,
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: 'ponumber',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'customsDeclarationNumber',
    headerText: 'DeclarationNumber',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'date',
    headerText: 'DeclarationDate',
    type: 'date',
    clipMode:'EllipsisWithTooltip',
    textAlign: 'Center',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 400,
    template: dateTimeTemplate
  },
  {
    field: 'costName',
    headerText: 'Cost name',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 250,
    minWidth: 150,
    maxWidth: 350
  },
  {
    field: 'amountCost',
    headerText: "AmountOfMoney",
    clipMode:'EllipsisWithTooltip',
    textAlign: 'right',
    visible: true,
    width: 150,
    minWidth: 60,
    maxWidth: 400,
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'billOfLadingNumber',
    headerText: 'Bill of lading number',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  }
]

export const paymentRequestPurchaseSideBar: IGridColumns[] = [
  {
    width: 40,
    field: 'checkbox',
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: 'ponumber',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'costName',
    headerText: 'costContent',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 250,
    minWidth: 150,
    maxWidth: 350
  },
  {
    field: 'amountCost',
    headerText: "Cost amount",
    clipMode:'EllipsisWithTooltip',
    textAlign: 'right',
    visible: true,
    width: 150,
    minWidth: 60,
    maxWidth: 400,
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'tax',
    headerText: "VAT",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 100
  },
  {
    field: 'totalAmountPaid',
    headerText: "AmountVAT",
    clipMode:'EllipsisWithTooltip',
    textAlign: 'right',
    visible: true,
    width: 150,
    minWidth: 60,
    maxWidth: 400,
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'totalAmount',
    headerText: "AmountOfMoney",
    clipMode:'EllipsisWithTooltip',
    textAlign: 'right',
    visible: true,
    width: 150,
    minWidth: 60,
    maxWidth: 400,
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'amountCost',
    headerText: "AmountNotPurchase",
    clipMode:'EllipsisWithTooltip',
    textAlign: 'right',
    visible: true,
    width: 150,
    minWidth: 60,
    maxWidth: 400,
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'vendorName',
    headerText: 'Supplier',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 350,
    minWidth: 350,
    maxWidth: 400
  }
]