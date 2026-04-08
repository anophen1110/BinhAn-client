export interface IFDataAttachment {
    id: string,
    recordId: string,
    name: string,
    mediaType?: string,
    path?: string,
    displayOrder?: number | undefined
}

export interface IFResponseListProductMediaApi {
    items: IFDataAttachment[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFPagingProductMediaApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string,
    $recordId?: string
}
