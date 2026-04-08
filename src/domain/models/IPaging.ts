export interface IFPagingApi {
    skip?: number | undefined,
    top?: number | undefined,
    keyword?: string | undefined,
    startDate?: Date | undefined,
    endDate?: Date | undefined,
    listFilter?: any
}
export interface IFPagingApiParams {
    Filter?: string,
    Order?: string,
    PageNumber: number,
    PageSize: number,
    Keyword?: string
    GetToUse?: boolean
    IsPurchaseDone?: boolean
  }
export interface IFPagingQueryFilterApi {
  $filter?: string
  $order?: string
  $pageNumber: number
  $pageSize: number
  $keyword?: string
  $startDate?: Date | string | undefined
  $endDate?: Date | string | undefined
  $status?: number
}