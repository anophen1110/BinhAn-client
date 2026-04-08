import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
import { ISelectDefault } from '@src/domain/models'
import { dateTimeTemplate, headerTemplate } from '@src/utility/Common'
import { dateTemplate, numberOverseaMoneyTemplate, numberQuantityTemplate, numberUnitpriceOverseaTemplate } from "@src/utility/tableTemplate"
import { IBeColumnTable } from "be-table-template"

export const statusApprove: ISelectDefault[] = [
  {
    value: 0,
    label: "Chờ xử lý"
  },
  {
    value: 1,
    label: "Đang xử lý"
  },
  {
    value: 2,
    label: "Hoàn thành"
  }
]

export const statusHanld: ISelectDefault[] = [
  {
    value: 1,
    label: "Sửa được"
  },
  {
    value: 2,
    label: "Không sửa được"
  },
  {
    value: 3,
    label: "Sản xuất bù"
  },
  {
    value: 4,
    label: "Mua bù"
  },
  {
    value: 5,
    label: "Không bù được"
  },
  {
    value: 6,
    label: "Đổi trả NCC"
  }
]

const filterOptions = { operator: 'contains', mode: 'Immediate' }

export const headerColumns: IGridColumns[] = [
  {
    width: 40,
    type: 'checkbox',
    freeze: 'Left'
  },
  {
    isPrimaryKey: true,
    field: 'id',
    headerText: "ID",
    visible: true,
    width: '0'
  },
  {
    field: 'requestCode',
    headerText: "requestNumber",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    template: (props: any) => <u className='text-primary cursor-pointer' onClick={() => window.open('/purchase-request', props.requestId)}>
      {props.requestCode}
    </u>,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions,
    freeze: 'Left'
  },
  {
    field: 'productCode',
    headerText: "ProductCodeNCC",
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    freeze: 'Left',
    clipMode: 'EllipsisWithTooltip',
    template: (props: any) => `${props.productCode} - ${props.productName}`
  },
  {
    field: 'productName',
    headerText: "ProductNameNCC",
    visible: true,
    width: 350,
    maxWidth: 350,
    minWidth: 350,
    freeze: 'Left',
    clipMode: 'EllipsisWithTooltip',
    template: (props: any) => `${props.productCode} - ${props.productName}`
  },
  {
    field: 'purchaseTypeId',
    headerText: "requestType",
    visible: true,
    width: 175,
    maxWidth: 175,
    minWidth: 175,
    clipMode: 'EllipsisWithTooltip',
    typeFilter: 'Checkbox',
    hideOperator: true,
    template: (props:any) => {
      return props?.purchaseTypeId ? props.purchaseType : ''
    } 
  },
  {
    field: 'requestByName',
    headerText: "requestEmployee",
    visible: true,
    width: 175,
    maxWidth: 175,
    minWidth: 175,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'requestDate',
    headerText: "requestDate",
    visible: true,
    width: 150,
    maxWidth: 250,
    minWidth: 100,
    template: dateTemplate,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true
  },
  {
    field: 'deliveryDate',
    headerText: "NeedDate",
    visible: true,
    width: 140,
    maxWidth: 200,
    minWidth: 100,
    template: dateTemplate,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    typeFilter: 'DateRange',
    hideOperator: true
  },
  {
    field: 'priorityLevel',
    headerText: "priorityLevel",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Center',
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    typeFilter: 'Dropdown',
    hideOperator: true
  },
  {
    field: 'unitName',
    headerText: "Unit",
    visible: true,
    width: 130,
    maxWidth: 130,
    minWidth: 130,
    description: "Unit",
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions
  },
  {
    field: 'stockQuantity',
    headerText: "stockQuantity",
    visible: true,
    width: 135,
    maxWidth: 135,
    minWidth: 135,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'quantityApproved',
    headerText: "quantityApproved",
    visible: true,
    width: 135,
    maxWidth: 135,
    minWidth: 135,
    textAlign: 'Right',
    description: 'quantityApprovedDes',
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'quantityPurchase',
    headerText: "purchaseQuantity",
    visible: true,
    width: 150,
    maxWidth: 150,
    minWidth: 150,
    textAlign: 'Right',
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'orderStatus',
    headerText: "OrderStatus",
    visible: true,
    width: 160,
    maxWidth: 160,
    minWidth: 160,
    textAlign: 'Center',
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    typeFilter: 'Dropdown',
    hideOperator: true
  },
  {
    field: 'currencyCode',
    headerText: "CurrencyEstimate",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'unitPrice',
    headerText: "unitPriceEstimate",
    visible: false,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    clipMode: 'EllipsisWithTooltip',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'amount',
    headerText: "amountEstimate",
    visible: false,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    clipMode: 'EllipsisWithTooltip',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'vendorName',
    headerText: "vendorEstimate",
    visible: false,
    width: 400,
    maxWidth: 400,
    minWidth: 400,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'chooseQuantity',
    headerText: "chooseQuantity",
    visible: false,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    clipMode: 'EllipsisWithTooltip',
    template: numberQuantityTemplate,
    type: 'number',
    typeFilter: 'Number'
  },
  {
    field: 'chooseCurrency',
    headerText: "Currency",
    visible: true,
    width: 120,
    maxWidth: 120,
    minWidth: 120,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'choosePrice',
    headerText: "unitPrice",
    visible: true,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    clipMode: 'EllipsisWithTooltip',
    template: numberUnitpriceOverseaTemplate
  },
  {
    field: 'chooseAmount',
    headerText: "amount",
    visible: false,
    width: 150,
    maxWidth: 170,
    minWidth: 150,
    textAlign: 'Right',
    type: 'number',
    typeFilter: 'Number',
    clipMode: 'EllipsisWithTooltip',
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'chooseVendorName',
    headerText: "Vendor",
    visible: true,
    width: 400,
    maxWidth: 400,
    minWidth: 400,
    type: 'string',
    filter: filterOptions,
    clipMode: 'EllipsisWithTooltip'
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 300,
    maxWidth: 300,
    minWidth: 300,
    clipMode: 'EllipsisWithTooltip',
    type: 'string',
    filter: filterOptions
  }
]

export const columnsDetail: IBeColumnTable[] = [
  {
    field: '',
    headerText: 'NO',
    textAlign: 'center',
    template: (props: any) => {
      return (props.indexRow + 1)
    },
    width: 70,
    minWidth: 70,
    maxWidth: 70,
    fixedType: 'left'
  },
  {
    field: 'poCode',
    headerText: "Purchase order",
    visible: true,
    width: 180,
    maxWidth: 220,
    minWidth: 140
  },
  {
    field: 'purchaseDate',
    headerText: "PurchaseDate",
    visible: true,
    width: 180,
    maxWidth: 220,
    minWidth: 140
  },
  {
    field: 'declarationNumber',
    headerText: "DeclarationNumber",
    visible: true,
    width: 180,
    maxWidth: 220,
    minWidth: 140
  },
  {
    field: 'declarationDate',
    headerText: "DeclarationDate",
    visible: true,
    width: 180,
    maxWidth: 220,
    minWidth: 140,
    template: dateTemplate
  },
  {
    field: 'costName',
    headerText: "Cost name",
    visible: true,
    width: 250,
    maxWidth: 300,
    minWidth: 200
  },
  {
    field: 'requestAmount',
    headerText: "requestAmount",
    visible: true,
    width: 180,
    maxWidth: 220,
    minWidth: 140,
    template: numberOverseaMoneyTemplate
  },
  {
    field: 'billNumber',
    headerText: "Bill of lading number",
    visible: true,
    width: 180,
    maxWidth: 220,
    minWidth: 140
  },
  {
    field: 'note',
    headerText: "Note",
    visible: true,
    width: 250,
    maxWidth: 300,
    minWidth: 200
  }
]

export const sidebarColumns = [
  {
    field: '',
    headerText: '',
    width: 60,
    type: 'checkbox'
  },
  {
    field: 'orderCode',
    headerText: "OrderNumber",
    visible: true,
    width: 150,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'orderDate',
    headerText: "orderDate",
    visible: true,
    width: 150,
    headerTemplate,
    template: dateTimeTemplate,
    type: 'date',
    textAlign:"center",
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'itemFulfillmentCode',
    headerText: "ExportWarehouse",
    visible: true,
    width: 150,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'exportDate',
    headerText: "Shipment date",
    visible: true,
    width: 150,
    headerTemplate,
    template: dateTimeTemplate,
    type: 'date',
    textAlign:"center",
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'productCode',
    headerText: "Mã SPKH",
    visible: true,
    width: 150,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'productName',
    headerText: "Tên SPKH",
    visible: true,
    width: 150,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'productCodeInternal',
    headerText: "Mã SPNB",
    visible: true,
    width: 150,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'productNameInternal',
    headerText: "Tên SPNB",
    visible: true,
    width: 150,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'quantity',
    headerText: "QuantityWahouse",
    visible: true,
    width: 150,
    headerTemplate,
    type: 'string',
    textAlign:"right",
    clipMode: "EllipsisWithTooltip"
  },
  {
    field: 'orderType',
    headerText: "OrderType",
    visible: true,
    width: 150,
    headerTemplate,
    type: 'string',
    clipMode: "EllipsisWithTooltip"
  }
]