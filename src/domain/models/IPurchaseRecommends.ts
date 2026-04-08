import { IFileResponse } from "./IFileResponse"

export interface IFDataPurchaserecommend {
    id?: string
    code?: string,
    name?: string,
    currencyCode?: string | undefined,
    currencyName?: string | undefined,
    typeWorkflow?: number| undefined,
    isAuto?: boolean | undefined,
    organizationId: string
    moduleCode?: string
    createdByName?: string| undefined,
    note?: string | undefined,
    date?: Date | undefined,
    createdDate?: Date | undefined,
    createdBy?: Date | undefined,
    status?: number | undefined,
    details?: IFDataPurchaserecommendDetail[],
    deletes?: IFDataDelete[]
    files?: IFileResponse[],
    isTransferProcess?: boolean,
    hasWorkflow?:any,
    typeSubmit?: number
}
export interface IFDataPurchaserecommendDetail {
    id?: string| undefined,
    purchaserecommendId?: string| undefined,
    quantityRecommende?: number| undefined,
    quantityMin?: number| undefined,
    note?: string | undefined,
    vendorId1?: string | undefined,
    checkbox1?: boolean | undefined,
    checkbox2?: boolean | undefined,
    checkbox3?: boolean | undefined,
    vendorName1?: string | undefined,
    unitPrice1?: number| undefined,
    note1?: string | undefined,
    vendorId2?: string | undefined,
    vendorName2?: string | undefined,
    unitPrice2?: number| undefined,
    note2?: string | undefined,
    vendorId3?: string | undefined,
    vendorName3?: string | undefined,
    unitPrice3?: number| undefined,
    note3?: string | undefined,
}

export interface IFDataDelete {
    id?: string
}
export interface IPLDetailImportExcel{
    step?: number
    file?: any,
    sheetId?: string,
    headerRow?: number,
    productCode?: number,
    productName?: number,
    unitCode?: number,
    quantityMin?: number,
    unitPrice?: number,
    note?: number,
    command?: number,
}
export interface IFResponseListPurchaserecommendApi {
    items: IFDataPurchaserecommend[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}

export interface IFPagingApi {
    Filter?: string,
    Order?: string,
    PageNumber: number,
    PageSize: number,
    Keyword?: string,
    Date?: Date
    GetDetail?: boolean
}

export interface IGetPLDetailByItem {
    Id: string
    MinQty?: number
    UnitCode?: string
}