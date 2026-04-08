import { IFDataBinLocationLog } from "./IBinLocationLog"
import { IFileResponse } from "./IFileResponse"
import { IFDataRefDocument } from "./IRefDocument"

export interface IAsn {
  id?: string,
  organizationId?: string,
  code?: string,
  poNumber?: string,
  soNumber?: string,
  soNumberRef?: string,
  exportNumber?: string,
  prodNumber?: string,
  vendorId?: string,
  vendorName?: string,
  vendorCode?: string,
  vendorCodeObject?: string,
  customerId?: string,
  customerName?: string,
  customerCode?: string,
  warehouseId?: string,
  warehouseCode?: string,
  warehouseName?: string,
  fromWarehouseId?: string,
  fromWarehouseCode?: string,
  fromWarehouseName?: string,
  invoiceDate?: Date,
  carrierName?: string,
  carrierCode?: string,
  date?: any,
  expectedDate?: any,
  status?: number,
  createdBy?: string,
  isAuto?: number,
  reference?: string,
  reason?: string,
  deliveryMethodId?: string,
  deliveryMethodName?: string,
  shippingMethodId?: string,
  shippingMethodName?: string,
  note?: string,
  moduleCode?: string,
  type: number
  requestEmployeeId?:string
  requestEmployeeCode?:string
  requestEmployeeName?:string
  machiningId?:string
  machiningCode?:string
  machiningName?:string
  departmentName?:string
  departmentId?: string
  requestDate: Date
  deliveryMan?: string
  priorityLevel?: string
  priorityLevel_number?: number
  form?: string
  calculation?: string
  currencyCode?: string
  exchangeRate?: string
  taxDeclarationSubjectId?: string
  taxDeclarationSubjectCode?: string
  taxDeclarationSubjectName?: string
  checkAll?: boolean
  typeSubmit?: number
  files?: IFileResponse[] 
  Detail: IFDataBinLocationLog[]
  Delete: IFDataBinLocationLog[]
  columnText?: string
  columnText1?: string
  columnText2?: string
  columnText3?: string
  columnText4?: string
  columnText5?: string
  columnText6?: string
  columnText7?: string
  columnText18?: string
  refDocument?: IFDataRefDocument[]
}
export interface IAsnSubmit extends IAsn {}
export interface IAsnSort {
  id: string
  sortOrder: number
}

export interface AsnSort {
  listGui: IAsnSort[]
}

export interface IFPagingApi {
  skip?: number | undefined
  top?: number | undefined
  keyword?: string | undefined
  status?: number | undefined
  warehouseId?: string | undefined,
  startDate?: Date | undefined,
  endDate?: Date | undefined,
  vendorId?: string | undefined,
  listFilter?: any,
  Filter?: string,
}

export interface IAsnComboBox { 
  value: string
  label: string
  quantity: number
  units: string 
  AsnOriginal: number
}

export interface ICancelRequest {
  Id: string,
  Status: number
}
