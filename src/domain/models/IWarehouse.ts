
export interface IFDataWarehouse {
    id: string 
    name?: string | undefined
    code?: string | undefined
    latitude?: number | undefined
    longitude?: number | undefined
    company?: string | undefined
    country?: string | undefined
    province?: string | undefined
    district?: string | undefined
    ward?: string | undefined
    address?: string | undefined
    postalCode?: string | undefined
    phoneNumber?: string | undefined
    api?: string | undefined
    token?: string | undefined
    displayOrder?: number | undefined
    createdBy: string | undefined
    createdDate: Date | undefined
    updatedBy: string | undefined
    updatedDate: Date | undefined
    coordinates: string | undefined
}
export interface IFResponseListWarehouseApi {
    items: IFDataWarehouse[]
    total: number
    pageSize: number
    pageIndex: number
    status: boolean
    detailErrors: any
}

export interface IFPagingWarehouseApi {
    $inlinecount?: string | undefined
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
}
export interface IFListboxWarehouseApi {
    $keyword?: string | undefined
}