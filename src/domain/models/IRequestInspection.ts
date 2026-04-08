import { IFileResponse } from "./IFileResponse"

export interface IRequestInspection {
  id?: string | undefined;
  organizationId: string
  purchaseOrderId?: string
  code?: string | undefined;
  type?: number
  requestEmployeeId?: string | undefined;
  requestEmployeeCode?: string | undefined;
  requestEmployeeName?: string | undefined;
  objectId?: string | undefined;
  objectCode?: string | undefined;
  objectName?: string | undefined;
  requestDate?: Date | undefined;
  status: number
  deliveryEmployee?: string
  invoiceNumber?: string
  invoiceDate?: Date
  warehouseId?: string | undefined;
  warehouseCode?: string | undefined;
  warehouseName?: string | undefined;
  currencyCode?: string | undefined;
  exchangeRate?: number
  calculation?: string | undefined;
  declarationNumber?: string | undefined;
  priority?: number | undefined;
  note?: string
  objectDeclareTax?: string
  checkAll?: boolean
  details: IRequestInspectionDetail[];
  files?: IFileResponse[],
  typeSubmit?: number
}

export interface IRequestInspectionDetail {
  id?:string
  organizationId?:string
  requestInspectionId?:string
  purchaseProductId?:string
  quantityRequest?:number
  quantityRemaining?:number
  sONumber?:string
  pONumber?:string
  expectedDeliveryDate?:Date
  objectId?:string
  objectCode?:string
  objectName?:string
  exportInvoice?:boolean
  invoiceNumber?:string
  invoiceDate?:Date
  warehouseId?:string
  warehouseCode?:string
  warehouseName?:string
  note?:string
}