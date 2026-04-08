import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { connectString } from '@src/utility/context/map-object'
import { dateTimeTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate, widthColumnProduct } from '@src/utility/tableTemplate'
import { headerTemplate, statusTemplate } from "@utils/Common"
import { useTranslation } from 'react-i18next'
import {Fragment} from "react"
import { IBeColumnTable } from 'be-table-template'
import { typeDecimal } from '@src/utility/Utils'
import * as Icon from 'becoxy-icons'
import { Input } from 'reactstrap'
import { ColumnTable } from 'es-grid-template'
import { IFDataPurchaserecommendDetail } from '@src/domain/models/IPurchaseRecommends'
import { columnsSelectTable_Code_Name, columnsSelectTable_Product } from '@src/utility/selectTable'
import { t } from 'i18next'
import { isNullOrUndefined } from '@src/utility/hooks/isNullOrUndefined'
import { loadOptionsVendor } from '../shared-modal/function/loadOption'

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
export const columnsDetail: IBeColumnTable[] = [
  // {
  //   width: 50,
  //   field: 'checkbox',
  //   fixedType: 'left'
  // },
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
  },
  {
    field: 'productCode',
    headerText: "ProductCode",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 250,
    type: 'string',
    fixedType: 'left'
  },
  {
    field: 'productName',
    headerText: "productName",
    visible: true,
    width: 300,
    minWidth: 100,
    maxWidth: 350,
    type: 'string'
  },
  {
    field: 'subUnitName',
    headerText: "Unit",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 300,
    type: 'string'
  },
  {
    field: 'subQuantity',
    headerText: "quantityRequestDes",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 120,
    minWidth: 100,
    maxWidth: 200,
    type: 'number',
    haveSum: true
  },
  {
    field: 'quantityRecommende',
    headerText: "Number of purchase requests",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 120,
    minWidth: 100,
    maxWidth: 200,
    type: 'number',
    haveSum: true
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 200,
    maxWidth: 350,
    minWidth: 150,
    type: 'string'
  },
  {
    field: 'Plan1',
    headerText: "Phương án 1",
    headerTextAlign:"center",
    children:[
      {
        field: 'vendorName1',
        headerText: "Supplier",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'string'
      },
      {
        field: 'unitPrice1',
        headerText: "UnitPrice",
        visible: true,
        textAlign: 'right',
        format: {
          decimalScale: typeDecimal('quantity')
        },
        width: 120,
        minWidth: 100,
        maxWidth: 200,
        type: 'number',
        haveSum: true
      },
      {
        field: 'note1',
        headerText: "Note",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'string'
      },
      {
        field: 'checkbox1',
        headerText: "checkbox",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'checkbox',
        template: (e: any) => {
          return <><Input
            type='checkbox'
            disabled={true}
            checked={e?.rowData?.checkbox1}
          /></>
        }
      }
    ]
  },
  {
    field: 'Plan2',
    headerText: "Phương án 2",
    headerTextAlign:"center",
    children:[
      {
        field: 'vendorName2',
        headerText: "Supplier",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'string'
      },
      {
        field: 'unitPrice2',
        headerText: "UnitPrice",
        visible: true,
        textAlign: 'right',
        format: {
          decimalScale: typeDecimal('quantity')
        },
        width: 120,
        minWidth: 100,
        maxWidth: 200,
        type: 'number',
        haveSum: true
      },
      {
        field: 'note2',
        headerText: "Note",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'string'
      },
      {
        field: 'checkbox2',
        headerText: "checkbox",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'checkbox',
        template: (e: any) => {
          return <><Input
            type='checkbox'
            disabled={true}
            checked={e?.rowData?.checkbox2}
          /></>
        }
      }
    ]
  },
  {
    field: 'Plan3',
    headerText: "Phương án 3",
    headerTextAlign:"center",
    children:[
      {
        field: 'vendorName3',
        headerText: "Supplier",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'string'
      },
      {
        field: 'unitPrice3',
        headerText: "UnitPrice",
        visible: true,
        textAlign: 'right',
        format: {
          decimalScale: typeDecimal('quantity')
        },
        width: 120,
        minWidth: 100,
        maxWidth: 200,
        type: 'number',
        haveSum: true
      },
      {
        field: 'note3',
        headerText: "Note",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'string'
      },
      {
        field: 'checkbox3',
        headerText: "checkbox",
        visible: true,
        width: 200,
        maxWidth: 350,
        minWidth: 150,
        type: 'checkbox',
        template: (e: any) => {
          return <><Input
            type='checkbox'
            disabled={true}
            checked={e?.rowData?.checkbox3}
          /></>
        }
      }
    ]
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
    field: 'unitPrice',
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
const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]

export const renderColumnsDetail = ({
  optionProduct, loadOptionProduct, getProductPagingApi, windowSize, optionUnit, typeModalDX, optionVendor
}: {
  optionProduct: any,
  loadOptionProduct: any,
  getProductPagingApi: any
  windowSize: any,
  optionUnit: any,
  typeModalDX: any,
  optionVendor: any
}) => {
  const headerColumns: ColumnTable<IFDataPurchaserecommendDetail>[] = [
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
      field: 'purchaseRequestDetailId',
      headerText: "id",
      editType: 'text',
      visible: false,
      width: 250,
      minWidth: 200,
      maxWidth: 450,
      fixedType: 'left'
    },
    {
      field: 'productCode',
      editType: 'selectTable',
      headerText: 'ProductCodeNB',
      fixedType: 'left',
      isClearable: true,
      visible: true,
      editEnable: false,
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
      headerTooltip: t("ProductCodeNB") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 150
    },
    {
      field: 'productName',
      headerText: "ProductNameNB",
      editType: 'text',
      visible: true,
      showTooltip: true,
      headerTooltip: t("ProductNameNB") as string,
      width: 250,
      minWidth: 200,
      maxWidth: 450,
      fixedType: 'left'
    },
    {
      field: 'unitCode',
      editType: 'customSelect',
      headerText: 'Unit',
      visible: true,
      editEnable: false,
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
        return props.rowData.subUnitName
      }
    },
    {
      field: 'subQuantity',
      headerText: "quantityRequestDes",
      type: 'number',
      editType: 'numeric',
      visible: true,
      editEnable: false,
      headerTooltip: t("quantityRequestDes") as string,
      width: 120,
      maxWidth: 200,
      minWidth: 60,
      textAlign: 'right'
    },
    {
      field: 'quantityRecommende',
      headerText: "Number of purchase requests",
      type: 'number',
      editType: 'numeric',
      visible: true,
      editEnable: typeModalDX.modal?.value === 'Edit' || typeModalDX.modal?.value === 'Add',
      headerTooltip: t("Number of purchase requests") as string,
      width: 120,
      maxWidth: 200,
      minWidth: 60,
      textAlign: 'right'
    },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      visible: true,
      editEnable: typeModalDX.modal?.value === 'Edit' || typeModalDX.modal?.value === 'Add',
      headerTooltip: t("Note") as string,
      width: 200,
      maxWidth: 350,
      minWidth: 150
    },
    {
      field: 'Plan1',
      headerText: "Phương án 1",
      children: [
        {
          field: 'vendorId1',
          headerText: "Supplier1",
          editType: 'selectTable',
          visible:true,
          editEnable: true,
          editSelectSettings: {
            columns: columnsSelectTable_Code_Name,
            loadOptions: (a: any, b: any) => loadOptionsVendor(a, b),
            options: optionVendor ?? [],
            filterKey: ['code', 'name'],
            fieldKey: 'value',
            menuWidth: 500
          },
          isClearable: true,
          headerTooltip: t("Supplier1") as string,
          width: 300,
          minWidth: 150,
          maxWidth: 300,
          template: (props: any) => {
            return props.rowData.vendorName1
          }
        },
        {
          field: 'unitPrice1',
          editType: 'numeric',
          type: 'number',
          format: {
            decimalScale: typeDecimal('quantity')
          },
          editEnable: true,
          headerText: 'UnitPrice1',
          headerTooltip: t("UnitPrice1") as string,
          visible:true,
          width: 130,
          minWidth: 130,
          maxWidth: 130,
          textAlign: 'right'
        },
        {
          field: 'note1',
          headerText: "Note1",
          editType: 'text',
          editEnable: true,
          visible: true,
          headerTooltip: t("Note1") as string,
          width: 200,
          maxWidth: 350,
          minWidth: 150
        },
        {
          field: 'checkbox1',
          editType: 'checkbox',
          type: 'boolean',
          visible:true,
          editEnable: true,
          width: 100,
          textAlign: 'center',
          template: (e: any) => {
            return <><Input
              type='checkbox'
              disabled={true}
              checked={e?.rowData?.checkbox1}
            /></>
          }
        }
      ],
      editEnable: true,
      visible: true,
      width: 200,
      maxWidth: 350,
      minWidth: 150
    },
    {
      field: 'Plan2',
      headerText: "Phương án 2",
      children: [
        {
          field: 'vendorId2',
          headerText: "Supplier2",
          editType: 'selectTable',
          visible:true,
          editEnable: true,
          editSelectSettings: {
            columns: columnsSelectTable_Code_Name,
            loadOptions: (a: any, b: any) => loadOptionsVendor(a, b),
            options: optionVendor ?? [],
            filterKey: ['code', 'name'],
            fieldKey: 'value',
            menuWidth: 500
          },
          isClearable: true,
          headerTooltip: t("Supplier2") as string,
          width: 300,
          minWidth: 150,
          maxWidth: 300,
          template: (props: any) => {
            return props.rowData.vendorName2
          }
        },
        {
          field: 'unitPrice2',
          editType: 'numeric',
          type: 'number',
          format: {
            decimalScale: typeDecimal('quantity')
          },
          visible:true,
          editEnable: true,
          headerText: 'UnitPrice2',
          headerTooltip: t("UnitPrice2") as string,
          width: 130,
          minWidth: 130,
          maxWidth: 130,
          textAlign: 'right'
        },
        {
          field: 'note2',
          headerText: "Note2",
          editType: 'text',
          editEnable: true,
          visible: true,
          headerTooltip: t("Note2") as string,
          width: 200,
          maxWidth: 350,
          minWidth: 150
        },
        {
          field: 'checkbox2',
          editType: 'checkbox',
          type: 'boolean',
          editEnable: true,
          width: 100,
          textAlign: 'center',
          template: (e: any) => {
            return <><Input
              type='checkbox'
              disabled={true}
              checked={e?.rowData?.checkbox2}
            /></>
          }
        }
      ],
      editEnable: true,
      visible: true,
      width: 200,
      maxWidth: 350,
      minWidth: 150
    },
    {
      field: 'Plan3',
      headerText: "Phương án 3",
      children: [
        {
          field: 'vendorId3',
          headerText: "Supplier3",
          editType: 'selectTable',
          visible:true,
          editEnable: true,
          editSelectSettings: {
            columns: columnsSelectTable_Code_Name,
            loadOptions: (a: any, b: any) => loadOptionsVendor(a, b),
            options: optionVendor ?? [],
            filterKey: ['code', 'name'],
            fieldKey: 'value',
            menuWidth: 500
          },
          isClearable: true,
          headerTooltip: t("Supplier3") as string,
          width: 300,
          minWidth: 150,
          maxWidth: 300,
          template: (props: any) => {
            return props.rowData.vendorName3
          }
        },
        {
          field: 'unitPrice3',
          editType: 'numeric',
          type: 'number',
          format: {
            decimalScale: typeDecimal('quantity')
          },
          visible:true,
          editEnable: true,
          headerText: 'UnitPrice3',
          headerTooltip: t("UnitPrice3") as string,
          width: 130,
          minWidth: 130,
          maxWidth: 130,
          textAlign: 'right'
        },
        {
          field: 'note3',
          headerText: "Note3",
          editType: 'text',
          editEnable: true,
          visible: true,
          headerTooltip: t("Note3") as string,
          width: 200,
          maxWidth: 350,
          minWidth: 150
        },
        {
          field: 'checkbox3',
          editType: 'checkbox',
          type: 'boolean',
          visible:true,
          editEnable: true,
          width: 100,
          textAlign: 'center',
          template: (e: any) => {
            return <><Input
              type='checkbox'
              disabled={true}
              checked={e?.rowData?.checkbox3}
            /></>
          }
        }
      ],
      editEnable: true,
      visible: true,
      width: 200,
      maxWidth: 350,
      minWidth: 150
    },
    {
      field: 'command',
      textAlign: "center",
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      fixedType: 'right',
      commandItems,
      visible: true
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}