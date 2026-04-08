import { IFAdvanceRequestAttach } from "./IAdvanceRequestAttach"
import { IFAdvanceRequestDeduction } from "./IAdvanceRequestDeduction"
import { IFAdvanceRequestDetail } from "./IAdvanceRequestDetail"
import { IFAdvanceRequestInvoice } from "./IAdvanceRequestInvoice"
import { IFileResponse } from "./IFileResponse"
import { IFopPagingRequest } from "./IModel"
import { IReceiptGoods } from "./IPurchaseOrder"
import { IFDataRefDocument } from "./IRefDocument"

export interface IFAdvanceRequest {
    id?: string,
    code?:string
    //0: tạm ứng, 1: thanh toán
    type?: number,
    purchaseForm?: number,
    requestDate?:Date 
    advanceDate?:Date 
    paymentDate?: Date
    vendorId?:string
    vendorCode?:string
    vendorName?:string
    vendorImage?: string,
    vendorBankId?: string | undefined,
    vendorBankName?: string | undefined,
    vendorBankNumber?: string | undefined,
    vendorBankOwner?: string | undefined,
    arrayOrderCode?: string
    exchangeRate?: number
    employeeId?:string
    employeeCode?:string
    employeeName?:string
    calculation?: string
    currencyCode?: string
    currencyId?: string
    currencyName?: string
    paymentMethodId?: string | undefined,
    paymentMethodName?: string | undefined,
    paymentMethodCode?: string | undefined,
    status?: number
    reason?: string
    note?: string
    objectDeclareTax?: string
    objectDeclareTaxName?: string
    isWarehouse?: number
    isCreate?: boolean
    isNotCreate?: boolean
    approveDate?:Date
    approveBy?:string
    approveByName?:string
    approveComment?:string
    advanceRequestDetails:IFAdvanceRequestDetail[]
    advanceRequestAttachs?:IFAdvanceRequestAttach[]
    advanceRequestDeductions?: IFAdvanceRequestDeduction[]
    advanceRequestInvoices?: IFAdvanceRequestInvoice[]
    isAuto?:boolean
    moduleCode?:string
    decimalField1?: number
    totalAmountRequest: number
    intField1?: number
    totalAmountRequestQd: number
    totalAmountAdvance: number
    amountPaid: number
    amountPaidQd: number
    files?: IFileResponse[]
    refDocument: IFDataRefDocument[] // tham chiếu
    isTransferProcess?: boolean,
    hasWorkflow?:any,
    dateFilter?: any[] | undefined,
    listReceiptGoods: IReceiptGoods[]
    typeSubmit?: number
}

export interface IFResponseAdvanceRequestApi {
    items: IFAdvanceRequest[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}

export interface IProcessRequest{
    id: string,
    status?: number,
    approveComment?: string
}
export interface IUpdateStatusRequest{
    id: string,
    status?: number,
}
export interface IFPagingApi extends IFopPagingRequest {
    PaymentStatus?: number,
}
