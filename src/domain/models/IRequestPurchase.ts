import { IFDataRequestPurchaseProduct } from "./IRequestPurchaseProduct"

export interface IFDataRequestPurchase {
    id?: string | undefined,
    orderId?: string | undefined,
    orderCode?: string | undefined,
    requestBy?: string | undefined,
    requestByName?: string | undefined,
    requestByEmail?: string | undefined,
    requestDate?: Date | undefined,
    currencyId?: string | undefined,
    proposal?: string | undefined,
    note?: string | undefined,
    status?: number | undefined,
    purchaseTypeId?: string | undefined,
    purchaseType?: string | undefined,
    quantityPurchased?: number | undefined,
    createdBy?: string | undefined,
    createdByName?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedByName?: string | undefined,
    updatedDate?: Date | undefined
    ListDetail?: IFDataRequestPurchaseProduct[], 
    ListDeleteDetail?: IFDataDelete[]
}

export interface IFResponseListRequestPurchaseApi {
    items: IFDataRequestPurchase[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFDataDelete {
    id?: string
}

export interface IFPurchaseApi {
    id: string
    poStatus: number | undefined
}
