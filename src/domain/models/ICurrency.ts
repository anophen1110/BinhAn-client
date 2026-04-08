
export interface IFDataCurrency {
    id: string 
    name?: string | undefined,
    code?: string | undefined,
    locale?: string | undefined,
    customFormatting?: string | undefined,
    status?: number | undefined,
    displayOrder?: number | undefined,
    createdBy: string | undefined,
    createdDate: Date | undefined,
    updatedBy: string | undefined,
    updatedDate: Date | undefined
}
export interface IFResponseListCurrencyApi {
    items: IFDataCurrency[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFPagingCurrencyApi {
    $inlinecount?: string | undefined,
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string | undefined,
    $parentId?: string | undefined,
    $status?: number | undefined
}
export interface IFOptionCurrencyApi {
    $status?: number | undefined
    $currencyTo?: string | undefined
    $keyword?: string | undefined
}