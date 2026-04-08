export interface IPaymentTerm {
    id?: string,
    organizationId?: string,
    code?: string,
    name?: string,
    status?: number,
    type?: number,
    details?:any,
    description?:any,
    createdBy?:string,
    createdDate?:Date,
    updatedBy?:string,
    updatedDate?:Date,
  }
  
export interface IFResponseListPaymentTermApi {
  items: IPaymentTerm[]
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
$status: number | undefined
}
export interface IPaymentTermSubmit extends  IPaymentTerm {
}

export interface IPaymentTermSort  {
  id: string
  sortOrder: number
}

export interface PaymentTermSort {
  listGui: IPaymentTermSort[]
}
