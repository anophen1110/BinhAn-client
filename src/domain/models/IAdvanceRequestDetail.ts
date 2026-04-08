
export interface IFAdvanceRequestDetail {
    rowId?: string
    id?: string
    advanceRequestId?:string
    advanceRequestCode?:string
    voucherTypeId?:string
    voucherTypeCode?:string
    voucherTypeName?:string
    vendorId?:string
    vendorCode?:string
    vendorName?:string
    typeObject?:number
    objectId?:string
    objectCode?:string
    objectName?:string
    vendorBankId?:string
    vendorBankCode?:string
    vendorBankName?:string
    vendorBankNumber?:string
    vendorBankOwner?:string
    paymentMethodId?:string
    paymentMethodCode?:string
    paymentMethodName?:string
    purchaseDate?: Date | undefined
    purchaseOrderId?:string
    purchaseOrderCode?:string
    amount: number
    amountPayment: number
    amountOk: number
    currencyCode?: string
    requestAmount: number
    advanceAmount: number
    requestedAmount: number
    requestType?: number
    requestPercent: number
    amountExchange: number
    requestAmountExchange: number
    advanceAmountExchange: number
    requestedAmountExchange: number
    exchangeRate: number
    calculation?: string
    note?: string
    status: number,
    invoiceId?:string,
    invoiceCode?:string,
    invoiceDate?:Date,
    declarationDate?:Date,
    costType?: number,
    paymentInvoiceReceive?:string,
    billNumber?:string,
    fieldId?: string
    textField1?: string // nội dung mua | nội dung thanh toán
    textField2?: string // SaleOrderNumber
    textField3?: string // Customer
    textField4?: string // SỐ tờ khai hải quan
}

export interface IFResponseAdvanceRequestDetailApi {
    items: IFAdvanceRequestDetail[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
