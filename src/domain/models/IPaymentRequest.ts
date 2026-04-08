import { IFileResponse } from "./IFileResponse"

export interface IFDataPaymentRequest {
    id: string
    code?: string | undefined,
    vendorId?: string,
    vendorCode?: string,
    vendorName?: string,
    vendorImage?: string,
    vendorBankId?: string | undefined,
    vendorAddressId?: string | undefined,
    vendorAddress?: string | undefined,
    vendorBankName?: string | undefined,
    vendorBankNumber?: string | undefined,
    vendorBankOwner?: string | undefined,
    arrayOrderCode?: string
    totalAmountRequest?: number
    totalAmountPaid?: number
    exchangeRate?: number
    employeeId?: string | undefined,
    employeeCode?: string | undefined,
    employeeName?: string | undefined,
    requestDate?: Date | undefined,
    expectedPaymentDate?: Date | undefined,
    calculation?: string | undefined,
    currencyId?: string | undefined,
    currencyCode?: string,
    currencyName?: string | undefined,
    paymentMethodId?: string | undefined,
    paymentMethodName?: string | undefined,
    paymentMethodCode?: string | undefined,
    payer?: string | undefined,
    totalMoney?: number | undefined,
    totalApprovalMoney?: number | undefined,
    status?: number | undefined,
    approveComment?: string | undefined
    content?: string | undefined,
    note?: string | undefined,
    moduleCode?: string,
    isAuto?: boolean,
    isPaid?: boolean,
    ListDetail?: IFDataPaymentRequestDetail[],
    ListDeleteDetail?: IFDataDelete[]
    files?: IFileResponse[]
}
export interface IFDataPaymentRequestDetail {
    id?: string,
    paymentRequestId?: string | undefined,
    purchaseOrderId?: string | undefined,
    purchaseOrderCode?: string | undefined,
    purchaseDate?: Date | undefined,
    totalAmount: number,
    //Tổng tiền đã nhập kho
    totalImportedAmount:number,
    requestAmount: number,
    amountPaid: number,
    currencyCode?: string
    currencyId?: string
    currencyName?: string
    exchangeRate: number
    calculation?: string
    moneyRemaining?: number
    requestType?:number
    requestPercent: number
    totalAmountExchange: number
    requestAmountExchange: number,
    amountPaidExchange: number,
}

export interface IFDataDelete {
    id?: string
}

export interface IFResponseListPaymentRequestApi {
    items: IFDataPaymentRequest[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}

export interface IFPagingApi {
    Filter?: string,
    Order?: string,
    PageNumber: number,
    PageSize: number,
    Keyword?: string,
    PaymentStatus?: number,
    VendorId?: string
}

export interface IProcessRequest{
    Id: string,
    Status?: number,
    ApproveComment?: string
}