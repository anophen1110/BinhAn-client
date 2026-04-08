import { AxiosRequestConfig } from 'axios'
import { USER_CORE, WORKFLOW_COMMENT, WORKFLOW_DEFINITION, WORKFLOW_PROCESS } from '@src/views/workflow/domain/constants'
import { IWorkflowProcess, IGetWorkflowProcess, IApproveWorkflowProcess } from '@src/views/workflow/domain/models/IWorkflow'
import requester from '@src/infra/api/requester'
import { getToken } from '@src/infra/api/menu'

const config: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
} 

export const workflowApi = {
  getWorkflowPagingApi: (params: any) => requester.get(WORKFLOW_DEFINITION.URL_API.GET_PAGING_API, params, config),
  getProcessApi: (params: IGetWorkflowProcess) => requester.get(WORKFLOW_PROCESS.URL_API.GET_PROCESS_API, params, config),
  initProcessApi: (params: IWorkflowProcess) => requester.post(WORKFLOW_PROCESS.URL_API.INIT_PROCESS_API, params, config),
  deleteProcessApi: (id: string) => requester.delete(`${WORKFLOW_PROCESS.URL_API.DELETE_PROCESS_API}/${id}`, {}, config),
  approveProcessApi: (params: IWorkflowProcess) => requester.post(WORKFLOW_PROCESS.URL_API.APPROVE_PROCESS_API, params, config),
  approveMultiProcessApi: (params: IApproveWorkflowProcess) => requester.post(WORKFLOW_PROCESS.URL_API.APPROVE_MULTI_PROCESS_API, params, config),
  getCommentPagingApi: (params: any) => requester.get(WORKFLOW_COMMENT.URL_API.GET_PAGING_API, params, config),
  addCommentApi: (params: any) => requester.post(WORKFLOW_COMMENT.URL_API.ADD_API, params, config),
  editCommentApi: (params: any) => requester.put(WORKFLOW_COMMENT.URL_API.EDIT_API, params, config),
  deleteCommentApi: (id: string) => requester.delete(`${WORKFLOW_COMMENT.URL_API.DELETE_API}/${id}`, {}, config),
  getUserCorePagingApi: (params: any) => requester.get(USER_CORE.URL_API.GET_PAGING_API, params, config)
}