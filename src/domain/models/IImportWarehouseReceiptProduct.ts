export interface IFDataImportWarehouseReceiptProduct{
    id?:string | undefined
    importWarehouseReceiptId?:string | undefined
    importWarehouseProductId?:string | undefined
    purchaseProductId?:string | undefined
    purchaseOrderCode?:string | undefined
    origin?:string | undefined
    productId?:string | undefined
    productCode?:string | undefined
    productName?:string | undefined
    productImage?:string | undefined
    initialQuantityImport:number
    quantityImport:number
    quantityImportRequest:number
    quantityImported:number
    quantityRequest:number
    unitId?:string | undefined 
    unitCode?:string | undefined
    unitName?:string | undefined
    groupUnitId?: string | undefined,
    unitType?: string | undefined,
    stockQuantity: number,
    note?: string | undefined,
    // taxCategoryId?:string | undefined
    // unitPrice?:number | undefined
    // taxRate?:number | undefined
    // tax?:string | undefined
    // reasonReturnId?:string | undefined
    // reasonReturnName?:string | undefined
    // categoryRootId?: string | undefined
    // totalAmount: number,
    // amountNoTax: number,
    // amountTax: number,
    // unitPriceExchange: number | undefined
    // amountNoTaxExchange: number | undefined
    // amountTaxExchange: number | undefined
    // totalAmountTaxExchange: number | undefined
}
