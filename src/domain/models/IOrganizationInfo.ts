
export interface IFDataOrganizationInfo {
    id?: string| undefined,
    vendorId?: string| undefined,
    code?: string| undefined,
    name?: string| undefined,
    mainOrganization?: boolean | undefined,
    organizationId?: string | undefined,
    phone?: string | undefined,
    representative?: string | undefined,
    status?: number | undefined,
    displayOrder?: number | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined
}
export interface IFResponseListOrganizationInfoApi {
    items: IFDataOrganizationInfo[]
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