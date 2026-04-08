import {Fragment, useContext} from "react"
import { statusObjApproved, statusObjDefault} from "@src/domain/constants/constantSelect"
import { Badge } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { approvedStatusTemplate, headerTemplate } from "@utils/Common"
import { ImportWarehouseContext } from './useContext'
import { connectString } from '@src/utility/context/map-object'
import { dateTimeTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate, widthColumnProduct } from "@src/utility/tableTemplate"
import { formatDate, numericFormatted, typeDecimal } from "@src/utility/Utils"
import { IBeColumnTable } from "be-table-template"
import * as Icon from 'becoxy-icons'
import { t } from "i18next"
import { ColumnTable } from "es-grid-template"
import { IImportWarehouseDetail } from "@src/domain/models/IImportWarehouse"
import { columnsSelectTable_Product } from "@src/utility/selectTable"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { getOption } from "@src/utility/stores/getOption"

export const receiptStatusTemplate = (props: any) => {
  const {t} = useTranslation()
  const ReceiptStatus = getOption({ name: 'TRANG_THAI_NHAN_HANG' })
  return (
    <Badge className='text-capitalize' color={statusObjApproved[props.receiptStatus]} pill>
      {t(ReceiptStatus.find((a: any) => a.value === props.receiptStatus)?.label ?? '')}
    </Badge>
  )
}

const filterOptions = { operator: 'contains', mode: 'Immediate' }
export const headerColumns: IGridColumns[] = [
  {
    field: 'code',
    headerText: "requestNumber",
    visible: true,
    width: 150,
    maxWidth: 240,
    minWidth: 150,
    freeze: 'Left',
    clipMode: 'EllipsisWithTooltip',
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 350,
    maxWidth: 500,
    minWidth: 300,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'requestDate',
    headerText: "requestDate",
    visible: true,
    width: 150,
    maxWidth: 230,
    minWidth: 150,
    typeFilter: 'DateRange',
    textAlign: 'Center',
    clipMode: 'EllipsisWithTooltip',
    hideOperator: true,
    headerTemplate,
    template: dateTimeTemplate
  },
  {
    field: 'orderCode',
    headerText: "ponumber",
    visible: true,
    width: 150,
    maxWidth: 240,
    minWidth: 150,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'warehouseName',
    headerText: "Warehouse",
    visible: true,
    width: 160,
    maxWidth: 260,
    minWidth: 160,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  // {
  //   isPrimaryKey: true,
  //   field: 'deliveryMethodName',
  //   headerText: "deliveryMethod",
  //   visible: true,
  //   width: 120,
  //   maxWidth: 150,
  //   minWidth: 120,
  //   headerTemplate
  // },
  {
    isPrimaryKey: true,
    field: 'shippingMethodName',
    headerText: "shippingMethod",
    visible: true,
    width: 200,
    maxWidth: 250,
    minWidth: 200,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  // {
  //   isPrimaryKey: true,
  //   field: 'expectedDate',
  //   headerText: "expectedDate",
  //   visible: true,
  //   width: 150,
  //   maxWidth: 230,
  //   minWidth: 150,
  //   typeFilter: 'DateRange',
  //   textAlign: 'Center',
  //   clipMode: 'EllipsisWithTooltip',
  //   hideOperator: true,
  //   headerTemplate,
  //   template: dateTemplate
  // },
  {
    isPrimaryKey: true,
    field: 'asnCode',
    headerText: "AsnCode",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    type: 'string',
    filter: filterOptions,
    width: 150,
    maxWidth: 250,
    minWidth: 150,
    headerTemplate
  },
  {
    isPrimaryKey: false,
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 150,
    maxWidth: 200,
    minWidth: 150,
    textAlign: 'center',
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: approvedStatusTemplate,
    typeFilter: 'Checkbox',
    hideOperator: true
  },
  {
    field: 'receiptStatus',
    headerText: "importWarehouseStatus",
    visible: true,
    width: 170,
    maxWidth: 250,
    minWidth: 170,
    textAlign: 'center',
    template: receiptStatusTemplate,
    typeFilter: 'Checkbox',
    hideOperator: true,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  }
]

const styleCus = {
  width: '17px',
  height: '17px',
  display: 'flex',
  justifyContent: 'center',
  borderRadius: '10px',
  alignItems: 'center',
  marginLeft: '10px',
  cursor: 'pointer'
}
export const UPLTemplate = (props: any) => {
  const {
    setDataSetIW,
    handleModalIW
  } = useContext(ImportWarehouseContext)
  return (
    <div>
      <div className="d-flex justify-content-end">
        <div>
          {numberQuantityTemplate(props)}
        </div>
        <div onClick={() => {
          setDataSetIW((old: any) => ({ ...old, inventory: {...props} }))
          handleModalIW('inventory')
        }} color='light' style={styleCus} className='e-outline b-1'>
        i
        </div>
      </div>
    </div>
  )
}

const templateProduct = (props:any) => {
  return <Fragment>
    {`${props.productCode} - ${props.productName}`}
  </Fragment>
}

export const headerPurchaseProductColumns: IGridColumns[] = [
  {
    width: 40,
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    field: 'purchaseOrderCode',
    headerText: 'ponumber',
    visible: true,
    isPrimaryKey: true,
    clipMode:'EllipsisWithTooltip',
    width: 150,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'purchaseDate',
    headerText: 'PurchaseDate',
    clipMode:'EllipsisWithTooltip',
    textAlign: 'Center',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 400,
    template: dateTimeTemplate
  },
  {
    field: 'productName',
    headerText: "Product",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 300,
    maxWidth: 550,
    minWidth: 150,
    headerTemplate,
    template: templateProduct
  },
  {
    field: 'quantity',
    headerText: "Quantity",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    textAlign: 'right',
    width: 100,
    minWidth: 50,
    maxWidth: 300,
    template: numberQuantityTemplate
  },
  {
    field: 'quantityImported',
    headerText: "Requested quantity",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    textAlign: 'right',
    width: 100,
    minWidth: 50,
    maxWidth: 300,
    template: numberQuantityTemplate
  },
  {
    field: 'unitPrice',
    headerText: "unitPrice",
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
    headerText: 'amount',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 120,
    minWidth: 80,
    maxWidth: 400,
    textAlign: 'right',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'warehouseName',
    headerText: "Warehouse",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 400
  },
  {
    field: 'status',
    headerText: 'Status',
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 100,
    minWidth: 80,
    maxWidth: 200,
    textAlign: 'center',
    template: approvedStatusTemplate
  }
]

export const headerImportProductColumns: IBeColumnTable[] = [
  
  {
    field: '',
    headerText: 'STT',
    textAlign: 'center',
    headerTextAlign: 'center',
    template: (props: any) => {
      return (props.indexRow + 1)
    },
    fixedType: 'left',
    width: 50,
    minWidth: 50,
    maxWidth: 50
  }, {
    field: 'productCode',
    headerText: "productCode",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 250,
    fixedType: 'left',
    type: 'string'
  },
  {
    field: 'productName',
    headerText: "productName",
    visible: true,
    width: 300,
    maxWidth: 500,
    minWidth: 200,
    fixedType: 'left',
    type: 'string'
  },
  {
    field: 'origin',
    headerText: "origin",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 250,
    type: 'string'
  },
  {
    field: 'purchaseOrderCode',
    headerText: "Purchase order",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 350,
    type: 'string'
  },
  {
    field: 'stockQuantity',
    headerText: "stockQuantity",
    visible: true,
    width: 140,
    minWidth: 100,
    maxWidth: 250,
    allowFiltering: false,
    allowSorting: false
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    type: 'string'
  },
  {
    field: 'quantityOrder',
    headerText: "quantityOrder",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    type: 'number',
    typeFilter: 'Number',
    allowFiltering: false,
    allowSorting: false,
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'quantityRequest',
    headerText: "quantityRequest",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    type: 'number',
    typeFilter: 'Number',
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'quantityImported',
    headerText: "quantityImportActual",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    type: 'number',
    typeFilter: 'Number',
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'expectedDate',
    headerText: "expectedDate",
    visible: true,
    textAlign: 'center',
    width: 150,
    minWidth: 150,
    maxWidth: 300,
    type: 'date'
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 300,
    minWidth: 300,
    maxWidth: 500,
    type: 'string'
  }
]
const templateError = (props: any) => {
  const { t } = useTranslation()

  const data = props[props.column.field]?.map((a: string) => connectString(t, a.split(' ')))

  return (
    <Fragment>
      <div style={{color:'red'}}>
        {data?.length === 0 ? '' : data.map((item:any, index:any) => (
          <div key={index}>{item}</div>
        ))}
      </div>
    </Fragment>
  )
}
export const headerColumnsExcel: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'row',
    headerText: "Row",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 60,
    freeze: 'Left',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'errors',
    headerText: "Listerror",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    freeze: 'Left',
    width: 300,
    maxWidth:400,
    minWidth:200,
    headerTemplate,
    template: templateError
  },
  {
    field: 'productCode',
    headerText: "productCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  
  },
  {
    field: 'productName',
    headerText: "productName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    headerTemplate
  
  }, {
    field: 'unitCode',
    headerText: "unitCode",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate

  },
  {
    field: 'unitName',
    headerText: "UnitName",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate
  
  },
  {
    isPrimaryKey: true,
    field: 'quantityRequest',
    headerText: "quantityRequest",
    clipMode: "EllipsisWithTooltip",
    type: 'number',
    textAlign:'right',
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    isPrimaryKey: true,
    field: 'expectedDate',
    headerText: "deliveryDate",
    clipMode: "EllipsisWithTooltip",
    textAlign:'center',
    type: 'string',
    visible: true,
    width: 170,
    maxWidth: 170,
    minWidth: 170,
    headerTemplate,
    template: (props:any) => {
      return props?.expectedDate ? formatDate(props?.expectedDate) : ''
    }
  },
  {
    isPrimaryKey: true,
    field: 'note',
    headerText: "Note",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 150,
    maxWidth: 250,
    minWidth: 100,
    headerTemplate
  }
]

export const columnImportWarehouse = () => {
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
      field: 'productCode',
      type: 'text',
      headerText: 'productCode',
      width: 150,
      minWidth: 150,
      maxWidth: 250,
      fixedType: 'left'
    },
    {
      field: 'productName',
      headerText: "productName",
      type: 'text',
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 450,
      fixedType: 'left'
    },
    {
      field: 'origin',
      headerText: "origin",
      type: 'text',
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'purchaseOrderCode',
      headerText: "Purchase order",
      type: 'text',
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'stockQuantity',
      headerText: "StockQuantity",
      type: 'numeric',
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'unitName',
      headerText: "Unit",
      type: 'text',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'quantityOrder',
      headerText: "quantityOrder",
      type: 'numeric',
      haveSum: true,
      editEnable: false,
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantityRequest',
      headerText: "quantityRequest",
      type: 'numeric',
      haveSum: true,
      editEnable: true,
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantityImported',
      headerText: "quantityImportActual",
      type: 'numeric',
      haveSum: true,
      editEnable: false,
      visible: true,
      textAlign: 'right',
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'expectedDate',
      type: 'date',
      headerText: 'expectedDate',
      textAlign: 'center',
      width: 150,
      minWidth: 150,
      maxWidth: 200
    },
    {
      field: 'note',
      headerText: "Note",
      type: 'text',
      visible: true,
      width: 250,
      minWidth: 200,
      maxWidth: 500
    }
  ]
  return columnsPrint
}

export const renderColumnsDetail = ({
  watch, optionProduct, loadOptionProduct, getProductPagingApi, windowSize, optionUnit, optionExpectedDelivery, getValues
}: {
  watch: any,
  optionProduct: any,
  loadOptionProduct: any,
  getProductPagingApi: any,
  windowSize: any,
  optionUnit: any,
  optionExpectedDelivery: any,
  getValues: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<IImportWarehouseDetail>[] = [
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
      field: 'productCode',
      editType: 'selectTable',
      headerText: 'ProductCode',
      fixedType: 'left',
      isClearable: true,
      editEnable: watch('orderCode') === '',
      editSelectSettings: {
        columns: columnsSelectTable_Product,
        options: optionProduct ?? [],
        filterKey: ['code'],
        fieldKey: 'code',
        loadOptions: (a: any, b: any) => loadOptionProduct(a, b, getProductPagingApi, t),
        menuWidth: widthColumnProduct(windowSize),
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      },
      headerTooltip: t("ProductCode") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'productName',
      headerText: "productName",
      editType: 'text',
      visible: true,
      headerTooltip: t("productName") as string,
      width: 200,
      minWidth: 200,
      maxWidth: 450,
      fixedType: 'left'
    },
    {
      field: 'origin',
      headerText: "origin",
      editType: 'text',
      visible: true,
      headerTooltip: t("origin") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'purchaseOrderCode',
      headerText: "Purchase order",
      editType: 'text',
      visible: true,
      headerTooltip: t("Purchase order") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'stockQuantity',
      headerText: "StockQuantity",
      type: 'number',
      editType: 'numeric',
      visible: true,
      textAlign: 'right',
      headerTooltip: t("StockQuantity") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'unitCode',
      editType: 'customSelect',
      headerText: 'Unit',
      editEnable: true,
      editSelectSettings: {
        options: optionUnit ?? [],
        validateOption: (rowData: any) => {
          return (optionUnit ?? []).filter((a: any) => isNullOrUndefined(rowData?.unitType) || a.groupUnitCode === rowData?.unitType)
        },
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 200
      },
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      headerTooltip: t("Unit") as string,
      template: (props: any) => {
        return props.rowData.unitName
      }
    },
    {
      field: 'quantityOrder',
      headerText: "quantityOrder",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: false,
      visible: true,
      textAlign: 'right',
      headerTooltip: t("quantityOrder") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantityRequest',
      headerText: "quantityRequest",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: true,
      visible: true,
      textAlign: 'right',
      headerTooltip: t("quantityRequest") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantityImported',
      headerText: "quantityImportActual",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: false,
      visible: true,
      textAlign: 'right',
      headerTooltip: t("quantityImportActual") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'expectedDeliveryId',
      headerText: "expectedDate",
      editType: 'customSelect',
      editEnable: true,
      visible: true,
      editSelectSettings: {
        options: optionExpectedDelivery,
        menuWidth: 200,
        fieldValue: 'value',
        inputKey: 'label',
        validateOption: (rowData: any) => {
          return (optionExpectedDelivery ?? []).filter((a: any) => a.purchaseProductId === rowData?.purchaseProductId)
        }
      },
      template: (props: any) => {
        return <Fragment>{optionExpectedDelivery.find((a: any) => a.value === props.rowData.expectedDeliveryId)?.label ?? ''}</Fragment>
      },
      headerTooltip: t("expectedDate") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 250
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      editEnable: true,
      visible: true,
      headerTooltip: t("Note") as string,
      width: 250,
      minWidth: 200,
      maxWidth: 500
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      commandItems: getValues('status') !== 2 ? commandItems : [],
      fixedType: 'right',
      width: 50,
      minWidth: 40,
      maxWidth: 60
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsImportReceipt = ({
  typeModalIW, commandView, commandList
}: {
  typeModalIW: any,
  commandView: any,
  commandList: any
}) => {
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
      field: 'code',
      headerText: "NumberOfVotes",
      editType: 'text',
      visible: true,
      headerTooltip: t("NumberOfVotes") as string,
      width: 150,
      maxWidth: 250,
      minWidth: 110
    },
    {
      field: 'importDate',
      headerText: "Import date",
      visible: true,
      type: 'date',  
      editType: 'date',  
      textAlign: 'center',
      headerTooltip: t("Import date") as string,
      width: 130,
      maxWidth: 250,
      minWidth: 110
    },
    {
      field: 'employee',
      headerText: "personInCharge",
      editType: 'text',  
      visible: true,
      headerTooltip: t("personInCharge") as string,
      width: 150,
      maxWidth: 250,
      minWidth: 110
    },
    {
      field: 'totalQuantityImport',
      headerText: "totalQuantityImport",
      type: 'number',
      editType: 'numeric',
      textAlign: 'right',
      haveSum: true,
      visible: true,
      headerTooltip: t("totalQuantityImport") as string,
      width: 130,
      maxWidth: 150,
      minWidth: 110
    },
    {
      field: 'status',
      headerText: "Status",
      visible: true,
      textAlign: "center",
      width: 100,
      maxWidth: 150,
      minWidth: 80,
      headerTooltip: t("Status") as string,
      template: (props) => {
        const ImportReceiptStatus = getOption({ name: 'TRANG_THAI_DUYET' })
        return (
          <Fragment>
            <Badge className='text-capitalize' color={statusObjDefault[props.rowData.status]} pill>
              {t(ImportReceiptStatus.find((a:any) => a.value === props.rowData.status)?.label ?? '') as string}
            </Badge>
          </Fragment>)
      }
    },
    {
      field: 'note',
      headerText: "Note",
      visible: true,
      headerTooltip: t("Note") as string,
      width: 250,
      maxWidth: 450,
      minWidth: 200
    },
    {
      field: 'command',
      // headerText: 'Action',
      visible: true,
      textAlign: "center",
      commandItems: typeModalIW.modal.value !== 'View' ? commandList : commandView,
      fixedType: 'right',
      width: 60,
      maxWidth: 60,
      minWidth: 40
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}

export const renderColumnsReceiptDetail = ({
  optionProduct, loadOptionProduct, getProductPagingApi, windowSize, handleModalIW, setDataSetIW, optionUnit, typeModalIW
}: {
  optionProduct: any,
  loadOptionProduct: any,
  getProductPagingApi: any,
  windowSize: any,
  handleModalIW: any,
  setDataSetIW: any,
  optionUnit: any,
  typeModalIW: any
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
      field: 'productCode',
      editType: 'selectTable',
      headerText: 'ProductCode',
      fixedType: 'left',
      isClearable: true,
      editEnable: true,
      editSelectSettings: {
        columns: columnsSelectTable_Product,
        options: optionProduct ?? [],
        filterKey: ['code'],
        fieldKey: 'code',
        loadOptions: (a: any, b: any) => loadOptionProduct(a, b, getProductPagingApi, t),
        menuWidth: widthColumnProduct(windowSize),
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      },
      headerTooltip: t("ProductCode") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'productName',
      headerText: "productName",
      editType: 'text',
      visible: true,
      headerTooltip: t("productName") as string,
      width: 200,
      minWidth: 200,
      maxWidth: 450,
      fixedType: 'left'
    },
    {
      field: 'origin',
      headerText: "origin",
      editType: 'text',
      visible: true,
      headerTooltip: t("origin") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250
    },
    {
      field: 'purchaseOrderCode',
      headerText: "Purchase order",
      editType: 'text',
      visible: true,
      headerTooltip: t("Purchase order") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 350
    },
    {
      field: 'stockQuantity',
      headerText: "StockQuantity",
      type: 'number',
      editType: 'numeric',
      visible: true,
      textAlign: 'right',
      headerTooltip: t("StockQuantity") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 250,
      template: (e: any) => {
        return (
          <div>
            <div className="d-flex justify-content-end">
              <div>
                {numericFormatted({ value: e.stockQuantity, type: 'quantity' })}
              </div>
              <div onClick={() => {
                if (e?.productId) {
                  handleModalIW('inventory')
                  setDataSetIW((old: any) => ({ ...old, inventory: e }))
                }
              }} color='light' style={styleCus} className='e-outline b-1'>
                i
              </div>
            </div>
          </div>
        )
      }
    },
    {
      field: 'unitCode',
      editType: 'customSelect',
      headerText: 'Unit',
      editEnable: true,
      editSelectSettings: {
        options: optionUnit ?? [],
        validateOption: (rowData: any) => {
          return (optionUnit ?? []).filter((a: any) => isNullOrUndefined(rowData?.unitType) || a.groupUnitCode === rowData?.unitType)
        },
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 200
      },
      headerTooltip: t("Unit") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      template: (props: any) => {
        return props.rowData.unitName
      }
    },
    {
      field: 'quantityRequest',
      headerText: "quantityRequest",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: false,
      visible: true,
      textAlign: 'right',
      headerTooltip: t("quantityRequest") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantityImport',
      headerText: "quantityImport",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: true,
      visible: true,
      textAlign: 'right',
      headerTooltip: t("quantityImport") as string,
      width: 150,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      editEnable: true,
      visible: true,
      headerTooltip: t("Note") as string,
      width: 300,
      minWidth: 300,
      maxWidth: 500
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      commandItems: typeModalIW.modal.value !== 'View' ? commandItems : [],
      fixedType: 'right',
      width: 50,
      minWidth: 40,
      maxWidth: 60
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}