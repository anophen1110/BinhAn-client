import { approvedStatusTemplate, headerTemplate, checkIsNumber } from '@src/utility/Common'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { Fragment, useContext } from 'react'
import { ReturnContext } from './useContext'
import { dateTimeTemplate, dateTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate, widthColumnProduct } from '@src/utility/tableTemplate'
import { templateError } from '../purchase-discount/columns'
import { IBeColumnTable } from 'be-table-template'
import { typeDecimal } from '@src/utility/Utils'
import { IColumnTable } from 'react-table-edit'
import { ColumnTable } from 'es-grid-template'
import * as Icon from 'becoxy-icons'
import { t } from 'i18next'
import { IFDataReturnOrderProduct } from '@src/domain/models/IReturnOrderProduct'
import { columnsSelectTable_Product } from '@src/utility/selectTable'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'

const filterOptions = { operator: 'contains', mode: 'Immediate' }


export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "returnOrderCode",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 400,
    minWidth: 100,
    headerTemplate,
    freeze: 'Left',
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'orderCode',
    headerText: "Purchase order",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 250,
    maxWidth: 450,
    minWidth: 250,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'currencyCode',
    headerText: "Currency",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 80,
    maxWidth: 300,
    minWidth: 60,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'returnDate',
    headerText: "ReturnDate",
    clipMode:'EllipsisWithTooltip',
    textAlign: 'Center',
    visible: true,
    width: 120,
    maxWidth: 250,
    minWidth: 100,
    headerTemplate,
    template: dateTemplate,
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 300,
    maxWidth: 550,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'warehouseName',
    clipMode:'EllipsisWithTooltip',
    headerText: "warehouse",
    visible: true,
    width: 160,
    maxWidth: 250,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'employeeName',
    headerText: "Return employee",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 180,
    maxWidth: 350,
    minWidth: 180,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'amountNoTax',
    headerText: "amountNoTaxDes",
    textAlign: 'Right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 100,
    maxWidth: 400,
    headerTemplate,
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'amountTax',
    headerText: "amountTax",
    textAlign: 'Right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 400,
    headerTemplate,
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'totalAmount',
    headerText: "totalAmountTaxDes",
    textAlign: 'Right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 100,
    maxWidth: 400,
    headerTemplate,
    template: numberOverseaMoneyTemplate
  },
  {
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 140,
    maxWidth:180,
    minWidth: 140,
    headerTemplate,
    hideOperator:true,
    typeFilter: "Checkbox",
    type:'number',
    clipMode:'EllipsisWithTooltip',
    template: approvedStatusTemplate
  },
  {
    field: 'note',
    headerText: "Note",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 250,
    maxWidth: 450,
    minWidth: 250,  
    type: 'string',
    filter: filterOptions,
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
    setDataSet,
    handleModal
  } = useContext(ReturnContext)
  return (
    <div>
      <div className="d-flex justify-content-end">
        <div>
          {numberQuantityTemplate(props)}
        </div>
        <div onClick={() => {
          setDataSet((old: any) => ({ ...old, inventory: {...props} }))
          handleModal('inventory')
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

export const columnsDetail: IBeColumnTable[] = [
  {
    field: '',
    headerText: 'STT',
    textAlign: 'center',
    headerTextAlign: 'center',
    fixedType: 'left',
    template: (props: any) => {
      return (props.indexRow + 1)
    },
    width: 50,
    minWidth: 50,
    maxWidth: 50
  },
  {
    field: 'productCode',
    headerText: "productCode",
    fixedType: 'left',
    type: 'string',
    visible: true,
    width: 150,
    maxWidth: 400,
    minWidth: 100
  },
  {
    field: 'productName',
    headerText: "productName",
    fixedType: 'left',
    type: 'string',
    visible: true,
    width: 350,
    maxWidth: 500,
    minWidth: 250
  },
  {
    field: 'purchaseOrderCode',
    headerText: "Purchase order",
    type: 'string',
    visible: true,
    width: 200,
    maxWidth: 400,
    minWidth: 100
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 140,
    minWidth: 140,
    maxWidth: 260,
    type: 'string'
  },
  {
    field: 'quantityReturn',
    headerText: "quantityReturn",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 160,
    typeFilter: 'Number',
    headerTemplate,
    textAlign: 'right'
  },
  {
    field: 'unitPrice',
    headerText: "returnUnitPrice",
    visible: true,
    width: 160,
    minWidth: 160,
    maxWidth: 400,
    textAlign: 'right',
    type: 'number',
    typeFilter: 'Number',
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'unitPriceExchange',
    headerText: "unitPriceExchange",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 100,
    maxWidth: 400,
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'amountNoTax',
    headerText: "amountNoTaxDes",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 100,
    maxWidth: 400,
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'amountNoTaxExchange',
    headerText: "totalAmountNoTaxExchange",
    textAlign: 'right',
    visible: true,
    allowFiltering: false,
    allowSorting: false,
    width: 200,
    minWidth: 100,
    maxWidth: 400,
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'tax',
    headerText: "tax",
    visible: true,
    width: 80,
    minWidth: 100,
    maxWidth: 400,
    headerTemplate,
    type: 'string',
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'amountTax',
    headerText: "amountTax",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 100,
    maxWidth: 400,
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'amountTaxExchange',
    headerText: "amountTaxExchange",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 100,
    maxWidth: 400,
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'totalAmount',
    headerText: "totalAmountTaxDes",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 140,
    minWidth: 100,
    maxWidth: 180,
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'totalAmountTaxExchange',
    headerText: "totalAmountTaxExchange",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 100,
    maxWidth: 400,
    format: {
      decimalScale: typeDecimal('quantity')
    }
  },
  {
    field: 'reasonReturnName',
    headerText: "Reason return",
    visible: true,
    width: 400,
    minWidth: 400,
    maxWidth: 500,
    headerTemplate,
    type: 'string',
    format: {
      decimalScale: typeDecimal('quantity')
    }
  }
]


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
    width: 120,
    minWidth: 100,
    maxWidth: 300
  },
  {
    field: 'purchaseDate',
    headerText: 'PurchaseDate',
    clipMode:'EllipsisWithTooltip',
    textAlign: 'Center',
    visible: true,
    width: 120,
    minWidth: 100,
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
    minWidth: 100,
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
    maxWidth: 400,
    template: numberQuantityTemplate
  },
  {
    field: 'quantityReturned',
    headerText: "The number of products with return orders",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    textAlign: 'right',
    width: 100,
    minWidth: 50,
    maxWidth: 400,
    template: numberQuantityTemplate
  },
  {
    field: 'unitPrice',
    headerText: "unitPrice",
    clipMode:'EllipsisWithTooltip',
    textAlign: 'right',
    visible: true,
    width: 140,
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
    maxWidth: 300,
    textAlign: 'center',
    template: approvedStatusTemplate
  }
]
export const  headerColumnsExcel: IGridColumns[] = [
 
  {
    isPrimaryKey: true,
    field: 'row',
    headerText: "Row",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 50
  },
  {
    isPrimaryKey: true,
    field: 'errors',
    headerText: "Listerror",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth:400,
    minWidth:200,
    headerTemplate,
    template: templateError
  },
  {
    isPrimaryKey: true,
    field: 'productName',
    headerText: "Product",
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 100,
    headerTemplate,
    template: (props: any) => <>
      {props.productCode ? `[${props.productCode ?? ''}] - ${props.productName ?? ''}` : null}
    </>
  },
  {
    isPrimaryKey: true,
    field: 'unitCode',
    headerText: "Unit",
    visible: true,
    width: 150,
    maxWidth: 300,
    minWidth: 100,
    headerTemplate,
    template: (props: any) => <>
      {props.unitCode ? `[${props.unitCode ?? ''}] - ${props.unitName ?? ''}` : null}
    </>
  },
  {
    isPrimaryKey: true,
    field: 'quantityReturn',
    headerText: "QuantityReturn",
    type: 'number',
    visible: true,
    width: 120,
    maxWidth: 400,
    minWidth: 100,
    headerTemplate,
    template: (props:any) => {      
      return !checkIsNumber(props?.[props.column.field]) ? props?.[props.column.field] : props?.[props.column.field] ? numberQuantityTemplate(props) : ''
    }
  },
  {
    isPrimaryKey: true,
    field: 'unitPrice',
    headerText: "returnUnitPrice",
    type: 'number',
    visible: true,
    width: 120,
    maxWidth: 400,
    minWidth: 100,
    headerTemplate,
    template: (props:any) => {      
      return !checkIsNumber(props?.[props.column.field]) ? props?.[props.column.field] : props?.[props.column.field] ? numberUnitpriceOverseaTemplate(props) : ''
    }
  },
  {
    isPrimaryKey: true,
    field: 'tax',
    headerText: "Tax",
    type: 'number',
    visible: true,
    width: 120,
    maxWidth: 400,
    minWidth: 100,
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'reasonReturnName',
    headerText: "Reason return",
    visible: true,
    width: 200,
    maxWidth: 300,
    minWidth: 100,
    headerTemplate
  }
]

export const columnReturnOrder = () => {
  const columnsPrint: IColumnTable[] = [
    {
      field: '',
      headerText: 'STT',
      textAlign: 'center',
      fixedType: 'left',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      width: 50,
      minWidth: 50,
      maxWidth: 50
    },
    {
      field: 'productCode',
      headerText: "productCode",
      fixedType: 'left',
      visible: true,
      width: 150,
      maxWidth: 400,
      minWidth: 100
    },
    {
      field: 'productName',
      headerText: "productName",
      fixedType: 'left',
      visible: true,
      width: 350,
      maxWidth: 500,
      minWidth: 250
    },
    {
      field: 'purchaseOrderCode',
      headerText: "Purchase order",
      visible: true,
      width: 200,
      maxWidth: 400,
      minWidth: 100
    },
    {
      field: 'unitName',
      headerText: "Unit",
      visible: true,
      width: 140,
      minWidth: 140,
      maxWidth: 260
    },
    {
      field: 'quantityReturn',
      headerText: "quantityReturn",
      visible: true,
      width: 120,
      minWidth: 100,
      maxWidth: 160,
      textAlign: 'right'
    },
    {
      field: 'unitPrice',
      headerText: "returnUnitPrice",
      visible: true,
      width: 160,
      minWidth: 160,
      maxWidth: 400,
      textAlign: 'right'
    },
    {
      field: 'unitPriceExchange',
      headerText: "unitPriceExchange",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'amountNoTax',
      headerText: "amountNoTaxDes",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'amountNoTaxExchange',
      headerText: "totalAmountNoTaxExchange",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'tax',
      headerText: "tax",
      visible: true,
      width: 80,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'amountTax',
      headerText: "amountTax",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'amountTaxExchange',
      headerText: "amountTaxExchange",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'totalAmount',
      headerText: "totalAmountTaxDes",
      textAlign: 'right',
      visible: true,
      width: 140,
      minWidth: 100,
      maxWidth: 180
    },
    {
      field: 'totalAmountTaxExchange',
      headerText: "totalAmountTaxExchange",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'reasonReturnName',
      headerText: "Reason return",
      visible: true,
      width: 400,
      minWidth: 400,
      maxWidth: 500
    }
  ]
  return columnsPrint
}

export const renderColumnsDetail = ({
  optionProduct, loadOptionProduct, getProductPagingApi, windowSize, getValues, optionUnit, watch, optionTaxCategory,
  optionReasonReturn
}: {
  optionProduct: any,
  loadOptionProduct: any,
  getProductPagingApi: any,
  windowSize: any,
  getValues: any,
  optionUnit: any,
  watch: any,
  optionTaxCategory: any,
  optionReasonReturn: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<IFDataReturnOrderProduct>[] = [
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
      disable: () => {
        return getValues('orderCode') !== ''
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
      field: 'quantityReturn',
      headerText: "quantityReturn",
      type: 'number',
      editType: 'numeric',
      // haveSum: true,
      editEnable: true,
      visible: true,
      textAlign: 'right',
      headerTooltip: t("quantityReturn") as string,
      width: 150,
      minWidth: 120,
      maxWidth: 300
    },
    {
      field: 'unitPrice',
      editType: 'numeric',
      type: 'number',
      editEnable: true,
      headerText: "returnUnitPrice",
      textAlign: 'right',
      visible: true,
      headerTooltip: t("returnUnitPrice") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'unitPriceExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "returnUnitPriceExchange",
      textAlign: 'right',
      visible: watch('currencyCode') !== 'VND',
      headerTooltip: t("returnUnitPriceExchange") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'amountNoTax',
      editType: 'numeric',
      type: 'number',
      headerText: "amountNoTaxDes",
      textAlign: 'right',
      haveSum: true,
      visible: true,
      headerTooltip: t("amountNoTaxDes") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'amountNoTaxExchange',
      editType: 'numeric',
      type: 'number',
      headerText: "totalAmountNoTaxExchange",
      textAlign: 'right',
      haveSum: true,
      visible: watch('currencyCode') !== 'VND',
      headerTooltip: t("totalAmountNoTaxExchange") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'taxCategoryId',
      editType: 'select',
      headerText: 'Tax',
      editEnable: true,
      editSelectSettings: {
        options: optionTaxCategory ?? [],
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 300
      },
      template: (props: any) => props.rowData?.tax,
      isClearable: true,
      headerTooltip: t("Tax") as string,
      width: 120,
      minWidth: 120,
      maxWidth: 200
    },
    {
      field: 'amountTax',
      type: 'number',
      editType: 'numeric',
      headerText: "amountTax",
      textAlign: 'right',
      haveSum: true,
      visible: true,
      headerTooltip: t("amountTax") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'amountTaxExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "amountTaxExchange",
      textAlign: 'right',
      haveSum: true,
      visible: watch('currencyCode') !== 'VND',
      headerTooltip: t("amountTaxExchange") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'totalAmount',
      editType: 'numeric',
      type: 'number',
      headerText: "totalAmountTaxDes",
      textAlign: 'right',
      haveSum: true,
      visible: true,
      headerTooltip: t("ProductCodeNCC") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'totalAmountTaxExchange',
      editType: 'numeric',
      type: 'number',
      headerText: "totalAmountTaxExchange",
      textAlign: 'right',
      haveSum: true,
      visible: watch('currencyCode') !== 'VND',
      headerTooltip: t("totalAmountTaxExchange") as string,
      width: 200,
      minWidth: 200,
      maxWidth: 400
    },
    {
      field: 'reasonReturnId',
      headerText: "Reason return",
      editType: 'customSelect',
      editEnable: true,
      visible: true,
      editSelectSettings: {
        options: optionReasonReturn,
        menuWidth: 300,
        fieldKey: 'value',
        inputKey: 'label'
      },
      template: (props: any) => props.rowData?.reasonReturnName,
      headerTooltip: t("Reason return") as string,
      width: 300,
      minWidth: 200,
      maxWidth: 500
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      commandItems,
      fixedType: 'right',
      width: 50,
      minWidth: 40,
      maxWidth: 60
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}