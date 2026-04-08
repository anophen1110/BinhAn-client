import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { connectString } from '@src/utility/context/map-object'
import { dateTimeTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate } from '@src/utility/tableTemplate'
import { headerTemplate, statusTemplate } from "@utils/Common"
import { useTranslation } from 'react-i18next'
import {Fragment} from "react"
import { IColumnTable } from 'react-table-edit'
import { ColumnTable } from 'es-grid-template'
import { IFDataPriceListDetail } from '@src/domain/models/IPriceList'
import * as Icon from 'becoxy-icons'
import { t } from 'i18next'
import { findItem, typeDecimal } from '@src/utility/Utils'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'

const filterOptions = { operator: 'contains', mode: 'Immediate' }

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "priceListCode",
    visible: true,
    width: 100,
    maxWidth: 140,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: "priceListName",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: "150",
    minWidth: '150',
    maxWidth: '200',
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: "220",
    minWidth: '220',
    maxWidth: '440',
    headerTemplate,
    allowFiltering: true,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'currencyCode',
    headerText: "Currency",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: "80",
    minWidth: '80',
    maxWidth: '100',
    textAlign: 'center',

    headerTemplate,
    type: 'string',
    filter: filterOptions
  },

  {
    isPrimaryKey: true,
    field: 'startDate',
    headerText: "startDate",
    visible: true,
    textAlign: 'center',
    width: 100,
    maxWidth: 140,
    minWidth: 100,
    typeFilter: 'DateRange',
    hideOperator: true,
    type:'string',
    headerTemplate,
    template: dateTimeTemplate
  },
  {
    isPrimaryKey: true,
    field: 'endDate',
    headerText: "endDate",
    visible: true,
    textAlign: 'center',
    width: 100,
    maxWidth: 140,
    minWidth: 100,
    typeFilter: 'DateRange',
    hideOperator: true,
    allowFiltering: true,
    type:'string',
    headerTemplate,
    template: dateTimeTemplate
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 100,
    maxWidth: 140,
    minWidth: 100,
    headerTemplate,
    typeFilter: "Checkbox",
    hideOperator: true,
    template: statusTemplate,
    allowFiltering: true,
    filter: filterOptions

  },
  {
    isPrimaryKey: true,
    field: 'note',
    headerText: "Note",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: "150",
    minWidth: '150',
    maxWidth: '200',
    headerTemplate,
    type: 'string',
    filter: filterOptions
  }
]

// {
//   isPrimaryKey: true,
//   field: 'name',
//   headerText: "Name",
//   visible: true,
//   width: 100,
//   maxWidth: 120,
//   minWidth: 80,
//   headerTemplate,
//   editType: 'dropdownedit',
//   edit: typeParams
// },
export const ColumnsPriceDetail: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'productId',
    headerText: "itemId",
    visible: true,
    width: '0'
  },
  {
    field: 'productCode',
    headerText: "productCode",
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    allowEditing: false
  },
  {
    field: 'productName',
    headerText: "productName",
    visible: true,
    width: 300,
    maxWidth: 350,
    minWidth: 250,
    headerTemplate,
    allowEditing: false
  },
  {
    field: 'stockQuantity',
    headerText: "quantityMin",
    visible: true,
    type: "number",
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    textAlign: 'Right',
    template: numberQuantityTemplate
  },
  {
    field: 'price',
    headerText: "originalPrice",
    type: "number",
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate,
    textAlign: 'Right',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'taxCode',
    headerText: "Tax",
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    headerTemplate
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 250,
    maxWidth: 250,
    minWidth: 250,
    headerTemplate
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
    headerTemplate,
    textAlign: 'center',
    width: 60,
    freeze: 'Left'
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

  },
  {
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
    field: 'quantityMin',
    headerText: "quantityMin",
    clipMode: "EllipsisWithTooltip",
    type: 'number',
    textAlign: 'Right',
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate,
    template: numberQuantityTemplate
  },
  {
    field: 'unitPriceBuy',
    headerText: "UnitPrice",
    clipMode: "EllipsisWithTooltip",
    type: 'number',
    textAlign: 'Right',
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    headerTemplate,
    template: numberUnitpriceOverseaTemplate

  },
  {
    field: 'note',
    headerText: "Note",
    clipMode: "EllipsisWithTooltip",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    headerTemplate
  }
]

export const columnPriceList = () => {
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
      field: 'productCodeNcc',
      headerText: "ProductCodeNCC",
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250,
      fixedType: 'left'
    },
    {
      field: 'productNameNcc',
      headerText: "ProductNameNCC",
      visible: true,
      width: 300,
      minWidth: 100,
      maxWidth: 350
    },
    {
      field: 'unitName',
      headerText: "dvt",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantity',
      headerText: "Quantity",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200,
      haveSum: true
    },
    {
      field: 'moq',
      headerText: 'MOQ',
      width: 110,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      visible: true
    },
    {
      field: 'isMoq',
      headerText: 'Packing specifications according to MOQ',
      width: 110,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'center',
      visible: true
    },
    {
      field: 'unitPriceBuy',
      headerText: "unitPriceBuy",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'ratio',
      headerText: 'Coefficient',
      width: 110,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      visible: true
    },
    {
      field: 'shippingCostsPercent',
      headerText: "shippingCostsPercent",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'taxImportPercent',
      headerText: "TaxImportPercent",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'taxTTDBPercent',
      headerText: "TaxTTDBPercent",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'taxBVMTPercent',
      headerText: "TaxBVMTPercent",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'taxOtherPercent1',
      headerText: "TaxOtherPercent1",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'taxOtherPercent2',
      headerText: "TaxOtherPercent2",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'price',
      headerText: "UnitPriceDepartment",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'note',
      headerText: "Note",
      visible: true,
      width: 200,
      maxWidth: 350,
      minWidth: 150
    }
  ]
  return columnsPrint
}

export const renderColumnsDetail = ({
  optionProduct, loadOptionProduct, getProductPagingApi, typeModal
}: {
  optionProduct: any,
  loadOptionProduct: any,
  getProductPagingApi: any,
  typeModal: any
}) => {
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<IFDataPriceListDetail>[] = [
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
      headerText: 'ProductCodeNCC',
      fixedType: 'left',
      visible: true,
      editEnable:  true,
      editSelectSettings: {
        columns: columnsSelectTable_Code_Name,
        options: optionProduct ?? [],
        inputKey: 'code',
        loadOptions: (a: any, b: any) => loadOptionProduct(a, b, getProductPagingApi, t),
        menuWidth: 600,
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      },
      headerTooltip: t("ProductCodeNCC") as string,
      template: (props) => findItem(optionProduct, 'key', props.rowData?.productCode)?.code,
      width: 200,
      minWidth: 200,
      maxWidth: 200
    },
    {
      field: 'productName',
      headerText: "ProductNameNCC",
      editType: 'text',
      visible: true,
      headerTooltip: t("ProductNameNCC") as string,
      template: (props) => findItem(optionProduct, 'key', props.rowData?.productCode)?.name,
      width: 250,
      minWidth: 200,
      maxWidth: 280,
      fixedType: 'left'
    },
    {
      field: 'unitCode',
      editType: 'text',
      headerText: 'dvt',
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      headerTooltip: t("dvt") as string,
      template: (props) => findItem(optionProduct, 'key', props.rowData?.productCode)?.unitName

    },
    {
      field: 'quantityMin',
      headerText: "quantity",
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      editEnable: true,
      visible: true,
      headerTooltip: t("quantity") as string,
      width: 120,
      maxWidth: 200,
      minWidth: 60,
      textAlign: 'right'
    },
    {
      field: 'moq',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      editEnable: true,
      headerText: 'MOQ',
      width: 120,
      minWidth: 120,
      maxWidth: 120,
      textAlign: 'right'
    },
    {
      field: 'isMoq',
      type: 'checkbox',
      editType: 'checkbox',
      editEnable: (!(typeModal === 'View')),
      headerText: 'Quy cách đóng gói theo MOQ',
      width: 200,
      textAlign: 'center',
      headerTooltip: "Quy cách đóng gói theo MOQ"
     
    },
    {
      field: 'unitPriceBuy',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      },
      editEnable: true,
      headerText: 'unitPriceBuy',
      headerTooltip: t("unitPriceBuy") as string,
      width: 130,
      minWidth: 130,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'ratio',
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      editEnable: true,
      headerText: 'Coefficient',
      headerTooltip: t("Coefficient") as string,
      width: 130,
      minWidth: 130,
      maxWidth: 130,
      textAlign: 'right'
    },
    {
      field: 'shippingCostsPercent',
      headerText: "ShippingCostsPercent",
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      editEnable: true,
      visible: true,
      headerTooltip: t("ShippingCostsPercent") as string,
      width: 150,
      maxWidth: 300,
      minWidth: 80,
      textAlign: 'right'
    },
    {
      field: 'taxImportPercent',
      headerText: "TaxImportPercent",
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      editEnable: true,
      visible: true,
      headerTooltip: t("TaxImportPercent") as string,
      width: 150,
      maxWidth: 300,
      minWidth: 80,
      textAlign: 'right'
    },
    {
      field: 'taxTTDBPercent',
      headerText: "TaxTTDBPercent",
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      editEnable: true,
      visible: true,
      headerTooltip: t("TaxTTDBPercent") as string,
      width: 150,
      maxWidth: 300,
      minWidth: 80,
      textAlign: 'right'
    },
    {
      field: 'taxBVMTPercent',
      headerText: "TaxBVMTPercent",
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      editEnable: true,
      visible: true,
      headerTooltip: t("TaxBVMTPercent") as string,
      width: 150,
      maxWidth: 300,
      minWidth: 80,
      textAlign: 'right'
    },
    {
      field: 'taxOtherPercent1',
      headerText: "TaxOtherPercent1",
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      editEnable: true,
      visible: true,
      headerTooltip: t("TaxOtherPercent1") as string,
      width: 150,
      maxWidth: 300,
      minWidth: 80,
      textAlign: 'right'
    },
    {
      field: 'taxOtherPercent2',
      headerText: "TaxOtherPercent2",
      type: 'number',
      editType: 'numeric',
      format: {
        decimalScale: typeDecimal('ratio')
      },
      editEnable: true,
      visible: true,
      headerTooltip: t("TaxOtherPercent2") as string,
      width: 150,
      maxWidth: 300,
      minWidth: 80,
      textAlign: 'right'
    },
    {
      field: 'price',
      headerText: "UnitPriceDepartment",
      type: 'number',
      editType: 'numeric',
      editEnable: true,
      visible: true,
      headerTooltip: t("UnitPriceDepartment") as string,
      width: 150,
      maxWidth: 300,
      minWidth: 80,
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      },
      textAlign: 'right'
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      editEnable: true,
      visible: true,
      headerTooltip: t("Note") as string,
      width: 200,
      maxWidth: 350,
      minWidth: 150
    },
    {
      field: 'command',
      visible: typeModal !== 'View',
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