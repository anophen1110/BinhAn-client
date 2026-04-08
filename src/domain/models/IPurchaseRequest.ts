import { IFileResponse } from "./IFileResponse"
import { IFDataPurchaseRequestDetail } from "./IPurchaseRequestDetail"
import { IFDataRefDocument } from "./IRefDocument"
import { IFDataRelatedRecord } from "./IRelatedRecord"

export interface IFDataPurchaseRequest {
    id?: string | undefined,
    code?: string | undefined;
    requestBy?: string | undefined,
    requestByName?: string | undefined,
    requestByEmail?: string | undefined,
    purchaseTypeId?: string | undefined,
    purchaseType?: string | undefined,
    purchaseContentId?: string | undefined,
    purchaseContent?: string | undefined,
    requestByPhone?: number | undefined,
    requestDate?: Date,
    departmentPurchaseConfirm?: boolean
    socode?: string | undefined,
    soStatus?: number | undefined,
    number?: string | undefined,
    employeeId?: string | undefined,
    employeeCode?: string | undefined,
    employeeName?: string | undefined,
    currencyId?: string | undefined,
    calculation?: string | undefined,
    exchangeRate?: number | undefined,
    proposal?: string | undefined,
    arrayOrderCode?: string
    referenceData?: any
    date?: Date | undefined,
    type?: number | undefined,
    isTransferProcess?: boolean,
    status?: number | undefined,
    statusPurchase?: number | undefined,
    statusContract?: number | undefined,
    quantityPurchase?: number | undefined,
    quantityPurchased?: number | undefined,
    createdBy?: string | undefined,
    createdDate?: Date | undefined,
    updatedBy?: string | undefined,
    updatedDate?: Date | undefined,
    currencyCode?: string;
    currencyName?: string | undefined;
    approveBy?: string | undefined,
    approveByName?: string | undefined,
    approveComment?: string | undefined,
    approveDate?: Date | undefined,
    moduleCode?: string | undefined;
    departmentUseId?: string | undefined;
    departmentUseCode?: string | undefined;
    departmentUseName?: string | undefined;
    departmentId?: string | undefined;
    departmentCode?: string | undefined;
    departmentName?: string | undefined;
    isAuto?: boolean,
    totalAmount?: number,
    ListDetail?: IFDataPurchaseRequestDetail[], 
    ListRelatedRecord?: IFDataRelatedRecord[],
    ListDeleteDetail?: IFDataDelete[],
    ListDeleteRelatedRecord?: IFDataDelete[],
    files: IFileResponse[]
    refDocument?: IFDataRefDocument[]
    optionSaleOrderProduct?: any[]
    requestECStatus?: number
    requestECType?:number
    requestECComment?:string
    requestECReason?:string
    requestECByName?:string
    currentProcess?:string
    requestECBy?:string
    requestECDate?:Date
    typeWorkflow: number
    organizationId: string
    employee?: any[]
    typeApproval?: 'OnCompleted'
}

export interface IProcessRequest{
    Id: string,
    Status?: number,
    ApproveComment?: string
}

export interface IUpdateReceiptStatusRequest{
    id: string,
    receiptStatus?: number
}

export interface ICreatePORequest{
    Id: string,
    ModuleCode: string
}

export interface IFResponseListPurchaseRequestApi {
    items: IFDataPurchaseRequest[]
    total: number,
    pageSize: number,
    pageIndex: number,
    status: boolean,
    detailErrors: any
}
export interface IFDataDelete {
    id?: string
}

export interface IFUpdateCancelRequest {
    id?: string,
    type?: number
    status?: number
    statusCancel?: number
    isStatusCancel?: number
    reason?: string
    contentCancel?: string
    commentCancel?: string
    userIdCancel?: string
    userNameCancel?: string
    departmentIdCancel?: string
    departmentNameCancel?: string
}