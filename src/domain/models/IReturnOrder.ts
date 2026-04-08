import { IFileResponse } from "./IFileResponse"
import { IFDataReturnOrderProduct } from "./IReturnOrderProduct"
import { IFopPagingRequest } from "./IModel"

export interface IFDataReturnOrder {
    id?: string | undefined,
    code?: string | undefined,
    vendorId?: string | undefined,
    vendorCode?: string | undefined,
    vendorName?: string | undefined,
    vendorAddressId?: string | undefined,
    vendorAddress?: string | undefined,
    exchangeRate?: number
    currencyId?:string | undefined,
    currencyCode?:string,
    calculation?:string | undefined,
    currencyName?:string | undefined,
    employeeId?:string | undefined,
    employeeCode?: string | undefined,
    employeeName?: string | undefined,
    orderId?: string | undefined,
    orderCode?: string,
    note?: string | undefined,
    status?: number | undefined,
    approveBy?: string | undefined,
    approveByName?: string | undefined,
    approveComment?: string | undefined,
    approveDate?: Date | undefined,
    warehouseId?: string | undefined,
    warehouseCode?: string | undefined,
    warehouseName?: string | undefined,
    returnDate?: Date | undefined,
    totalAmountNoTax?: number,
    totalAmountTax?: number,
    isAuto?: boolean,
    moduleCode?: string | undefined,
    listPurchaseProductId?: string, 
    ListDetail?: IFDataReturnOrderProduct[], 
    ListDeleteDetail?: IFDataDelete[],
    dateRange?: any
    referenceData?: any
    files?: IFileResponse[]
    isUploadFile?: boolean
}
export interface IFResponseListReturnOrderApi {
    items: IFDataReturnOrderProduct[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFDataDelete {
    id?: string
}

export interface IProcessRequest{
    Id: string,
    Status?: number,
    ApproveComment?: string
}

export interface IReturnOrrderPaging extends IFopPagingRequest {
    IsCombobox?: boolean
  }
  
  interface IHeaderColumn {
    text: string;
    field: string;
  }

export interface IProgressReturnOrderExportRequest
  extends IReturnOrrderPaging {
  PurchaseTypeId?: string;
  StartExpectedDate?: Date;
  EndExpectedDate?: Date;
  StartPurchaseDate?: Date;
  EndPurchaseDate?: Date;
  Header: IHeaderColumn[];
}