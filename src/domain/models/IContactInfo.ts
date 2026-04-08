
export interface IFDataContactInfo{
    id?: string | undefined | '',
    vendorId?: string | undefined | '',
    name?: string,
    jobName?: string | undefined | '',
    phone?: string | undefined | '',
    email?: string | undefined | '',
    note?: string | undefined | '',
    status?: number | undefined,
    displayOrder?: number | undefined,
    createdBy?: string | undefined | '',
    createdDate?: Date | undefined,
    updatedBy?: string | undefined | '',
    updatedDate?: Date | undefined
}
export interface IFResponselistContactApi {
    items: IFDataContactInfo[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}

export interface IFPagingApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string | undefined | '',
    $status?: number | undefined
}