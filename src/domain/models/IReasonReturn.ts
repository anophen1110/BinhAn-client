
export interface IFDataReasonReturn {
    name: string,
    description?: string | undefined,
    status?: number | undefined,
}
export interface IFResponseListReasonReturnApi {
    items: IFDataReasonReturn[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}

export interface IFPagingApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string | undefined,
    $status?: number | null | undefined
}