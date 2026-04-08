import { getToken } from "@src/infra/api/menu"
import { AxiosRequestConfig } from "axios"

export interface IFopPagingRequest {
    Filter?: string,
    Order?: string,
    PageNumber: number,
    PageSize: number,
    Keyword? :string,
    Status?: number
  }  

export interface IFApiParamsOld {
    $skip: number,
    $top: number
    $keyword?: string
    $status?: number
  }  
export interface IIdRequest {
    id: string
  }  

export interface IFListBoxApi {
  $status?: number | undefined
  $orderId?: string | undefined
}

export interface IDateToDateRequest {
  StartDate?: Date,
  EndDate?: Date,
  WarehouseId?: string
}
export interface IFStatus {
  $status?: number
  Status?: number
  Type?: string
  Title?: string
  $keyword?: string
  $isCustomer?: any
  $isVendor?: any
  $isEmployee?: any
  $includeAddress?: any
  $includeContact?: any
  $organizationId?: string
}
export interface ILocationRequest {
  WarehouseId?: string
  AreaId?: string
  AsideId?: string
  ShelfId?: string
  LocationId?: string
}
interface IHeaderColumn{
  text: string,
  field: string
}
export interface IExportRequest{
  Id: string,
  Header: IHeaderColumn[]
}

export interface IUpdateStatusRequest {
  id: string,
  status: number,
  paymentStatus?: number,
}
export interface IUpdateAmountPaymentRequest {
  id: string,
  amountPaid: number,
  amountPaidQd?: number,
  paymentDate?: Date,
  paymentStatus?: string
}
export const configExport:AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }, 
  responseType: 'blob'
}

export interface IListIdRequest {
  listId: any
}  

export interface IExcelColumn {
  error?: any
  required: boolean
  label: string
  name: string
  type?:string
  min?:number
  visible?: boolean
}

export interface IQueryFilter {
  keyCode?: string,
  key: string,
  value: any,
  ope: string,
  predicate: string
  isFilterNull?: boolean
}

export interface IUpdateRangeRequest {
  listId: string[], 
  status: number
  comment?: string
}