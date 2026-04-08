import { Dispatch, SetStateAction } from "react"

export interface IWorkflowProcess {
    id?: string
    organizationId: string,
    ticketId: string
    ticketInfo?: string
    workflowDefinitionCode: string
    workflowTransitionId?: string
    action?: string
    comment?: string
    sortOrder?: number
    status?: number
    logWorkflow?: string,
    createdBy?: string,
    createdByName?: string
    files?: string
    userId?: any,
    userName?: any
    isTransferProcess?: boolean
    isResetProcess?: boolean
    watcher?: any,
    listTicket?: any[]
    isProceed?: boolean
}

interface ITicket {
    id?: string 
    data?: string
}

export interface IApproveWorkflowProcess {
    listTicket: ITicket[]
    isProceed: boolean
}

export interface IGetWorkflowProcess {
    ticketId: string,
    status?: number,
}

export interface IFileResponse {
    id: string,
    name: string,
    path: string,
    size: number,
    status: boolean,
    title: string,
    type: string,
    virtualPath: string
}

export type WorkflowModalType = "approve" | "multiApprove" | "comment" | "diagram" | "";

export interface IWorkflowModalProps {
    data: any
    listData?: any[]
    type: WorkflowModalType
    setType: Dispatch<SetStateAction<WorkflowModalType>>
    t: any
    checkInitProcess: boolean
    getProcessApi: any
    approveProcessApi: any
    approveMultiProcessApi?: any
    checkInitComment: boolean 
    getCommentPagingApi: any 
    addCommentApi: any
    deleteCommentApi: any
    pagingEmployeeApi: any
    uploadFileApi: any
    token: string,
    saveUrl: string,
    CDN_URL_VIEW: string
    approverId?: string,
    approverName?: string
    onApproveCompleted?: any
}
