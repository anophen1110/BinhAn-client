
export interface IFDataCategory {
    id: string 
    name?: string | undefined
    code?: string | undefined
    parentCategoryId?: string | undefined
    parentCategoryName?: string | undefined
    groupCategoryId?: string | undefined
    description?: string | undefined
    status?: number | undefined
    displayOrder?: number | undefined
    createdBy: string | undefined
    createdDate: Date | undefined
    updatedBy: string | undefined
    updatedDate: Date | undefined
    jsonData: {
        name: string;
        value: string;
      }[]
      keywords?: string | undefined
}

export interface IFResponseListCategoryApi {
    items: IFDataCategory[]
    total: number
    pageSize: number
    pageIndex: number
    status: boolean
    detailErrors: any
}
export interface IFPagingCategoryApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $groupCategoryId?: string | undefined
    $parentCategoryId?: string | undefined
    $status?: number | undefined
}
export interface IFListboxCategoryApi {
    $status?: number | undefined
    $keyword?: string | undefined
    $groupCategoryId?: string | undefined
    $parentCategoryId?: string | undefined
}
