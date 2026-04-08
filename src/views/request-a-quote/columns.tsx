import { useTranslation } from "react-i18next"
import { Badge, Input } from 'reactstrap'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { dateTemplate } from "@src/utility/tableTemplate"
import { dateTimeTemplate, headerTemplate } from '@src/utility/Common'
import { IBeColumnTable, ITemplateProps } from "be-table-template"
import { columnsSelectTable_Employee, columnsSelectTable_ProductNB, columnsSelectTable_Vendor, typeDecimal } from "@src/utility/Utils"
import { ColumnTable } from "es-grid-template"
import * as Icon from 'becoxy-icons'
import { columnsSelectTable_Key_Label, columnsSelectTable_Product3 } from "@src/utility/selectTable"
import { loadOptionEmployee, loadOptionProduct2, loadOptionProductCustomer, loadOptionVendor } from "../shared-modal/function/loadOption"
import { getOption } from "@src/utility/stores/getOption"

const statusObj: any = {
  3: 'light-danger',
  2: 'light-success',
  1: 'light-warning',
  0: 'light-secondary'
}

const statusTemplate = (props: any) => {
  const { t } = useTranslation()
  return (
    <Badge className='text-capitalize' color={statusObj[props.status]} pill>
      {t(props.column.source.find((a: any) => a.value === props.status)?.label)}
    </Badge>
  )
}

export const removeArrayProperties = <T extends Record<string, any>>(obj: T): Partial<T> => {
  const result: Partial<T> = {}
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (!Array.isArray(obj[key])) {
        result[key] = obj[key]
      }
    }
  }

  return result
}

export const headerColumns : IGridColumns[]  = [
  {
    field: 'requestDate',
    headerText: "RequestDate",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    template: dateTemplate,
    type: 'string',
    hideOperator: true,
    typeFilter: 'DateRange',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Số YCBG",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    headerTemplate,
    type: 'string',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'note',
    headerText: "Note",
    width: 300,
    minWidth: 250,
    maxWidth: 350,
    headerTemplate,
    type: 'string',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'employeeName',
    headerText: "Trợ lý bán hàng",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 250,
    headerTemplate,
    type: 'string',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'departmentName',
    headerText: "Bộ phận",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 250,
    headerTemplate,
    type: 'string',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'dueDate',
    headerText: "Hạn báo giá",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 200,
    headerTemplate,
    template: dateTimeTemplate,
    type: 'string',
    hideOperator: true,
    typeFilter: 'DateRange',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    template: statusTemplate,
    type: 'string',
    typeFilter: 'Checkbox',
    hideOperator: true,
    clipMode: 'EllipsisWithTooltip'
  }
]
export const columnDetails: IBeColumnTable[] = [
  {
    field: '',
    headerText: 'Order',
    textAlign: 'center',
    template: (props: any) => {
      return (props.indexRow + 1)
    },
    width: 50,
    minWidth: 40,
    maxWidth: 60,
    fixedType: 'left'
  },
  {
    field: 'productCode',
    headerText: "ProductCodeNCC",
    tooltipHeaderDescription:'ProductCodeNhaCungCap',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 250,
    fixedType: 'left'
  },
  {
    field: 'productCodeNB',
    headerText: "ProductCodeNB",
    tooltipHeaderDescription:'ProductCodeNoiBo',
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 250,
    fixedType: 'left'
  },
  {
    field: 'productName',
    headerText: "ProductNameNCC",
    tooltipHeaderDescription:'ProductNameNhaCungCap',
    visible: true,
    width: 300,
    minWidth: 250,
    maxWidth: 350,
    fixedType: 'left'
  },
  {
    field: 'quantity',
    editType: 'numeric',
    type: 'number',
    headerTextAlign: 'right',
    headerText: 'Quantity',
    haveSum: true,
    textAlign: 'right',
    format: {
      decimalScale: typeDecimal('quantity')
    },
    width: 130,
    minWidth: 130,
    maxWidth: 130,
    visible: true
  },
  {
    field: 'vendorName',
    headerText: "Vendor",
    visible: true,
    width: 250,
    minWidth: 120,
    maxWidth: 400
  },
  {
    field: 'unitPriceBp',
    editType: 'numeric',
    type: 'number',
    headerTextAlign: 'right',
    headerText: 'UnitPriceDepartment',
    haveSum: true,
    textAlign: 'right',
    visible: true,
    format: {
      decimalScale: typeDecimal('unitPriceOversea')
    },
    width: 120,
    minWidth: 120,
    maxWidth: 120
  },
  {
    field: 'amount',
    editType: 'numeric',
    type: 'number',
    headerText: "Amount",
    visible: true,
    haveSum: true,
    format: {
      decimalScale: typeDecimal('overseaMoney')
    },
    width: 120,
    minWidth: 120,
    maxWidth: 120,
    textAlign: 'right',
    headerTextAlign: 'right'
  },
  {
    field: 'customerName',
    headerText: "Customer",
    visible: true,
    width: 250,
    minWidth: 120,
    maxWidth: 400
  },
  {
    field: 'customerBusinessForm',
    headerText: "CustomerBusinessForm",
    visible: true,
    width: 150,
    minWidth: 120,
    maxWidth: 400
  },
  {
    field: 'businessEmployeeName',
    headerText: "BusinessEmployee",
    visible: true,
    width: 150,
    minWidth: 120,
    maxWidth: 400
  },
  {
    field: 'tTO',
    headerText: "TTO",
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 120
  },
  {
    field: 'estimatedDeliveryTime',
    headerText: "EstimatedDeliveryTime",
    type: 'number',
    format: {
      decimalScale: 0
    },
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 120
  },
  {
    field: 'completionConfirmationDate',
    headerText: "CompletionConfirmationDate",
    type: 'date',
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 120
  },
  {
    field: 'actualCompletionDate',
    headerText: "ActualCompletionDate",
    type: 'date',
    visible: true,
    width: 120,
    minWidth: 120,
    maxWidth: 120
  },
  {
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300,
    template: (props: ITemplateProps) => {
      const optionStatusDetail_YCBG = getOption({name: 'optionStatusDetail_YCBG'})
      return optionStatusDetail_YCBG.find(x => x.value === props.rowData.status)?.label
    }
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 300,
    minWidth: 300,
    maxWidth: 300
  }
]

export const headerColumnsYCBG : IGridColumns[]  = [
  {
    field: 'requestDate',
    headerText: "RequestDate",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    template: dateTemplate,
    type: 'string',
    hideOperator: true,
    typeFilter: 'DateRange',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: true,
    field: 'code',
    headerText: "Số YCBG",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 300,
    headerTemplate,
    type: 'string',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'note',
    headerText: "Note",
    width: 300,
    minWidth: 250,
    maxWidth: 350,
    headerTemplate,
    type: 'string',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'employeeName',
    headerText: "Trợ lý bán hàng",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 250,
    headerTemplate,
    type: 'string',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'departmentName',
    headerText: "Bộ phận",
    visible: true,
    width: 200,
    minWidth: 150,
    maxWidth: 250,
    headerTemplate,
    type: 'string',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'dueDate',
    headerText: "Hạn báo giá",
    visible: true,
    width: 150,
    minWidth: 150,
    maxWidth: 200,
    headerTemplate,
    template: dateTimeTemplate,
    type: 'string',
    hideOperator: true,
    typeFilter: 'DateRange',
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'status',
    headerText: "Status",
    visible: true,
    width: 150,
    minWidth: 100,
    maxWidth: 200,
    headerTemplate,
    template: statusTemplate,
    type: 'string',
    typeFilter: 'Checkbox',
    hideOperator: true,
    clipMode: 'EllipsisWithTooltip'
  }
]

export const renderColumnsDetail = ({
  optionProduct, optionOrigin, optionCurrency, optionMaterial, optionTax, optionManufacturer, optionUnit, optionEmployee, optionObject, typeModal
}: {
  optionProduct: any,
  optionOrigin: any,
  optionCurrency: any,
  optionMaterial: any,
  optionTax: any,
  optionManufacturer: any,
  optionUnit: any,
  optionEmployee: any,
  optionObject: any,
  typeModal: any
}) => {
  const commandItems: any = [typeModal === 'ConfirmationQuotation' && { id: 'PLUS', title: '', icon: <Icon.Plus fontSize={16} />, tooltip: "Cập nhật mã SP NCC" }]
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
      fixedType: 'left',
      headerText: 'ProductCodeKH', //mã sp NCC
      width: 250,
      visible: true,
      isClearable: true,
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      template: (props: any) => {
        return props.rowData?.productCode ? <>{props.rowData?.productCode}</> : <></>
      },
      editType: 'selectTable',
      editSelectSettings: {
        columns: columnsSelectTable_Product3,
        options: optionProduct,
        fieldKey: 'customerProductCode',
        inputKey: 'customerProductCode',
        loadOptions: (a: any, b: any) => loadOptionProductCustomer(a, b),
        menuWidth: 1000,
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        },
        searchTextAsValue: true
      }
    },
    {
      field: 'productName',
      headerText: 'ProductCodeKH', // tên sp NCC
      width: 350,
      fixedType: 'left'
    },
    {
      field: 'productCodeInternal', // mã sp nội bộ
      headerText: 'ProductCodeNB',
      width: 250
    },
    {
      field: 'productNameInternal',
      headerText: 'ProductCodeNB', // tên sp nội bộ 
      width: 350
    },
    {
      field: 'specifications',
      editType: 'text',
      headerText: 'Specification', // Quy cách
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      width: 150
    },
    {
      field: 'originId',
      editType: 'selectTable',
      headerText: 'Origin', // Xuất xứ
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      editSelectSettings: {
        options: optionOrigin,
        filterKey: ['code', 'label'],
        inputKey: 'label',
        fieldValue: 'key',
        columns: columnsSelectTable_Key_Label,
        menuWidth: 200
      },
      width: 150,
      template: (props: any) => {
        return props.rowData.origin
      }
    },

    {
      field: 'description',
      editType: 'text',
      headerText: 'Description', // mô tả
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      width: 300
    },
    {
      field: 'unitPriceTarget',
      headerText: 'unitPriceTarget', // Giá mục tiêu
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      width: 130,
      textAlign: 'right',
      haveSum: true
    },
    {
      field: 'currency',
      editType: 'select',
      headerText: 'Currency', // tiền tệ
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      editSelectSettings: {
        options: optionCurrency
      },
      width: 150
    },
    {
      field: 'desiredDeliveryDate',
      editType: 'date',
      type: 'date',
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      visible: true,
      headerText: 'desiredDeliveryDate', //Thời gian giao hàng mong muốn
      textAlign: 'center',
      width: 200
    },
    {
      field: 'quantity',
      headerText: 'Quantity', // số lượng 
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('quantity')
      },
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      width: 130,
      textAlign: 'right',
      haveSum: true
    },
    {
      field: 'unitCode',
      editType: 'select',
      headerText: 'Unit', // ĐVT
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      editSelectSettings: {
        fieldValue: 'key',
        options: optionUnit
      },
      width: 150,
      template: (props: any) => {
        return props.rowData.unitName
      }
    },
    {
      field: 'material',
      editType: 'selectTable',
      headerText: 'Material', // Vật liệu
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      editSelectSettings: {
        columns: columnsSelectTable_ProductNB,
        menuWidth: 600,
        options: optionMaterial,
        fieldKey: 'name',
        inputKey: 'name',
        loadOptions: (a: any, b: any) => loadOptionProduct2(a, b),
        searchTextAsValue: true
      },
      width: 150
    },
    {
      field: 'tax',
      headerText: 'taxVAT', // % thuế VAT
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('rate') //exchangeMoney
      },
      isSummary: false,
      textAlign: 'right',
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      width: 150
    },
    {
      field: 'taxDiscount',
      headerText: 'taxDiscount', // % Chiết khấu
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('rate') //exchangeMoney
      },
      isSummary: false,
      textAlign: 'right',
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      width: 150
    },
    {
      field: 'sendPrice',
      headerText: 'sendPrice', // gửi giá nếu có
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      isSummary: false,
      width: 130,
      textAlign: 'right'
    },
    {
      field: 'manufacturerId',
      editType: 'selectTable',
      headerText: 'manufacturer', // Hãng sản xuất
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      editSelectSettings: {
        filterKey: ['code', 'label'],
        inputKey: 'label',
        fieldValue: 'key',
        options: optionManufacturer,
        columns: columnsSelectTable_Key_Label,
        menuWidth: 150
      },
      width: 150,
      template: (props: any) => {
        return props.rowData.manufacturerName
      }
    },
    {
      field: 'plasticType',
      editType: 'text',
      headerText: 'plasticType', // Loại nhựa
      editEnable: (!(typeModal === 'View' || typeModal === 'ConfirmationQuotation')),
      width: 150
    },

    //==========================của form xác nhận=======================================//
    {
      field: 'isMoq',
      headerText: 'Technique',
      editType: 'checkbox',
      editEnable: (!(typeModal === 'View')),
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      width: 200,
      textAlign: 'center',
      template: (e: any) => {
        return <Input
          type='checkbox'
          disabled={true}
          checked={e?.rowData?.isMoq}
        />
      }
    },
    {
      field: 'employeeIdPo',
      editType: 'selectTable',
      headerText: 'EmpPurchase', // nhân viên mua hàng
      editEnable: (!(typeModal === 'View')),
      editSelectSettings: {
        columns: columnsSelectTable_Employee,
        loadOptions: loadOptionEmployee,
        filterKey: ['code', 'label'],
        inputKey: 'label',
        fieldValue: 'key',
        menuWidth: 400,
        options: optionEmployee
      },
      visible: true,
      width: 200,
      template: (row: any) => optionEmployee.find((a: any) => a.value === row.rowData.employeeIdPo)?.label
    },
    {
      field: 'currencyBuy',
      editType: 'select',
      headerText: 'currencyBuy', // tiền tệ mua vào
      editEnable: (!(typeModal === 'View')),
      editSelectSettings: {
        options: optionCurrency
      },
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      width: 150

    },
    {
      field: 'exchangeRateBuy',
      headerText: 'ExchangeRate', // tỷ giá mau vào
      editType: 'numeric',
      editEnable: true,
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      isSummary: false,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'unitPrice',
      headerText: 'UnitPriceNCC', //'Đơn giá NCC
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: false,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'unitPriceQd',
      headerText: 'UnitPriceNCCQĐ', //'Đơn giá NCC
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: false,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'vendorCode',
      headerText: 'Vendor', // ncc
      width: 250,
      isClearable: true,
      editEnable: (!(typeModal === 'View')),
      template: (row: any) => optionObject.find((a: any) => a.value === row.rowData.vendorCode)?.label,
      tooltipDescription(args) {
        const rowData = args.rowData
        const vendor = optionObject.find((a: any) => a.value === rowData.vendorCode)
        return vendor ? vendor.label : ''
      },
      editType: 'selectTable',
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      editSelectSettings: {
        columns: columnsSelectTable_Vendor,
        options: optionObject,
        inputKey: 'label',
        filterKey: ['key'],
        fieldValue: 'key',
        loadOptions: loadOptionVendor,
        menuWidth: 600,
        defaultValue: (value: any) => {
          return value ? { label: value, value, code: value } : null
        }
      }
    },
    {
      field: 'amountTransport',
      headerText: 'transport', //'Vận chuyển về VN
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      width: 200,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'taxImport',
      headerText: 'Import tax %', //'% thuế NK
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: false,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'amountTaxImport',
      headerText: 'amountTaxImport', //'Tiền thuế NK
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      width: 150,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'unitPriceImport',
      headerText: 'unitPriceImport', //'Đơn giá sau thuế NK
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: false,
      width: 200,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'impCustomsFee',
      headerText: 'impCustomsFee', //'Khai HQ nhập khẩu
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      width: 180,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'totalAmountShip',
      headerText: 'totalAmountShip', //'Tổng vận chuyển 
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      width: 180,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },

    {
      field: 'amountShip',
      headerText: 'amountShip', //'CP VC của 1 PCS
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      width: 180,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'totalConsignmentFee',
      headerText: 'totalConsignmentFee', //'Tổng phí hàng ủy thác
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      width: 180,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'consignmentFee',
      headerText: 'consignmentFee', //'phí hàng ủy thác
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: false,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'unitPriceWarehouse',
      headerText: 'unitPriceWarehouse', //'Đơn giá về kho ASG
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: false,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'amountWarehouse',
      headerText: 'amountWarehouse', //Thành tiền đến kho ASG
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: true,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'taxRate',
      headerText: '% VAT', //% VAT
      editType: 'selectTable',
      format: {
        decimalScale: typeDecimal('rate')
      },
      editSelectSettings: {
        fieldValue: 'rate',
        columns: columnsSelectTable_Key_Label,
        inputKey: 'rate',
        options: optionTax,
        menuWidth: 300
      },
      template: (props: any) => {
        return props.rowData.taxRate
      },
      editEnable: (!(typeModal === 'View')),
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'amountTax',
      headerText: 'amountTax', //Tiền VAT
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: false,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'amount',
      headerText: 'Final money', //Thành tiền cuối cùng
      editType: 'numeric',
      type: 'number',
      format: {
        decimalScale: typeDecimal('exchangeMoney')
      },
      editEnable: (!(typeModal === 'View')),
      isSummary: true,
      width: 130,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'effectDate',
      editType: 'date',
      type: 'date',
      editEnable: (!(typeModal === 'View')),
      headerText: 'effectDate',
      textAlign: 'center',
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      width: 200
    },
    {
      field: 'date1',
      editType: 'date',
      headerText: 'Estimated delivery time (days)',
      type: 'date',
      editEnable: (!(typeModal === 'View')),
      isSummary: false,
      width: 200,
      visible: (!(typeModal === 'Edit' || typeModal === 'Add' || typeModal === 'Copy')),
      textAlign: 'right'
    },
    {
      field: 'note',
      editType: 'text',
      headerText: 'Note',
      editEnable: (!(typeModal === 'View')),
      width: 200
    },
    {
      field: 'command',
      visible: (!(typeModal === 'View')),
      textAlign: "center",
      width: 100,
      fixedType: 'right',
      commandItems
    }
  ]
  return headerColumns.map(x => ({ ...x, sorter: false }))
}