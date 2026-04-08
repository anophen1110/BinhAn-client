
export interface IFDataExchangeRate {
    id: string
    currencyId?: string | undefined,
    currencyName?: string | undefined,
    currencyCode?: string | undefined,
    rate?: number | undefined,
    activeDate: Date | undefined,
    status?: number | undefined,
    calculation?: string | undefined,
    createdBy: string | undefined,
    createdDate: Date | undefined,
    updatedBy: string | undefined,
    updatedDate: Date | undefined
}
export interface IFResponseListExchangeRateApi {
    items: IFDataExchangeRate[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFPagingExchangeRateApi {
    $inlinecount?: string | undefined,
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string | undefined,
    $currency?: string | undefined
    $status?: number | undefined
}
export interface IFOptionExchangeRateApi {
    $status?: number | undefined
    $currencyId?: string | undefined
    $currency?: string | undefined
    $currencyTo?: string | undefined
    $keyword?: number | undefined
}
export interface IFExchangeRateToApi {
    $keyword?: number | undefined
    $status?: number | undefined
    $currency?: string | undefined
    $currencyTo?: string | undefined
}
