export interface IFDataUnit {
    id: string,
    name: string,
    namePlural?: string,
    code?: string,
    rate: number | undefined,
    groupUnitId: string | undefined,
    createdBy?: string | undefined
    createdDate?: Date | undefined,
    description?: string | undefined,
    displayLocale?: string | undefined,
    displayOrder?: number | undefined,
    isDefault?: boolean,
    status?: number | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined,
    value?: string | undefined,
    label?: string | undefined,
}

export interface IFResponseListUnitApi {
    items: IFDataUnit[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFPagingUnitApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string,
    $status?: number | undefined
    $groupUnitId?: string | undefined
    $groupCategoryId?: string | undefined
    $groupUnitCode?:string | undefined
}

export interface IFListBoxUnitApi {
    $status?: number | undefined
    $keyword?: string | undefined
    $groupUnitId?: string | undefined
    $nullAble?: boolean | undefined
}

export interface IFPagingGroupUnitApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $status?: number | undefined
}
export interface IFListBoxGroupUnitApi {
    $status?: number | undefined
    $keyword?: string | undefined
}