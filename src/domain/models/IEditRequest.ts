
export interface IFDataEditRequest {
    id?: string
    type: number,
    purchaseRequestId?: string | undefined,
    purchaseOrderId?: string | undefined,
    title: string,
    vendorId?: string | undefined,
    reason?: string | undefined,
    date?: Date | undefined,
    employeeId?: string | undefined,
    approverId?: string | undefined,
    status?: number | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined
}
export interface IFResponseListEditRequestApi {
    items: IFDataEditRequest[]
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
    $status?: number | undefined | null
    $vendorId?: string | undefined,
    $startDate?: Date | undefined,
    $endDate?: Date | undefined
}