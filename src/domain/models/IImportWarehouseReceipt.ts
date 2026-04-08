import { IFDataImportWarehouseReceiptProduct } from "./IImportWarehouseReceiptProduct"

export interface IFDataImportWarehouseReceipt {
    id?: string | undefined,
    code?: string | undefined,
    importWarehouseId?: string | undefined,
    employeeId?:string | undefined,
    employeeCode?:string | undefined,
    employeeName?:string | undefined,
    note?: string | undefined,
    status?: number | undefined,
    importDate?: Date | undefined,
    totalQuantityImport: number,
    isAuto?: boolean,
    moduleCode?: string | undefined,
    listPurchaseProductId: string, 
    ListDetail?: IFDataImportWarehouseReceiptProduct[], 
    ListDeleteDetail?: IFDataDelete[],
}
export interface IFResponseListImportWarehouseReceiptApi {
    items: IFDataImportWarehouseReceiptProduct[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFDataDelete {
    id?: string
}

export interface IFPagingApi {
    Filter?: string,
    Order?: string,
    PageNumber: number,
    PageSize: number,
    ImportWarehouseId?: string,
}
