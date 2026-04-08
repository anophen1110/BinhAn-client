export interface IFDataMedia {
    id: string,
    recordId: string,
    name: string,
    mediaType?: string,
    path?: string,
    displayOrder?: number | undefined
}

export interface IFResponseListMediaApi {
    items: IFDataMedia[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFPagingMediaApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string,
    $recordId?: string
}
export interface IFMediaApi {
    onUploadProcess: any,
    data: FormData,
    recordId: string
}