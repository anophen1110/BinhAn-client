export interface IFAdvanceRequestInvoice {
    id?: string
    advanceRequestId?: string
    voucherTypeId?: string
    voucherTypeCode?: string
    voucherTypeName?: string
    invoiceNumber?: string
    invoiceDate?: Date
    totalImportValue?: number
    totalAmountInvoice?: number
    currencyCode?: string
    currencyName?: string
    totalValueDNTT?: number
    totalAmountDNTT?: number
    note?: string
}