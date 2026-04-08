import { IFPagingApiParams } from "./IPaging"

export interface IFDataCategoryRoot {
  id: string 
  name?: string | undefined
  fullName?: string | undefined
  code?: string | undefined
  parentCategoryId?: string | undefined
  parentCategoryName?: string | undefined
  description?: string | undefined
  status?: number | undefined
  displayOrder?: number | undefined
  createdBy: string | undefined
  createdDate: Date | undefined
  updatedBy: string | undefined
  updatedDate: Date | undefined
}

export interface IFPagingProductCategoryApi extends IFPagingApiParams {
    // $skip?: number | undefined
    // $top?: number | undefined
    // $keyword?: string | undefined
    ParentCategoryRootId?: string
    Status?: number
}

export interface IFResponseListProductCategoryApi {
    items: IFDataCategoryRoot[]
    total: number
    pageSize: number
    pageIndex: number
    status: boolean
    detailErrors: any
}