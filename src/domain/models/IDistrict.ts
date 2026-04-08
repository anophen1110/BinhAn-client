
export interface IFDataDistrict {
    id: string 
    name?: string | undefined
    code?: string | undefined
    shortName?: string | undefined
    stateProvinceId?: string | undefined
    note?: string | undefined
    status?: number | undefined
    displayOrder?: number | undefined
    createdBy: string | undefined
    createdDate: Date | undefined
    updatedBy: string | undefined
    updatedDate: Date | undefined
}
export interface IFResponseListDistrictApi {
    items: IFDataDistrict[]
    total: number
    pageSize: number
    pageIndex: number
    status: boolean
    detailErrors: any
}

export interface IFPagingApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $stateProvince?: string | undefined
    $status?: number | undefined
}
export interface IFListBoxDistrictApi {
    $keyword?: string | undefined
    $status?: number | undefined
    $stateProvince?: string | undefined
}