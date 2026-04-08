
export interface IFDataGroupCategory {
    id: string 
    name?: string | undefined
    code?: string | undefined
    displayOrder?: number | undefined
    description?: string | undefined
    status?: number | undefined
    createdBy: string | undefined
    createdDate: Date | undefined
    updatedBy: string | undefined
    updatedDate: Date | undefined
}
export interface IFResponseListGroupCategoryApi {
    items: IFDataGroupCategory[]
    total: number
    pageSize: number
    pageIndex: number
    status: boolean
    detailErrors: any
}
export interface IFPagingGroupCategoryApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $status?: number | undefined
}
export interface IFListboxGroupCategoryApi {
    $status?: number | undefined
    $keyword?: string | undefined
}
export interface IGroupCategorySort  {
    id: string
    sortOrder: number
  }
  
export interface GroupCategorySort {
    listGui: IGroupCategorySort[]
  }