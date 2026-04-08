
export interface IFPurchaseItemRequest {
    id?: string | undefined | '',
    purchaseRequestId?: string | undefined | '',
    itemId?: string | undefined | '',
    itemCode?: string | undefined | '',
    itemName?: string | undefined | '',
    stockQuantity?: number | undefined | '',
    availableQuantity?: number | undefined | '',
    unitId?: string | undefined | '',
    unitName?: string | undefined | '',
    quantity?: number | undefined | '',
    quantityApproved?: number | undefined,
    unitPrice?: number | undefined | '',
    amount?: number | undefined | '',
    deliveryDate?: Date | undefined | '',
    priorityLevel?: number | undefined | '',
    note?: string,
    displayOrder?: number | undefined,
    number?: string | undefined,
    employeeName?: string | undefined,
    employeeId?: string | undefined,
    currencyId?: string | undefined,
    type?: number | undefined,
    createdBy?: string | undefined | '',
    createdDate?: Date | undefined,
    updatedBy?: string | undefined | '',
    updatedDate?: Date | undefined
}
export interface IFResponsePurchaseItemRequestApi {
    items: IFPurchaseItemRequest[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
