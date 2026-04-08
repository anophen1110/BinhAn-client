
export interface IFDataOrganization {
    id?: string,
    countryId?: string,
    code?: string,
    name?: string,
    organizationType?: boolean | undefined,
    sortOrder?: number | undefined,
    parentId?: string | undefined,
    taxCode?: string | undefined,
    email?: string | undefined,
    tel?: string | undefined,
    representative?: string | undefined,
    description?: string | undefined,
    imagePath?: string | undefined,
    address?: string | undefined,
    status?: number | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined
}
export interface IFResponseListOrganizationApi {
    items: IFDataOrganization[]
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
    $status?: number | undefined
}