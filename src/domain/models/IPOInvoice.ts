export interface IFDataPOInvoice {
    id?: string | undefined,
    orderId?: string | undefined,
    orderCode?: string | undefined,
    formNo?: string,
    serial?: string,
    number?: string,
    value?: number
    date?: Date | undefined,
    note?: string | undefined,
    displayOrder?: number | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined
}
