
export interface IFDataContractType {
    id?: string | undefined
    name?: string | undefined | '',
    code?: string | undefined | '',
    note?: string | undefined | '',
    description?: string | undefined | '',
    status?: number | undefined,
    createdBy?: string | undefined | '',
    createdDate?: Date | undefined,
    updatedBy?: string | undefined | '',
    updatedDate?: Date | undefined
    organizationId?: string
}

export interface IFResponseListContractTypeApi {
    items: IFDataContractType[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFPagingContractTypeApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $status?: number | undefined
}
export interface IFDataDelete {
    id?: string
}
