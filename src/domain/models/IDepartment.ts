export interface IDepartment {
    id: string
    code: string
    name: string
    sortOrder: number
    parentId: string | undefined
    organizationId: string | undefined
    status: number
  }
  
export interface IFResponseListDepartmentApi {
  items: IDepartment[]
  total: number,
  pageSize: number,
  pageIndex: number,
  status: boolean,
  detailErrors: any
}

export interface IFPagingApi {
$keyword: string,
$skip: number,
$top: number,
$status: number | null
}
export interface IDepartmentSubmit extends  IDepartment {
}

export interface IDepartmentSort  {
  id: string
  sortOrder: number
}

export interface DepartmentSort {
  listGui: IDepartmentSort[]
}
export interface IHrPaging {
  Keyword?: string,
  Filter?: string,
  Order?: string,
  PageNumber?: number,
  PageSize?: number,
  ParentId?: string,
  Status?: number,
  $organizationId?: string
}