
export interface IFDataPaymentMethod {
    id: string 
    name?: string | undefined
    code?: string | undefined
    displayOrder?: number | undefined
    description?: string | undefined
    status?: number | undefined,
    value?: string 
    label?: string | undefined
    key?: string | undefined
    organizationId?: string | undefined
}
export interface IFResponseListPaymentMethodApi {
    items: IFDataPaymentMethod[]
    total: number
    pageSize: number
    pageIndex: number
    status: boolean
    detailErrors: any
}
export interface IFPagingPaymentMethodApi {
    $skip?: number | undefined
    $top?: number | undefined
    $keyword?: string | undefined
    $status?: number | undefined
}
export interface IFListboxPaymentMethodApi {
    $organizationId?: string | undefined
    $status?: number | undefined
    $keyword?: string | undefined
}
export interface IPaymentMethodSort  {
    id: string
    sortOrder: number
  }
  
export interface PaymentMethodSort {
    listGui: IPaymentMethodSort[]
  }