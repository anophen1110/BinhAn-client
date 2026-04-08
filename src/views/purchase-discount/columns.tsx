import { headerTemplate, approvedStatusTemplate,  checkIsNumber } from '@src/utility/Common'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { Fragment, useContext } from 'react'
import { PurchaseDiscountContext } from './useContext'
import { useTranslation } from 'react-i18next'
import { connectString } from '@src/utility/context/map-object'
import { dateTimeTemplate, dateTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate, widthColumnProduct } from '@src/utility/tableTemplate'
import { IBeColumnTable } from 'be-table-template'
import { IColumnTable } from 'react-table-edit'
import { ColumnTable } from 'es-grid-template'
import { IFDataPurchaseDiscountProduct } from '@src/domain/models/IPurchaseDiscountProduct'
import { t } from 'i18next'
import * as Icon from 'becoxy-icons'
import { columnsSelectTable_Product } from '@src/utility/selectTable'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'

const filterOptions = { operator: 'contains', mode: 'Immediate' }

export const templateError = (props: any) => {
  const { t } = useTranslation()
  const data = props[props.column.field]?.map((a: string) => connectString(t, a.split(' ')))
  return <div style={{ color: 'red' }}>
    {data?.map((a:any, i:number) => <div key={i}>{a}</div>)}
  </div>
}
export const headerColumns: IGridColumns[] = [
  {
    field: 'code',
    headerText: "purchaseDiscountCode",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 230,
    minWidth: 150,
    freeze: 'Left',
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'purchaseOrderCode',
    headerText: "Purchase order",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 250,
    maxWidth: 450,
    minWidth: 250,
    filter: filterOptions,
    headerTemplate,
    type: 'string'
  },
  {
    field: 'currencyCode',
    headerText: "Currency",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    width: 80,
    maxWidth: 200,
    minWidth: 60,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'discountDate',
    headerText: "discountDate",
    clipMode:'EllipsisWithTooltip',
    visible: true,
    textAlign: 'Center',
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
    minWidth: 300,
    headerTemplate,
    filter: filterOptions,
    type: 'string'
  },
  {
    field: 'employeeName',
    headerText: "personInCharge",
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
    minWidth: 200,
    maxWidth: 300,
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
    minWidth: 150,
    maxWidth: 300,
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
    minWidth: 200,
    maxWidth: 300,
    headerTemplate,
    template: numberOverseaMoneyTemplate
  },
  {
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    typeFilter: 'Checkbox',
    hideOperator: true,
    visible: true,
    width: 140,
    maxWidth: 240,
    minWidth: 140,
    headerTemplate,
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
  } = useContext(PurchaseDiscountContext)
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
    maxWidth: 300,
    minWidth: 150
  },
  {
    field: 'productName',
    headerText: "productName",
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
    minWidth: 150
  },
  {
    field: 'unitName',
    headerText: "Unit",
    type: 'string',
    visible: true,
    width: 140,
    minWidth: 140,
    maxWidth: 250
  },
  {
    field: 'quantity',
    headerText: "Quantity",
    textAlign: 'right',
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 160,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'unitPrice',
    headerText: "unitPrice",
    textAlign: 'right',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 300,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'unitPriceExchange',
    headerText: "unitPriceExchange",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 200,
    maxWidth: 300
  },
  {
    field: 'amountNoTax',
    headerText: "amountNoTaxDes",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'amountNoTaxExchange',
    headerText: "totalAmountNoTaxExchange",
    textAlign: 'right',
    visible: true,
    allowFiltering: false,
    allowSorting: false,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'tax',
    headerText: "tax",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 150
  },
  {
    field: 'amountTax',
    headerText: "amountTax",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'amountTaxExchange',
    headerText: "amountTaxExchange",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'totalAmount',
    headerText: "totalAmountTaxDes",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300
  },
  {
    field: 'totalAmountTaxExchange',
    headerText: "totalAmountTaxExchange",
    textAlign: 'right',
    allowFiltering: false,
    allowSorting: false,
    visible: true,
    width: 200,
    minWidth: 200,
    maxWidth: 400
  },
  {
    field: 'reasonDiscount',
    headerText: "reasonDiscount",
    visible: true,
    width: 300,
    minWidth: 300,
    maxWidth: 500
  }
]

const templateProduct = (props:any) => {
  return <Fragment>
    {`${props.productCode} - ${props.productName}`}
  </Fragment>
}

export const headerPurchaseProductColumns: IGridColumns[] = [
  {
    width: 40,
    type: 'checkbox'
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
    textAlign: 'Center',
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 400,
    clipMode:'EllipsisWithTooltip',
    template: dateTimeTemplate
  },
  {
    field: 'currencyCode',
    headerText: 'Currency',
    visible: true,
    clipMode:'EllipsisWithTooltip',
    width: 100,
    minWidth: 100,
    maxWidth: 200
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
    field: 'actualQuantityReturned',
    headerText: "quantityReturned",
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
  // {
  //   field: 'warehouseName',
  //   headerText: "Warehouse",
  //   clipMode:'EllipsisWithTooltip',
  //   visible: true,
  //   width: 150,
  //   minWidth: 100,
  //   maxWidth: 400
  // },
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
// const templateError = (props: any) => {
//   const { t } = useTranslation()
//   const data = props[props.column.field]?.map((a: string) => connectString(t, a.split(' ')))
//   return <Fragment>
//     {data?.length === 0 ? '' : <TooltipComponent content={t(`${data?.toString()}`)} className='cursor-pointer' style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>
//       {data?.length}
//     </TooltipComponent>}
//   </Fragment>
// }


export const headerColumnsExcel: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'row',
    headerText: "Row",
    textAlign: 'Center',
    visible: true,
    width: 60,
    freeze: 'Left',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'errors',
    headerText: "Listerror",
    visible: true,
    width: 350,
    maxWidth:350,
    minWidth:350,
    freeze: 'Left',
    headerTemplate,
    template: templateError
  },
  {
    field: 'productCode',
    headerText: "productCode",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  },
  {
    field: 'productName',
    headerText: "productName",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    headerTemplate
  },
  {
    field: 'unitCode',
    headerText: "unitCode",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    headerTemplate

  },
  {
    field: 'unitName',
    headerText: "UnitName",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    headerTemplate
  
  },
  {
    field: 'quantity',
    headerText: "Quantity",
    type: 'number',
    textAlign: 'Right',
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    headerTemplate,
    template: (props:any) => {      
      return !checkIsNumber(props?.[props.column.field]) ? props?.[props.column.field] : props?.[props.column.field] ? numberQuantityTemplate(props) : ''
    }
  },
  {
    field: 'unitPrice',
    headerText: "UnitPrice",
    type: 'number',
    textAlign: 'Right',
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    headerTemplate,
    template: (props:any) => {      
      return !checkIsNumber(props?.[props.column.field]) ? props?.[props.column.field] : props?.[props.column.field] ? numberUnitpriceOverseaTemplate(props) : ''
    }
  },
  
  {
    field: 'tax',
    headerText: "Tax",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    headerTemplate
  },

  {
    field: 'note',
    headerText: "reasonDiscount",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    headerTemplate
  }
]

export const columnPurchaseDiscount = () => {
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
      maxWidth: 300,
      minWidth: 150
    },
    {
      field: 'productName',
      headerText: "productName",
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
      minWidth: 150
    },
    {
      field: 'unitName',
      headerText: "Unit",
      visible: true,
      width: 140,
      minWidth: 140,
      maxWidth: 250
    },
    {
      field: 'quantity',
      headerText: "Quantity",
      textAlign: 'right',
      visible: true,
      width: 120,
      minWidth: 100,
      maxWidth: 160
    },
    {
      field: 'unitPrice',
      headerText: "unitPrice",
      textAlign: 'right',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'unitPriceExchange',
      headerText: "unitPriceExchange",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 300
    },
    {
      field: 'amountNoTax',
      headerText: "amountNoTaxDes",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'amountNoTaxExchange',
      headerText: "totalAmountNoTaxExchange",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'tax',
      headerText: "tax",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 150
    },
    {
      field: 'amountTax',
      headerText: "amountTax",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'amountTaxExchange',
      headerText: "amountTaxExchange",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'totalAmount',
      headerText: "totalAmountTaxDes",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'totalAmountTaxExchange',
      headerText: "totalAmountTaxExchange",
      textAlign: 'right',
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 400
    },
    {
      field: 'reasonDiscount',
      headerText: "reasonDiscount",
      visible: true,
      width: 300,
      minWidth: 300,
      maxWidth: 500
    }
  ]
  return columnsPrint
}

export const renderColumnsDetail = ({
  optionProduct, loadOptionProduct, getProductPagingApi, windowSize, getValues, optionUnit, watch, optionTaxCategory
}: {
  optionProduct: any,
  loadOptionProduct: any,
  getProductPagingApi: any,
  windowSize: any,
  getValues: any,
  optionUnit: any,
  watch: any,
  optionTaxCategory: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<IFDataPurchaseDiscountProduct>[] = [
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
        return getValues('purchaseOrderCode') !== ''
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
      field: 'quantity',
      headerText: "Quantity",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      editEnable: true,
      visible: true,
      textAlign: 'right',
      headerTooltip: t("Quantity") as string,
      width: 120,
      minWidth: 120,
      maxWidth: 300
    },
    {
      field: 'unitPrice',
      headerText: "unitPrice",
      editType: 'numeric',
      type: 'number',
      textAlign: 'right',
      visible: true,
      editEnable: true,
      headerTooltip: t("unitPrice") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'unitPriceExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "unitPriceExchange",
      textAlign: 'right',
      visible: watch('currencyCode') !== 'VND',
      headerTooltip: t("unitPriceExchange") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'amountNoTax',
      type: 'number',
      editType: 'numeric',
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
      type: 'number',
      editType: 'numeric',
      headerText: "totalAmountTaxDes",
      textAlign: 'right',
      haveSum: true,
      visible: true,
      headerTooltip: t("totalAmountTaxDes") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'totalAmountTaxExchange',
      type: 'number',
      editType: 'numeric',
      headerText: "totalAmountTaxExchange",
      textAlign: 'right',
      haveSum: true,
      visible: watch('currencyCode') !== 'VND',
      headerTooltip: t("totalAmountTaxExchange") as string,
      width: 250,
      minWidth: 150,
      maxWidth: 400
    },
    {
      field: 'reasonDiscount',
      headerText: "reasonDiscount",
      editType: 'text',
      editEnable: true,
      visible: true,
      headerTooltip: t("reasonDiscount") as string,
      width: 200,
      minWidth: 200,
      maxWidth: 600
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