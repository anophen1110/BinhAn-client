import { IFileResponse } from "./IFileResponse"
import { IFDataPurchaseDiscountProduct } from "./IPurchaseDiscountProduct"

export interface IFDataPurchaseDiscount {
    id?: string | undefined,
    code?: string | undefined,
    vendorId?: string | undefined,
    vendorCode?: string | undefined,
    vendorName?: string | undefined,
    vendorAddressId?: string | undefined,
    vendorAddress?: string | undefined,
    exchangeRate?: number
    calculation?:string | undefined,
    currencyId?:string | undefined,
    currencyCode?:string,
    currencyName?:string | undefined,
    employeeId?:string | undefined,
    employeeCode?:string | undefined,
    employeeName?:string | undefined,
    purchaseOrderId?: string | undefined,
    purchaseOrderCode?: string | undefined,
    note?: string | undefined,
    status?: number | undefined,
    discountDate?: Date | undefined,
    approveBy?: string | undefined,
    approveByName?: string | undefined,
    approveComment?: string | undefined,
    approveDate?: Date | undefined,
    totalAmountNoTax?: number,
    totalAmountTax?: number,
    isAuto?: boolean,
    moduleCode?: string | undefined,
    listPurchaseProductId?: string, 
    ListDetail?: IFDataPurchaseDiscountProduct[], 
    ListDeleteDetail?: IFDataDelete[],
    dateRange?: any
    referenceData?: any
    files?: IFileResponse[]
}
export interface IFResponseListPurchaseDiscountApi {
    items: IFDataPurchaseDiscountProduct[]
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