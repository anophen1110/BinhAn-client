// import { IFDataImportWarehouseDetail } from "./IImportWarehouseDetail"

import { IFileResponse } from "./IFileResponse"

export interface IFDataImportWarehouse {
    id?: string | undefined,
    organizationId?: string | undefined,
    code?: string | undefined;
    orderCode?: string | undefined,
    orderId?: string | undefined,
    vendorId?: string | undefined,
    vendorCode?: string | undefined,
    vendorName?: string | undefined,
    description?: string | undefined,
    reason?: string | undefined,
    warehouseId?: string | undefined,
    warehouseCode?: string | undefined,
    warehouseName?: string | undefined,
    employeeId?: string | undefined,
    employeeCode?: string | undefined,
    employeeName?: string | undefined,
    expectedDate?: Date | undefined,
    shippingMethodId?: string | undefined,
    shippingMethodName?: string | undefined,
    deliveryMethodName?: string | undefined,
    deliveryMethodId?: string | undefined,
    address?: string | undefined,
    country?: string | undefined,
    province?: string | undefined,
    district?: string | undefined,
    ward?: string | undefined,
    exchangeRate?: number
    currencyId?:string | undefined,
    currencyCode?:string | undefined,
    currencyName?:string | undefined,
    totalOrderQuantity?: number
    totalRequestQuantity?: number
    totalImportedQuantity?: number
    note?: string | undefined,
    status?: number | undefined,
    approveComment?: string | undefined;
    receiptStatus?: number | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined
    listPurchaseProductId?: string, 
    ListDetail?: IImportWarehouseDetail[], 
    ListDeleteDetail?: IFDataDelete[],
    isAuto?: boolean | undefined;
    moduleCode?: string | undefined;
    requestDate?: Date
    dateRange?: any
    referenceData?: any
    files?: IFileResponse[]
}
export interface IFResponseListImportWarehouseApi {
    items: IFDataImportWarehouse[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFDataDelete {
    id?: string
}

export interface IImportWarehouseDetail{
    id?: string
    purchaseProductId?: string
    importWarehouseId?: string
    purchaseOrderId?: string
    purchaseOrderCode?: string
    productId?: string
    productCode?:string
    productName?:string
    productImage?:string
    origin?: string
    unitCode?: string | undefined,
    unitName?: string | undefined,
    unitType?: string | undefined,
    expectedDeliveryId?: string | undefined
    expectedDate?: Date | undefined,
    note?:string
    categoryRootId?:string
    stockQuantity?: number
    quantityRequest: number
    quantityOrder: number,
    //Số lượng thực nhập
    quantityImported: number,
    //Số lượng đã đề nghị nhập của chi tiết đơn mua
    quantityImportRequestPP: number
    //Số lượng đề nghị trước đó, sử dụng để validate số lượng để nghị khi sửa
    initialQuantityRequest: number
}
export interface IImportDetailImportExcel{
    step?: number
    file?: any,
    sheetId?: string,
    headerRow?: number,
    productCode?: number,
    productName?: number,
    unitName?: number,
    unitCode?: number,
    vendorCode?: number,
    quantityRequest?: number,
    expectedDate?: number,
    note?: number
  }