import { IFileResponse } from "./IFileResponse"
import { IFopPagingRequest } from "./IModel"

export interface IFDataPaymentInfomation {
    id?: string,
    code?: string,
    vendorId?: string,
    vendorCode?: string,
    vendorName?: string,
    recordId?: string,
    recordCode?: string,
    type?: number,
    date?: Date,
    paymentMethodId?: string
    paymentMethodCode?: string
    paymentMethodName?: string
    accBankReceiveId?: string
    accBankReceiveName?: string
    accBankReceiveNumber?: string 
    bankId?: string 
    bankCode?: string 
    bankName?: string 
    bankBranch?: string 
    bankShortName?: string 
    employeeId?: string 
    employeeCode?: string 
    employeeName?: string 
    currencyId?: string
    currencyCode?: string
    currencyName?: string
    calculation?: string
    exchangeRate?: number
    reason?: string 
    file?: IFileResponse[] 
    amount: number
    status: number
    paymentInfomationId?: string
    fieldId?: string
    rowId?: string
    parentId?: string
    purchaseDate?: Date
    requestAmount?: number
    requestAmountExchange?: number
    advanceAmount?: number
    advanceAmountExchange?: number
    isChange?: boolean
    child?: IFDataPaymentInfomation[]
    typeRecord?: string
    locked?: number
    moduleCode?: string
    isAuto?: boolean
    files?:any[]
}
export interface IRequestAttackFile{
    id: string
    files?:any[]
    isUploadFile?: boolean
}

export interface IPayInfoPagingRequest extends IFopPagingRequest{
    TypeSumAmount?: string
}
export interface IRequestEditPaymentIf {
    Id: string
    List: IFDataPaymentInfomation[],
    moduleCode: string
}
export interface IFPaymentInvoiceChangeLocked {
    id?: string | undefined
    locked?: number | undefined
  }