import { IFileResponse } from "./IFileResponse"

export interface IFDataPriceList {
    id?: string
    code?: string,
    name?: string,
    objectId?: string,
    objectCode?: string,
    objectName?: string,
    currencyId?: string | undefined,
    currencyName?: string | undefined,
    currency?: string,
    purchaseType?: number,
    isAuto?: boolean
    moduleCode?: string
    description?: string | undefined,
    date?: Date | undefined,
    startDate?: Date | undefined,
    dateRange?: any
    endDate?: Date | undefined,
    status?: number | undefined,
    type?: number | undefined,
    details?: IFDataPriceListDetail[],
    deletes?: IFDataDelete[]
    files?: IFileResponse[]
    organizationId: string,
    typeSubmit?: number
}
export interface IFDataPriceListDetail {
    id?: string,
    priceListId?: string| undefined,
    productId?: string,
    productCode: string,
    productName: string,
    productImage?: string | undefined,
    stockQuantity?: number,
    quantityMin?: number,
    ratio?: number,
    price: number,
    isMoq?: boolean,
    currencyCode?: string | undefined,
    taxCode?: string | undefined,
    groupUnitId?: string | undefined,
    unitType?: string | undefined,
    unitId?: string | undefined,
    unitCode?: string | undefined,
    unitName?: string | undefined,
    amount?: number | undefined,
    unitPriceBuy?: number
    shippingCostsPercent?: number | undefined,
    taxImportPercent?: number | undefined,
    taxTTDBPercent?: number | undefined,
    amotaxBVMTPercentunt?: number | undefined,
    taxOtherPercent1?: number | undefined,
    taxOtherPercent2?: number | undefined,
    note?: string | undefined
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
export interface IFResponseListPriceListApi {
    items: IFDataPriceList[]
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

export interface IFListboxPriceListApi {
    $status?: number | undefined
    $objectId?: string | undefined
}