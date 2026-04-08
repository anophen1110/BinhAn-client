import { IFAdvanceReimbursementDetail } from "./IAdvanceReimbursementDetail"

export interface IFAdvanceReimbursement {
    isAuto?: boolean
    moduleCode?: string | undefined
    id?: string
    code: string
    employeeId?: string
    employeeCode?: string
    employeeName?: string
    currencyCode?: string
    currencyId?: string
    currencyName?: string
    exchangeRate?: number
    calculation?: string
    amountAdvance: number
    date?: Date
    amount: number
    description?: string
    note?: string
    status: number
    currencyCoded?: string
    currentProcess?: string
    approver?: string
    approverId?: string
    watcherId?: string
    createdDate?: Date
    createdByName?: string
    advanceReimbursementDetails?:IFAdvanceReimbursementDetail[]
    textField1?: string
    textField2?: string
    textField3?: string
    textField4?: string
    textField5?: string
    textField6?: string
    textField7?: string
    textField8?: string
    textField9?: string
    textField10?: string
    decimalField1?: number
    decimalField2?: number
    decimalField3?: number
    decimalField4?: number
    decimalField5?: number
    intField1?: number
    intField2?: number
    intField3?: number
    bitField1?: number
    bitField2?: number
    bitField3?: number,
    typeReference?: number,
    isTransferProcess?: boolean,
    hasWorkflow?:any
    typeSubmit?:number
}
export interface IFListboxAdvanceReimbursementApi {
    $status?: number | undefined
    $keyword?: string | undefined
}
export interface IFUpdateStatusAdvanceReimbursement {
    id?: string,
    status?: number
}