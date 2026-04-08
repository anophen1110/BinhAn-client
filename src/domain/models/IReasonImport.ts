
export interface IFDataReasonImport {
    name: string,
    description?: string | undefined,
    status?: number | undefined,
}
export interface IFResponseListReasonImportApi {
    items: IFDataReasonImport[]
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