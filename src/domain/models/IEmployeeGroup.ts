export interface IFPagingApi {
    $skip?: number | undefined,
    $top?: number | undefined,
    $keyword?: string | undefined,
    $status?: number | undefined
}

export interface IFOptionApi {
    $status?: number | undefined
}

export interface IFDataEmployeeGroup {
    id?: string | undefined
    name?: string | undefined
    code?: string | undefined
    description?: string | undefined
    status?: number | undefined
}

export interface EmployeeTeam {
  id: string
  employeeId: string
  departmentId: string
}

export interface Delete {
  id: string
}
export interface IFResponseListEmployeeGroupApi {
    items: IFDataEmployeeGroup[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
