import { IFDataGroupEmployeeMapping } from './IGroupEmployeeMapping'

export interface IFDataGroupEmployee {
    id: string | undefined
    code: string
    name: string
    description?: string | undefined
    status?: number | undefined
    sortOrder?: number | undefined
    parentId?: string | undefined
    parentName?: string | undefined
    createdBy: string | undefined
    createdDate: Date | undefined
    createdName: string | undefined
    updatedBy: string | undefined
    updatedDate: Date | undefined
    updatedName: string | undefined
}

export interface IFDataDepartmentEmployees {
    Id: string,
    code?: string
    name?: string
    Employees?: IFDataGroupEmployeeMapping[]
}

export interface IGroupEmployeeSort  {
    id: string
    sortOrder: number
}

export interface GroupEmployeeSort {
    parentId: string
    listGuid: IGroupEmployeeSort[]
}

export interface IAllParams {
    id?: string | null,
}

export interface IFPagingApi {
    Filter?: string,
    Order?: string,
    PageNumber: number,
    PageSize: number,
    Keyword?: string

}

export interface IFPagingEmployeeApi {
    Filter?: string,
    Order?: string,
    PageNumber: number,
    PageSize: number,
    Keyword?: string,
    GroupEmployeeId?: string
}

export interface IFCbxApi {
    $status?: number | undefined
}