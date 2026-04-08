
export interface IFDataPurchaseRequestDetail {
    id?: string | undefined,
    purchaseRequestId?: string | undefined,
    productId?: string | undefined,
    productCode?: string | undefined,
    productName?: string | undefined,
    productImage?: string | undefined,
    origin?: string | undefined,
    vendorId?: string | undefined,
    vendorName?: string | undefined,
    vendorCode?: string | undefined,
    reservedQuantity?: number | undefined,
    plannedQuantity?: number | undefined,
    groupUnitId?: string | undefined,
    unitType?: string | undefined,
    unitId?: string | undefined,
    unitCode?: string | undefined,
    unitName?: string | undefined,
    unitRate?: number
    stockQuantity?: number | undefined,
    availableStockQuantity?: number | undefined,
    quantityStandard?: number | undefined,
    quantity?: number | undefined,
    quantityApproved?: number | undefined,
    unitPrice?: number | undefined,
    unitPriceExchange?: number | undefined
    amount?: number | undefined,
    amountExchange?: number | undefined,
    deliveryDate?: Date | undefined,
    priorityLevel?: number | undefined,
    socode?: string | undefined,
    soId?: string | undefined,
    saleOrderNumber?: string | undefined,
    note?: string | undefined,
    displayOrder?: number | undefined
    currencyCode?: string
    currencyName?: string
    exchangeRate?: number
    calculation?: string
    subQuantity?: number
    subUnitCode?: string
    subUnitName?: string
    warehouseName?: string
    classify?: string
    sectorId?: string
    sectorCode?: string
    sectorName?: string
    purchaseEmployeeId?: string
    purchaseEmployeeCode?: string
    purchaseEmployeeName?: string
    manufacturerId?: string
    manufacturerCode?: string
    manufacturerName?: string
    projectId?: string
    projectCode?: string
    projectName?: string
    customerId?: string
    customerCode?: string
    customerName?: string
    asignedEmployeeId?: string
    asignedEmployeeCode?: string
    asignedEmployeeName?: string
    file?:any
}

export interface IFEditMultiPRD {
    listEditMulti: IFDataPurchaseRequestDetail[]
    TypeEdit?: string
}

export interface IFDataPurchaseItem {
    id?: string | undefined,
    purchaseRequestId?: string | undefined,
    productId?: string | undefined,
    productCode?: string | undefined,
    productName?: string | undefined,
    stockQuantity?: number | undefined,
    reservedQuantity?: number | undefined,
    plannedQuantity?: number | undefined,
    unitCode?: string | undefined,
    unitName?: string | undefined,
    quantity?: number | undefined,
    quantityApproved?: number | undefined,
    unitPrice?: number | undefined,
    amount?: number | undefined,
    currencyCode?: string | undefined,
    deliveryDate?: Date | undefined,
    priorityLevel?: number | undefined,
    socode?: string | undefined,
    note?: string | undefined,
    displayOrder?: number | undefined,
    createdBy?: string | undefined,
    createdByName?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedByName?: string | undefined,
    updatedDate?: Date | undefined,
    requestCode?: string | undefined,
    requestByName?: string | undefined,
    requestDate?: Date | undefined,
    quantityPurchase?: number | undefined,
    quantityPurchased?: number | undefined,
    statusPurchase?: number | undefined,
}
export interface IFResponseListPurchaseRequestDetailApi {
    items: IFDataPurchaseItem[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IPurchaseRequestDetailImportExcel{
    step?: number
    file?: any,
    sheetId?: string,
    headerRow?: number,
    productCode?: number,
    productName?: number,
    origin?: number,
    stockQuantity?: number,
    unitName?: number,
    unitCode?: number,
    vendorCode?: number,
    label?: number,
    quantity?: number,
    quantityApproved?: number,
    unitPrice?: number,
    unitPriceExchange?: number,
    amount?: number,
    amountExchange?: number,
    deliveryDate?: number,
    priorityLevel?: number,
    note?: number,
    command?: number,
  }
export interface IFPagingApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string | undefined | '',
    $status?: number | undefined
}