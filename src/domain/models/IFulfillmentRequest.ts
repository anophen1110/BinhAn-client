import { DateTime } from "@syncfusion/ej2-react-charts"

export interface IFPagingApi {
  pageNumber?: number | undefined
  pageSize?: number | undefined
  order?: string | undefined
  filter?: any
  keyWord?: string | undefined
  isPicking?:number | undefined
  type?: number | null
  status?: number | null
  fromDate?: any
  toDate?: any
  statusExport?: any
}

export interface IFCbxApi {
  $status?: string | undefined
  $id?: number | undefined
  $type?: number | undefined
  $isExport?: number | undefined
  $warehouseId?: string | undefined
}

export interface IFDatdaFulfillmentRequestDetail{
  id?: string
  fieldId?: string
  asnId?: string
  asnCode?: string
  itemReceiptId?: string
  productId?: string
  productCode?: string
  productName?: string
  productImage?: string
  sku?: string
  gtin?: string
  origin?: string
  unitType?: string
  unitCode?: string
  unitName?: string
  stockQuantity?: number
  quantity?: number
  quantityNg?: number,
  quantityOk?: number
  quantityReceipt?: number
  quantityReturn?: number
  unitPrice?: number
  taxRate?: number
  tax?: number
  note?: string
  packages?: number
  weight?: number
  length?: number
  width?: number
  height?: number
  categoryRootId: string | undefined
}

export interface IFDataFulfillmentRequest {
  id:string | undefined
  type:number | undefined
  warehouseId:string | undefined
  warehouseCode:string | undefined
  warehouseName:string | undefined
  toWarehouseId:string | undefined
  toWarehouseCode:string | undefined
  toWarehouseName:string | undefined
  code: string | undefined
  sonumber: string | undefined
  poNumber: string | undefined
  prodNumber: string | undefined
  asnIdOrigin: string | undefined
  asnCodeOrigin: string | undefined
  vendorId: string | undefined
  vendorCode: string | undefined
  vendorName: string | undefined
  customerId: string | undefined
  customerId_Other?: string | undefined
  customerCode: string | undefined
  customerName: string | undefined
  department: string | undefined
  departmentName?: string 
  departmentCode?: string 
  departmentId?: string 
  deliveryName: string | undefined
  deliveryAddress: string | undefined
  deliveryCountry: string | undefined
  deliveryProvince: string | undefined
  deliveryDistrict: string | undefined
  deliveryWard: string | undefined
  deliveryNote: string | undefined
  estimatedDeliveryDate: Date | undefined
  description: string | undefined
  reason: string | undefined
  shippingMethodId: string | undefined
  shippingMethodName: string | undefined
  deliveryMethodId: string | undefined
  deliveryMethodName: string | undefined
  status: number | undefined
  note: string | undefined
  details: IFDatdaFulfillmentRequestDetail[]
  deletes: Delete[]
  isAuto?: number | undefined
  moduleCode?: string | undefined
  requestDate?: Date
  requestBy?: string
  requestByName?: string
  receiveBy?: string
  receiveByName?: string
  machiningCode?: string
  machiningId?: string
  machiningName?: string
  deliveryOrderId?: string
  deliveryOrderCode?: string,
  deliveryOrderType?: string
  reasonId?: string
  reasonCode?: string
  deliveryMan?: string
  priorityLevel?: string
  form?: string
  taxDeclarationSubjectId?: string
  taxDeclarationSubjectCode?: string
  taxDeclarationSubjectName?: string
  place?: string
  invoiceNumber?: string
  invoiceDate?: Date
  comment?: string
  isTransferProcess?: boolean
  itemReceiptId?: string
  itemReceiptCode?: string
  inventoryCountId?: string
  inventoryCountCode?: string,
  warehouseInType: number,
  warehouseInFromDate?: Date,
  warehouseInToDate?: Date
  refDocument?: any[]
}

export interface Delete {
  id: string
}
export interface IFResponseListFulfillmentRequestApi {
  items: IFDataFulfillmentRequest[]
  total: number,
  pageSize: number,
  pageIndex: number,
  status: boolean,
  detailErrors: any
}
export interface IFFulfillmentRequestStatus {
  id?:string | undefined
  status?:number | undefined
}

export interface IFFulfillmentRequestApprove {
  id?:string | undefined
  ActionApprove?:string | undefined
  Comment?:string | undefined
  Status?:number | undefined
}