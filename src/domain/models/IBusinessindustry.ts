export interface IFPagingApi {
  Skip?: number | undefined
  Top?: number | undefined
  Keyword?: string | undefined,
  TypeRecord?: number
  Status?: number
}

export interface IFOptionApi {
  $status?: number | undefined
}

export interface IFDataBusinessindustry {
  id?: string | undefined
  name?: string | undefined
  code?: string | undefined
  description?: string | undefined
  status?: number | undefined
  type?: number | undefined
  value?: string,
  label?: string,
  key?: string,
  organizationId?: string,
}
export interface IFResponseListBusinessindustryApi {
  items: IFDataBusinessindustry[]
  total: number,
  pageSize: number,
  pageIndex: number,
  status: boolean,
  detailErrors: any
}
