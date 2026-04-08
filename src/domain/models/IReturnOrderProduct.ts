export interface IFDataReturnOrderProduct{
    id?:string | undefined
    returnOrderId?:string | undefined
    purchaseProductId?:string | undefined
    purchaseOrderCode?:string | undefined
    purchaseOrderId?:string | undefined
    productId?:string | undefined
    productCode?:string | undefined
    productName?:string | undefined
    productImage?:string | undefined
    displayOrder?: number
    quantity:number
    quantityReturn:number
    //Số lượng trả ban đầu dùng để validate số lượng trả khi sửa
    initialQuantityReturn: number
    quantityReturned:number
    unitId?:string | undefined
    initialUnitId?:string | undefined
    unitCode?:string | undefined
    initialUnitCode?:string | undefined
    unitName?:string | undefined
    unitRate?: number | undefined
    unitIdPo?:string | undefined
    unitCodePo?:string | undefined
    unitRatePo?: number | undefined
    groupUnitId?: string | undefined,
    unitType?: string | undefined,
    taxCategoryId?:string | undefined
    unitPrice?:number | undefined
    unitPricePo?:number | undefined
    taxRate?:number | undefined
    tax?:string | undefined
    reasonReturnId?:string | undefined
    reasonReturnName?:string | undefined
    categoryRootId?: string | undefined
    totalAmount: number,
    amountNoTax: number,
    amountTax: number,
    stockQuantity: number,
    unitPriceExchange: number | undefined
    amountNoTaxExchange: number | undefined
    amountTaxExchange: number | undefined
    totalAmountTaxExchange: number | undefined
}
