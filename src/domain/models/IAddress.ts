
export interface IFDataAddress {
    id?: string | undefined | '',
    vendorId?: string | undefined | '',
    type?: number,
    addressName?: string | undefined | '',
    countryId?: string | undefined | '',
    provinceId?: string | undefined | '',
    districtId?: string | undefined | '',
    wardId?: string | undefined | '',
    street?: string | undefined | '',
    addressFull?: string | undefined | '',
    addressDefault?: boolean | undefined,
    email?: string | undefined | '',
    phone?: string | undefined | '',
    zipCode?: string | undefined | '',
    note?: string | undefined | '',
    status?: number | undefined,
    displayOrder?: number | undefined,
    createdBy?: string | undefined | '',
    createdDate?: Date | undefined,
    updatedBy?: string | undefined | '',
    updatedDate?: Date | undefined
}
export interface IFResponseListAddressApi {
    items: IFDataAddress[]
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