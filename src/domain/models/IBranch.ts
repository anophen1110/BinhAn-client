
export interface IFDataBranch {
    id: string
    name?: string | undefined | '',
    code?: string | undefined | '',
    note?: string | undefined | '',
    status?: number | undefined,
    createdBy: string | undefined | '',
    createdDate: Date | undefined,
    updatedBy: string | undefined | '',
    updatedDate: Date | undefined
}
export interface IFResponseListBranchApi {
    items: IFDataBranch[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}

export interface IFPagingApi {
    $inlinecount?: string | undefined | '',
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string | undefined | '',
    $status?: number | undefined
}