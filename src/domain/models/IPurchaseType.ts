
export interface IFDataPurchaseType {
    id: string 
    name?: string | undefined
    code?: string | undefined
    displayOrder?: number | undefined
    description?: string | undefined
    status?: number | undefined
    type?: number | undefined
}
export interface IFResponseListPurchaseTypeApi {
    items: IFDataPurchaseType[]
    total: number
    pageSize: number
    pageIndex: number
    status: boolean
    detailErrors: any
}
export interface IFPagingPurchaseTypeApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $status?: number | undefined
}
export interface IFListboxPurchaseTypeApi {
    $status?: number | undefined
    $keyword?: string | undefined
}
export interface IPurchaseTypeSort  {
    id: string
    sortOrder: number
  }
  
export interface PurchaseTypeSort {
    listGui: IPurchaseTypeSort[]
  }