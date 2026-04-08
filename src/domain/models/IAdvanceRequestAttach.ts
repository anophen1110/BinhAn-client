
export interface IFAdvanceRequestAttach {
    id?: string
    advanceRequestId?:string
    advanceRequestCode?:string
    purchaseOrderId?:string
    purchaseOrderCode?:string
    purchaseProductId?:string
    productId?:string
    productCode?:string
    productCodeNCC?:string
    productName?:string
    productNameNCC?:string
    productImage?:string
    quantityActualImport: number
    quantityOk: number
    unitPrice: number
    amount: number,
    amountImport: number,
    discountAmount: number
    taxRate: number
    totalAmountOk:number
}
