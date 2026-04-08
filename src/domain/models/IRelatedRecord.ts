
export interface IFDataRelatedRecord {
    id?: string | undefined,
    recordId?: string | undefined,
    voucherId?: string | undefined,
    voucherName?: string | undefined,
    date?: Date | undefined,
    typeRecord?: number | undefined,
    type?: number | undefined,
    warehouseId?: string | undefined,
    employeeId?: string | undefined,
    status?: number | undefined,
    note?: string | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined
}
export interface IFResponseListRelatedRecordApi {
    items: IFDataRelatedRecord[]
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