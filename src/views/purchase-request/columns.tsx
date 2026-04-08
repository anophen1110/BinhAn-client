import { formatBytes, formatDate, numericFormatted, typeDecimal } from "@utils/Utils"
import { Fragment, useContext } from "react"
import { useTranslation } from "react-i18next"
import { FileText, Image } from "becoxy-icons"
import { Badge } from 'reactstrap'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { PurchaseRequestContext } from './useContext'
import initAbility from "@src/configs/acl/initialAbility"
import { userAction, userSubject } from "@src/configs/acl/ability"
import { sizeTemplate, checkIsNumber, headerTemplate } from "@src/utility/Common"
import { connectString } from '@src/utility/context/map-object'
import { dateTemplate, dateTimeTemplate, numberExchangeMoneyTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberUnitpriceExchangeTemplate, numberUnitpriceOverseaTemplate, widthColumnProduct } from "@src/utility/tableTemplate"
import { objColor_DNM } from "@src/domain/constants/Option/anmi"
import { IBeColumnTable, ITemplateProps } from "be-table-template"
import { SourceCodeDefine } from "@src/utility/hooks/sourceCodeDefine"
import { currentProcessTemplate } from "../workflow/utility/Utils"
import { getOption } from "@src/utility/stores/getOption"
import { IColumnTable } from "react-table-edit"
import { ColumnTable } from "es-grid-template"
import { IFDataPurchaseRequestDetail } from "@src/domain/models/IPurchaseRequestDetail"
import * as Icon from 'becoxy-icons'
import { t } from "i18next"
import { columnsSelectTable_Code_CodeInternal, columnsSelectTable_Code_Name, columnsSelectTable_Key_Label, columnsSelectTable_Product } from "@src/utility/selectTable"
import { loadOptionProduct, loadOptionsVendor, loadSaleOrderSOCbx } from "../shared-modal/function/loadOption"
import { InventoryWarehouseView } from "../shared-modal/component/inventory"
import { PreviewImageTemplate } from "../shared-modal/component/previewImage"

const renderFilePreview = (file: any) => {
  if (file.type.startsWith('image')) {
    return <Image fontSize={20} />
  } else {
    return <FileText fontSize={20} />
  }
}
const filterOptions = { operator: 'contains', mode: 'Immediate' }

const statusTemplate = (props: any) => {
  const op = getOption({ resourceCode: SourceCodeDefine.DeNghiMuaHang, name: 'TRANG_THAI_DUYET' })
  return (
    <Badge className='text-capitalize' color={objColor_DNM[props.status]} pill>
      {op.find((a: any) => a.value === props.status)?.label ?? ''}
    </Badge>
  )
}

const statusPr: any = {
  1: 'primary',
  0: 'info'
}

export const priorityLevelTemplate = (value: number) => {
  const op = getOption({ resourceCode: '', name: 'MUC_DO_UU_TIEN' })
  return (
    <Badge className='text-capitalize' color={statusPr[value]} pill>
      {op.find((a: any) => a.value === value)?.label ?? ''}
    </Badge>
  )
}

export const headerColumns: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "requestNumber",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    headerTemplate,
    freeze: 'Left',
    type: 'string',
    filter: filterOptions
  },
  {
    isPrimaryKey: true,
    field: 'proposal',
    headerText: "RequestPurpose",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 300,
    minWidth: 100,
    maxWidth: 400,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'requestByName',
    headerText: "requestEmployee",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'departmentUseName',
    headerText: "Department",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'requestDate',
    headerText: "requestDate",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    textAlign: 'Center',
    // type: 'date',
    typeFilter: 'DateRange',
    hideOperator: true,
    headerTemplate,
    template: dateTemplate
  },
  {
    isPrimaryKey: true,
    field: 'purchaseTypeId',
    headerText: "requestType",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    headerTemplate,
    type: 'string',
    typeFilter: 'Checkbox',
    hideOperator: true,
    template: (props: any) => {
      return props?.purchaseTypeId ? props?.purchaseType : ''
    }
  },
  {
    isPrimaryKey: false,
    textAlign: "center",
    field: 'currentProcess',
    headerText: "WorkflowProcess",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 500,
    allowFiltering: false,
    allowSorting: false,
    hideOperator: true,
    isWorkFlow: true,
    template: currentProcessTemplate
  },
  {
    field: 'status',
    headerText: "Status",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    textAlign: 'Center',
    typeFilter: 'Checkbox',
    hideOperator: true,
    isWorkFlow: true,
    headerTemplate,
    template: statusTemplate
  }
]

export const columnsDetail: IBeColumnTable[] = [
  {
    width: 50,
    field: 'checkbox',
    fixedType: 'left'
  },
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
    headerText: "ProductCodeNB",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 250,
    type: 'string',
    fixedType: 'left'
  },
  {
    field: 'productCodeNcc',
    headerText: "ProductCodeNCC",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 250,
    type: 'string',
    fixedType: 'left'
  },
  {
    field: 'productName',
    headerText: "ProductNameNB",
    visible: true,
    width: 300,
    minWidth: 100,
    maxWidth: 350,
    type: 'string'
  },
  {
    field: 'productNameNcc',
    headerText: "ProductNameNCC",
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
    headerText: "QuantityRequest",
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
    field: 'unitName',
    headerText: "UnitMainDes",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 300,
    type: 'string'
  },
  {
    field: 'quantity',
    headerText: "quantityExchange",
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
    field: 'unitPrice',
    headerText: "UnitPriceDepartment",
    visible: true,
    textAlign: 'right',
    width: 120,
    minWidth: 100,
    maxWidth: 400,
    format: {
      decimalScale: typeDecimal('unitPriceOversea')
    },
    type: 'number'
  },
  {
    field: 'currencyCode',
    headerText: "Currency",
    visible: true,
    width: 120,
    minWidth: 100,
    maxWidth: 400,
    type: 'string'
  },
  {
    field: 'amount',
    type: 'number',
    headerText: "AmountExpected",
    visible: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 130,
    minWidth: 100,
    maxWidth: 400,
    haveSum: true
  },
  {
    field: 'deliveryDate',
    headerText: "DateNeed",
    visible: true,
    width: 120,
    minWidth: 80,
    maxWidth: 200,
    textAlign: 'center',
    type: 'date'
  },
  {
    field: 'sonumber',
    headerText: "SoNumber",
    visible: true,
    width: 140,
    minWidth: 80,
    maxWidth: 200,
    type: 'string'
  },
  {
    field: 'priorityLevel',
    headerText: "priorityLevel",
    visible: true,
    width: 140,
    minWidth: 80,
    maxWidth: 200,
    textAlign: 'center',
    template: (props: ITemplateProps) => {
      return priorityLevelTemplate(props.rowData?.priorityLevel)
    }
  }
]

export const headerColumnsAttachments = [
  {
    isPrimaryKey: true,
    field: 'icon',
    headerText: 'Icon',
    visible: true,
    width: '100',
    template: renderFilePreview
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: 'Tiêu đề',
    visible: true,
    width: '100'
  },
  {
    isPrimaryKey: true,
    field: 'name',
    headerText: 'Tên tệp',
    visible: true,
    width: '100'
  },
  {
    isPrimaryKey: true,
    field: 'size',
    headerText: 'Kính thước',
    visible: true,
    width: '100',
    template: formatBytes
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

export const ViewPOTemplate = (props: any) => {
  const {
    // setOpenModalViewPO,
    // openModalViewPO,
    handleModalViewPO,
    setDataViewPO
  } = useContext(PurchaseRequestContext)
  return (
    <div>
      <div className="d-flex justify-content-center">
        <div onClick={() => {
          handleModalViewPO()
          // setOpenModalViewPO(!openModalViewPO)
          setDataViewPO(props)
        }} color='light' style={styleCus} className='e-outline b-1'>
          i
        </div>
      </div>
    </div>

  )
}
const templateProduct = (props: any) => {
  return <Fragment>
    {`${props.productCode} - ${props.productName}`}
  </Fragment>
}

export const ColumnsOption: IGridColumns[] = [
  {
    field: 'stt',
    headerText: 'NO',
    textAlign: 'center',
    width: 50,
    minWidth: 40,
    maxWidth: 60,
    freeze: 'Left'
  },
  {
    field: 'productName',
    headerText: "Product",
    visible: true,
    width: 300,
    minWidth: 100,
    maxWidth: 350,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: templateProduct,
    freeze: 'Left'
  },
  {
    field: 'origin',
    headerText: "origin",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    field: 'stockQuantity',
    headerText: "StockQuantity",
    visible: true,
    textAlign: 'right',
    width: 100,
    minWidth: 100,
    maxWidth: 300,
    template: (props: ITemplateProps) => {
      return <InventoryWarehouseView data={props} />
    },
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 100,
    minWidth: 100,
    maxWidth: 300,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    visible: true,
    width: 300,
    minWidth: 100,
    maxWidth: 400,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    field: 'quantity',
    headerText: "QuantityRequest",
    visible: true,
    textAlign: 'right',
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate
  },
  {
    field: 'quantityApproved',
    headerText: "QuantityApproved",
    visible: true,
    textAlign: 'right',
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate
  },
  {
    field: 'unitPrice',
    headerText: "UnitPriceExpected",
    visible: true,
    textAlign: 'right',
    width: 160,
    minWidth: 160,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'unitPriceExchange',
    headerText: "UnitPriceExpectedExchange",
    visible: true,
    textAlign: 'right',
    width: 160,
    minWidth: 160,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberUnitpriceExchangeTemplate
  },

  {
    field: 'amount',
    headerText: "AmountExpected",
    visible: true,
    textAlign: 'right',
    width: 160,
    minWidth: 160,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'amountExchange',
    headerText: "AmountExpectedExchange",
    visible: true,
    textAlign: 'right',
    width: 160,
    minWidth: 160,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberExchangeMoneyTemplate
  },
  {
    field: 'deliveryDate',
    headerText: "DateNeed",
    visible: true,
    width: 140,
    minWidth: 80,
    maxWidth: 200,
    headerTemplate,
    textAlign: 'Center',
    clipMode: 'EllipsisWithTooltip',
    template: dateTemplate
  },
  {
    field: 'priorityLevel',
    headerText: "priorityLevel",
    visible: true,
    textAlign: 'Center',
    width: 140,
    minWidth: 80,
    maxWidth: 200,
    clipMode: 'EllipsisWithTooltip',
    template: ((props: any) => {
      return priorityLevelTemplate(props?.priorityLevel)
    }),
    headerTemplate
  },

  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 400,
    clipMode: 'EllipsisWithTooltip',
    headerTemplate
  },
  {
    field: 'quantityPurchase',
    headerText: "purchaseQuantity",
    visible: true,
    textAlign: 'right',
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate
  },
  {
    field: 'ponumber',
    headerText: "Purchase order",
    visible: true,
    textAlign: 'center',
    width: 120,
    minWidth: 100,
    maxWidth: 300,
    headerTemplate,
    clipMode: 'EllipsisWithTooltip',
    template: ViewPOTemplate
  }
]

const commandListFile: any = [
  { type: 'Download', buttonOption: { cssClass: 'e-flat', iconCss: 'e-download e-icons' }, title: 'Download' },
  initAbility.can(userAction.DELETE, userSubject.PurchaseRequest) && { type: 'Delete', buttonOption: { cssClass: 'e-flat', iconCss: 'e-delete e-icons' }, title: 'Delete' }
].filter(Boolean)

export const headerColumnsFile = [
  {
    field: 'title',
    headerText: 'Title',
    width: "auto",
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'name',
    headerText: 'File name',
    visible: true,
    width: "auto",
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'size',
    headerText: 'Size',
    width: "13%",
    template: sizeTemplate
  },
  {
    headerText: 'Action',
    textAlign: "center",
    width: "12%",
    commands: commandListFile
  }
]

const codeTemplate = (props: any) => {
  return (
    <div className='link-hover' onClick={() => window.open('/purchase-order', props.id)}>
      {props[props.column?.field]}
    </div>
  )
}

export const ColumnsViewPO: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "ponumber",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 120,
    maxWidth: 300,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions,
    template: codeTemplate
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 250,
    maxWidth: 350,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'purchaseType',
    headerText: "PurchaseType",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 150,
    maxWidth: 300,
    minWidth: 100,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'currencyCode',
    headerText: "Currency",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 80,
    maxWidth: 80,
    minWidth: 80,
    headerTemplate,
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'purchaseDate',
    headerText: "orderDate",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 100,
    maxWidth: 100,
    minWidth: 100,
    textAlign: 'center',
    headerTemplate,
    template: dateTimeTemplate,
    type: 'date',
    typeFilter: 'DateRange',
    hideOperator: true
  },
  {
    field: 'status',
    headerText: "Status",
    clipMode: 'EllipsisWithTooltip',
    visible: true,
    width: 100,
    maxWidth: 300,
    minWidth: 80,
    textAlign: 'center',
    template: statusTemplate,
    headerTemplate,
    typeFilter: 'Checkbox',
    type: 'string',
    hideOperator: true
  },
  {
    field: 'createdDate',
    headerText: "Created Date",
    clipMode: "EllipsisWithTooltip",
    textAlign: 'center',
    visible: true,
    width: 100,
    headerTemplate,
    template: dateTemplate
  }
]

const templateError = (props: any) => {
  const { t } = useTranslation()
  const data = props[props.column.field]?.map((a: string) => connectString(t, a.split(' ')))
  return <div style={{ color: 'red' }}>
    {data?.map((a: any, i: number) => <div key={i}>{a}</div>)}
  </div>
}
export const headerColumnsExcel: IGridColumns[] = [
  {
    isPrimaryKey: true,
    field: 'row',
    headerText: "Row",
    textAlign: 'Center',
    visible: true,
    width: 90,
    freeze: 'Left',
    headerTemplate
  },
  {
    isPrimaryKey: true,
    field: 'errors',
    headerText: "Listerror",
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    freeze: 'Left',
    headerTemplate,
    template: templateError
  },
  {
    field: 'productCode',
    headerText: "productCode",
    visible: true,
    width: 150,
    maxWidth: 300,
    minWidth: 100,
    freeze: 'Left',
    headerTemplate
  },
  {
    field: 'productName',
    headerText: "productName",
    visible: true,
    width: 300,
    maxWidth: 400,
    minWidth: 100,
    freeze: 'Left',
    headerTemplate
  },
  {
    field: 'unitCode',
    headerText: "unitCode",
    visible: true,
    width: 120,
    maxWidth: 300,
    minWidth: 100,
    headerTemplate

  },
  {
    field: 'unitName',
    headerText: "UnitName",
    visible: true,
    width: 150,
    maxWidth: 300,
    minWidth: 100,
    headerTemplate

  },
  {
    field: 'vendorCode',
    headerText: "vendorCode",
    visible: true,
    width: 150,
    maxWidth: 200,
    minWidth: 100

  },
  {
    field: 'quantity',
    editType: 'numeric',
    headerText: "quantity",
    visible: true,
    width: 100,
    maxWidth: 300,
    minWidth: 100,
    textAlign: 'right',
    template: (props: any) => {
      return !checkIsNumber(props?.[props.column.field]) ? props?.[props.column.field] : props?.[props.column.field] ? numericFormatted({ value: props?.[props.column.field], type: 'quantity' }) : ''
    }
  },
  {
    field: 'unitPrice',
    editType: 'numeric',
    headerText: "UnitPriceExpected",
    visible: true,
    width: 150,
    maxWidth: 200,
    minWidth: 100,
    textAlign: 'right',
    template: (props: any) => {
      return !checkIsNumber(props?.[props.column.field]) ? props?.[props.column.field] : props?.[props.column.field] ? numericFormatted({ value: props?.[props.column.field], type: 'quantity' }) : ''
    }
  },
  {
    field: 'deliveryDate',
    editType: 'date',
    headerText: "DateNeed",
    visible: true,
    width: 150,
    maxWidth: 200,
    minWidth: 100,
    template: (props: any) => {
      return props?.[props.column.field] ? formatDate(props?.[props.column.field]) : ''
    }
  },
  {
    field: 'priorityLevel',
    headerText: "priorityLevel",
    visible: true,
    width: 140,
    minWidth: 80,
    maxWidth: 200,
    textAlign: 'center',
    template: (props: any) => {
      return priorityLevelTemplate(Number(props?.priorityLevel))
    }
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 200,
    maxWidth: 400,
    minWidth: 150

  }
]

export const columnPurchaseRequest = () => {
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
      field: 'productCode',
      headerText: "ProductCodeNB",
      visible: true,
      width: 150,
      minWidth: 100,
      maxWidth: 250,
      fixedType: 'left'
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
      field: 'productName',
      headerText: "ProductNameNB",
      visible: true,
      width: 300,
      minWidth: 100,
      maxWidth: 350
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
      field: 'subUnitName',
      headerText: "Unit",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'subQuantity',
      headerText: "QuantityRequest",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200,
      haveSum: true
    },
    {
      field: 'unitName',
      headerText: "UnitMainDes",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 300
    },
    {
      field: 'quantity',
      headerText: "quantityExchange",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200,
      haveSum: true
    },
    {
      field: 'unitPrice',
      headerText: "UnitPriceDepartment",
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'currencyCode',
      headerText: "Currency",
      visible: true,
      width: 120,
      minWidth: 100,
      maxWidth: 400
    },
    {
      field: 'amount',
      headerText: "AmountExpected",
      visible: true,
      textAlign: 'right',
      width: 130,
      minWidth: 100,
      maxWidth: 400,
      haveSum: true
    },
    {
      field: 'deliveryDate',
      headerText: "DateNeed",
      visible: true,
      width: 120,
      minWidth: 80,
      maxWidth: 200,
      textAlign: 'center'
    },
    {
      field: 'sonumber',
      headerText: "SoNumber",
      visible: true,
      width: 140,
      minWidth: 80,
      maxWidth: 200
    },
    {
      field: 'priorityLevel',
      headerText: "priorityLevel",
      visible: true,
      width: 140,
      minWidth: 80,
      maxWidth: 200,
      textAlign: 'center',
      template: (props: ITemplateProps) => {
        return priorityLevelTemplate(props.rowData?.priorityLevel)
      }
    }
  ]
  return columnsPrint
}

export const renderColumnDetail = ({
  optionClassify,
  optionManufacturer,
  // optionProject,
  optionProduct,
  getProductPagingApi,
  typeModal,
  optionVendor,
  optionPriorityLevel,
  optionSoNumber,
  // optionEmployee,
  windowSize
}: {
  optionClassify: any[],
  optionManufacturer: any[],
  // optionProject: any[],
  optionProduct: any,
  getProductPagingApi: any,
  typeModal: string,
  optionVendor: any,
  optionPriorityLevel: any
  optionSoNumber: any
  // optionEmployee: any
  windowSize: any
}) => {
  const commandItems: any = [
    {
      id: 'ATTACHFILE',
      title: '',
      icon: <Icon.Paperclip fontSize={16} />,
      tooltip: "Đính kèm file ",
      template: (e: any) => {
        return (<div
          style={{ position: 'relative', display: 'inline-block', cursor: 'pointer', paddingRight: 20 }}
        >
          <Icon.Paperclip fontSize={15} />
          <span style={{ position: 'absolute', fontSize: 13 }}>{`(${e.file?.length ?? 0})`}</span>
        </div>)
      }
    },
    { id: 'DELETE', title: '', visible: typeModal !== 'View', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }

  ]
  const headerColumnsBE: ColumnTable<IFDataPurchaseRequestDetail>[] = [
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
      field: 'socode',
      editType: 'selectTable',
      editEnable: true,
      isClearable: true,
      headerText: "OrderNumber/Project",
      editSelectSettings: {
        options: optionSoNumber ?? [],
        columns: columnsSelectTable_Code_CodeInternal,
        loadOptions: (a: any, b: any) => loadSaleOrderSOCbx(a, b),
        fieldKey: 'code',
        fieldLabel: 'code',
        inputKey: 'saleOrderCode',
        menuWidth: 500
      },
      template(args) {
        return args.rowData.saleOrderNumber
      },
      headerTooltip: t("OrderNumber/Project") as string,
      width: 200,
      minWidth: 100,
      maxWidth: 300,
      fixed: 'left'
    },
    // {
    //   field: 'projectCode',
    //   editType: 'selectTable',
    //   headerText: 'OrderNumber/Project',
    //   fixedType: 'left',
    //   isClearable: true,
    //   editEnable: true,
    //   editSelectSettings: {
    //     columns: columnsSelectTable_Code_Name,
    //     options: optionProject,
    //     inputKey: 'name',
    //     fieldKey: 'code',
    //     fieldLabel: 'name',
    //     loadOptions: (a: any, b: any) => loadOptionGetDataView({
    //       setOption: b,
    //       keyword: a,
    //       viewId: listView.Project,
    //       filter: [
    //         { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
    //         { key: 'isActive', keyCode: 'isActive', ope: '==', value: 1, predicate: ';' }
    //       ]
    //     }),
    //     menuWidth: 600
    //   },
    //   template(args) {
    //     return args?.rowData?.productName
    //   },
    //   headerTooltip: t("Project") as string,
    //   width: 200,
    //   minWidth: 150,
    //   maxWidth: 450
    // },
    {
      field: 'productCode',
      editType: 'selectTable',
      headerText: 'ProductCode',
      fixedType: 'left',
      isClearable: true,
      editEnable: true,
      editSelectSettings: {
        columns: columnsSelectTable_Product,
        options: optionProduct,
        inputKey: 'code',
        fieldKey: 'code',
        loadOptions: (a: any, b: any) => loadOptionProduct(a, b, getProductPagingApi, t),
        menuWidth: widthColumnProduct(windowSize)
      },
      headerTooltip: t("ProductCode") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 450
    },
    {
      field: 'productName',
      headerText: "productName",
      width: 300,
      minWidth: 250,
      maxWidth: 550,
      headerTooltip: t("productName") as string,
      fixedType: 'left'
    },
    {
      field: 'manufacturerCode',
      editType: 'selectTable',
      headerText: 'Manufacturer',
      isClearable: true,
      editEnable: true,
      editSelectSettings: {
        columns: columnsSelectTable_Code_Name,
        options: optionManufacturer,
        inputKey: 'name',
        fieldKey: 'code',
        fieldLabel: 'name',
        menuWidth: 600
      },
      headerTooltip: t("Manufacturer") as string,
      width: 200,
      minWidth: 150,
      maxWidth: 450
    },
    {
      field: 'specificationCode',
      editType: 'text',
      headerText: 'Specification',
      editEnable: true,
      headerTooltip: t("Specification") as string,
      width: 170,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'unitCode',
      editType: 'selectTable',
      headerText: 'Unit',
      editEnable: (a) => a?.optionUnit?.length > 0,
      isClearable: true,
      editSelectSettings: {
        options: (a) => a?.optionUnit ?? [],
        columns: columnsSelectTable_Key_Label,
        menuWidth: 300,
        inputKey: "label"
      },
      template: (record) => {
        return <>{record.rowData?.unitName ?? ''}</>
      },
      headerTooltip: t("Unit") as string,
      width: 130,
      minWidth: 100,
      maxWidth: 150
    },
    {
      field: 'quantityStandard',
      editType: 'numeric',
      type: 'number',
      headerText: 'QuantityStandard',
      editEnable: true,
      isSummary: true,
      width: 170,
      minWidth: 110,
      maxWidth: 200,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'stockQuantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'StockQuantity',
      editEnable: false,
      isSummary: true,
      width: 150,
      minWidth: 110,
      maxWidth: 150,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      headerTooltip: t("StockQuantity") as string,
      template: (record) => {
        return <InventoryWarehouseView data={record.rowData} />
      }
    },
    {
      field: 'availableStockQuantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'AvailableStockQuantity',
      editEnable: false,
      isSummary: true,
      width: 170,
      minWidth: 110,
      maxWidth: 200,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    {
      field: 'quantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'Required purchase quantity',
      editEnable: true,
      isSummary: true,
      width: 170,
      minWidth: 110,
      maxWidth: 200,
      textAlign: 'right',
      format: {
        decimalScale: typeDecimal('quantity')
      }
    },
    
    {
      field: 'subUnitCode',
      editType: 'selectTable',
      headerText: 'UnitMainDes',
      editEnable: false,
      isClearable: true,
      editSelectSettings: {
        options: (a) => a?.optionUnitQd ?? [],
        columns: columnsSelectTable_Key_Label,
        menuWidth: 300,
        inputKey: "label"
      },
      template: (props) => {
        return <>{props.rowData?.subUnitName ?? ''}</>
      },
      headerTooltip: t("UnitMainDes") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'unitPrice',
      editType: 'numeric',
      type: 'number',
      headerText: 'UnitPrice target',
      editEnable: true,
      isSummary: true,
      format: {
        decimalScale: typeDecimal('unitPriceOversea')
      },
      textAlign: 'right',
      width: 170,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: 'subQuantity',
      editType: 'numeric',
      type: 'number',
      headerText: 'QuantityExchange',
      editEnable: false,
      isSummary: true,
      format: {
        decimalScale: typeDecimal('quantity')
      },
      textAlign: 'right',
      headerTooltip: t("QuantityExchange") as string,
      width: 170,
      minWidth: 110,
      maxWidth: 200
    },
    {
      field: "productImage",
      headerText: "Image",
      textAlign: "center",
      editEnable: false,
      headerTooltip: t("Image") as string,
      width: 170,
      minWidth: 100,
      maxWidth: 200,
      template: (record) => {
        return <PreviewImageTemplate data={record.rowData.productImage ?? ''} />
      }
    },
    {
      field: 'priorityLevel',
      editType: 'select',
      editEnable: true,
      isClearable: true,
      headerText: "RequestLevel",
      editSelectSettings: {
        options: optionPriorityLevel,
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 200
      },
      template: (record) => optionPriorityLevel.find((a: any) => a.value === record.rowData.priorityLevel)?.label ?? '',
      headerTooltip: t("RequestLevel") as string,
      width: 160,
      minWidth: 160,
      maxWidth: 300
    },
    {
      field: 'deliveryDate',
      type: 'date',
      editType: 'date',
      editEnable: true,
      headerText: "DateNeed",
      headerTooltip: t("DateNeed") as string,
      width: 160,
      minWidth: 100,
      maxWidth: 150
    },
    {
      field: 'vendorId',
      editType: 'selectTable',
      editEnable: true,
      isClearable: true,
      headerText: "Vendor",
      tooltipDescription: (args) => {
        const Vendor = optionVendor?.find((a: any) => a.id === args.rowData?.vendorId)
        return Vendor.name ?? ''
      },
      editSelectSettings: {
        options: optionVendor ?? [],
        columns: columnsSelectTable_Code_Name,
        loadOptions: (a: any, b: any) => loadOptionsVendor(a, b),
        fieldKey: 'value',
        fieldLabel: 'label',
        searchTextAsValue: true,
        inputKey: 'label',
        menuWidth: 500
      },
      template: (props: any) => {
        return <>{props.rowData?.vendorName ?? ''}</>
      },
      headerTooltip: t("Vendor") as string,
      width: 300,
      minWidth: 160,
      maxWidth: 600
    },
    {
      field: 'classify',
      editType: 'select',
      editEnable: true,
      isClearable: true,
      headerText: "Classify",
      editSelectSettings: {
        options: optionClassify,
        fieldKey: 'value',
        inputKey: 'label',
        menuWidth: 200
      },
      template: (record) => optionClassify.find((a: any) => a.value === record.rowData.classify)?.label ?? '',
      width: 160,
      minWidth: 160,
      maxWidth: 300
    },
    // {
    //   field: 'purchaseEmployeeId',
    //   editType: 'selectTable',
    //   editEnable: true,
    //   isClearable: true,
    //   headerText: "EmployeePurchase",
    //   editSelectSettings: {
    //     options: optionEmployee ?? [],
    //     columns: columnsSelectTable_Code_Name,
    //     menuWidth: 500,
    //     fieldKey: 'value',
    //     inputKey: 'label'
    //     // loadOptions: (a: any, b: any) => b(filterIncludes(optionEmployee ?? [], ['code', 'name', 'label', 'key'], a ?? ''))
    //   },
    //   template: (props: any) => {
    //     return <>{props.rowData?.purchaseEmployeeName ?? ''}</>
    //   },
    //   headerTooltip: t("EmployeePurchase") as string,
    //   width: 200,
    //   minWidth: 160,
    //   maxWidth: 300
    // },
    {
      field: 'note',
      headerText: "Note",
      editType: 'text',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 300,
      minWidth: 200,
      maxWidth: 600
    },
    {
      field: 'command',
      headerText: 'Actions',
      textAlign: "center",
      width: 100,
      fixed: 'right',
      commandItems,
      showInColumnChoose: false
    }
  ]
  return headerColumnsBE
}