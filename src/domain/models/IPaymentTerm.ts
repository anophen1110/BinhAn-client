export interface IFPagingApi {
  $skip?: number | undefined
  $top?: number | undefined
  $keyword?: string | undefined
  $status?: number
}

export interface IFOptionApi {
  $status?: number | undefined
}

export interface IFDataPaymentTerm {
  id?: string | undefined
  organizationId?: string | undefined
  name?: string | undefined
  code?: string | undefined
  description?: string | undefined
  day?: number | undefined
  percent?: number | undefined
  value?: number | undefined
  status?: number | undefined
  type?: number | undefined
}
export interface IFResponseListPaymentTermApi {
  items: IFDataPaymentTerm[]
  total: number,
  pageSize: number,
  pageIndex: number,
  status: boolean,
  detailErrors: any
}
