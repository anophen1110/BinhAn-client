export interface IFDataPurchaseDiscountProduct{
    id?:string | undefined
    purchaseDiscountId?:string | undefined
    purchaseProductId?:string | undefined
    purchaseOrderCode?:string | undefined
    purchaseOrderId?:string | undefined
    productId?:string | undefined
    productCode?:string | undefined
    productName?:string | undefined
    productImage?:string | undefined
    quantity: number 
    //Số lượng đã giảm giá của chi tiết đơn mua
    // quantityDiscounted: number
    //Số lượng mua chi tiết đơn mua
    quantityOrder: number
    //Số lượng ban đầu dùng đề validate lúc sửa 
    initialQuantity: number 
    //Số lượng đã trả lại
    actualQuantityReturned: number 
    unitId?:string | undefined
    unitName?:string | undefined
    groupUnitId?: string | undefined,
    unitCode?: string | undefined,
    unitType?: string | undefined,
    taxCategoryId?:string | undefined
    unitPrice: number
    taxRate:number 
    tax?:string | undefined
    reasonDiscount?:string | undefined
    //Tồng tiền chi tiết đơn mua
    totalAmountPurchaseProduct: number,
    //Số tiền đã giảm giá của chi tiết đơn mua
    discountedAmount: number
    totalAmount: number,
    amountNoTax: number,
    amountTax: number,
    stockQuantity: number,
    unitPriceExchange: number | undefined
    amountNoTaxExchange: number | undefined
    amountTaxExchange: number | undefined
    totalAmountTaxExchange: number | undefined
}
