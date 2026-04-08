export interface IMountAsn {AsnId: string, ItemReceipt: IACC_WarehouseIn[]}
export interface IACC_WarehouseIn {
  id: string
  code?: string
  asnId?: string
  asnCode?: string
  typeDocumentId: string//Loại chứng từ 
  typeDocument: number,
  importWarehouseId?: string
  importWarehouseName?: string
  importWarehouseCode?: string
  exportWarehouseId?: string
  exportWarehouseName?: string
  exportWarehouseCode?: string
  warehouseInType?: number,
  objectId?: string
  objectName?: string
  objectCode?: string,
  soNumberRef?: string,
  vendorCode?: string
  vendorCodeObject?: string
  poNumber?: string
  prodNumber?: string
  exportNumber?: string
  poVenderNumber?: string
  departmentName?: string
  departmentId?: string
  departmentCode?: string
  reference?: string
  note?: string
  deliver?: string
  description?: string,
  createdBy?: string
  updatedBy?: string
  createdDate?: Date
  updatedDate?: Date
  createdByName?: string
  updatedByName?: string,
  list: any[]
  files?: any[]
  DeleteList?: any[]
  Detail?: any[]
  DeleteDetail?: any[]
  Package?: any[]
  DeletePackage?: any[],
  isAuto?: number,
  moduleCode?:string,
  status?: number,
  reason?:string,
  haveSpecificationCode?: boolean,
  accountingDate?: Date,
  invoiceCode?: string,
  invoiceDate?: Date,
  warehouseInDate: Date
  employeeId?: string,
  employeeCode?: string,
  employeeName?: string,
  machiningId?: string,
  machiningCode?: string,
  machiningName?: string,
  customerId?: string,
  customerCode?: string,
  customerName?: string,
  usePallet?: boolean,
  soContract?: string,
  poContract?: string,
  soNumber?: string
  reasonCode?: string
  reasonName?: string
  itemFulfillmentId?: string
  itemFulfillmentCode?: string
  organizationId?: string,
  debitAccount?: string,
  creditAccount?: string,
  reasonId?: string,
  accountPeriodName?: string,
  accountPeriodId?: string,
  deliverName?: string,
  warehouseTransferId?: string,
  warehouseTransferCode?: string,
  warehouseOutId?: string,
  warehouseOutCode?: string
  refDocument?: any[]
  totalCost: number
  typeAllocation: number

}

export interface IItemReceiptSubmit extends IACC_WarehouseIn {}
export interface IItemReceiptSort {
  id: string
  sortOrder: number
}
export interface IFDataItemReceipt{
  id?: string
}
export interface IFWarehouseIn_ListBox{
  $organizationId?: string,
  $importWarehouseId?: string,
  $typeDocument?: number,
  $warehouseOutDate?: Date | undefined,
  $status?: number,
  $keyword?: string
}
export interface ItemReceiptSort {
  listGui: IItemReceiptSort[]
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

export interface IItemReceiptComboBox { 
  value: string
  label: string
  quantity: number
  units: string 
  ItemReceiptOriginal: number
}
