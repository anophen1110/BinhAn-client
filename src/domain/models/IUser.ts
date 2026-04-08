export interface IFPagingUserApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $userId?: string | undefined
    $status?: number | undefined
}
export interface IFDataUser {
    id: string
    listUserId: string[]
    userId?: string
    productId: string
    status: number
}

export interface IFListBoxUserApi {
    $keyword?: string | undefined
    $userId?: string | undefined
    $status?: string | undefined
  }