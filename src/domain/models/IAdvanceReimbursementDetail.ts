
export interface IFAdvanceReimbursementDetail {
    rowId?: string,
    id?: string
    advanceReimbursementId?:string
    advanceRequestId?:string
    advanceRequestCode?:string
    advanceRequestDetailId?:string
    vendorId?:string
    vendorCode?:string
    vendorName?:string
    bankId?:string
    bankCode?:string,
    bankName?:string
    accountNumber?:string
    accountName?:string
    paymentMethodId?:string
    paymentMethodName?:string
    purchaseOrderCode?:string
    invoiceNumber?:string,
    invoiceDate?:Date | undefined
    description?:string
    amountAdvance: number
    amount: number
    amountVariance: number
    note?: string
    textField1?: string
    textField2?: string
    textField3?: string
    textField4?: string
    textField5?: string
    textField6?: string
    textField7?: string
    textField8?: string
    textField9?: string
    textField10?: string
    decimalField1?: number
    decimalField2?: number
    decimalField3?: number
    decimalField4?: number
    decimalField5?: number
    intField1?: number
    intField2?: number
    intField3?: number
}
