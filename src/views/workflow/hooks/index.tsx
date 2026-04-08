import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import { IWorkflowProcess, IGetWorkflowProcess, IApproveWorkflowProcess } from '@src/views/workflow/domain/models/IWorkflow'

export const useWorkflow = () => {
  const dispatch = useAppDispatch()
  const {
    checkInitProcess,
    checkInitComment,
    dataWorkflow
  } = useAppSelector((state: RootState) => state.workflow)

  const getWorkflowPagingApi = (params: any) => {
    return dispatch(store.getWorkflowPagingApi(params))
  }

  const initProcessApi = (params: IWorkflowProcess) => {
    return dispatch(store.initProcessApi(params))
  }

  const getProcessApi = (params: IGetWorkflowProcess) => {
    return dispatch(store.getProcessApi(params))
  }

  const deleteProcessApi = (id: string) => {
    return dispatch(store.deleteProcessApi(id))
  }

  const approveProcessApi = (params: IWorkflowProcess) => {
    return dispatch(store.approveProcessApi(params))
  }

  const approveMultiProcessApi = (params: IApproveWorkflowProcess) => {
    return dispatch(store.approveMultiProcessApi(params))
  }

  const getCommentPagingApi = (params: any) => {
    return dispatch(store.getCommentPagingApi(params))
  }

  const deleteCommentApi = (id: string) => {
    return dispatch(store.deleteCommentApi(id))
  }

  const addCommentApi = (params: any) => {
    return dispatch(store.addCommentApi(params))
  }

  const editCommentApi = (params: any) => {
    return dispatch(store.editCommentApi(params))
  }

  const getUserCorePagingApi = (params: any) => {
    return dispatch(store.getUserCorePagingApi(params))
  }

  return {
    checkInitProcess,
    checkInitComment,
    dataWorkflow,
    getWorkflowPagingApi,
    initProcessApi,
    getProcessApi,
    deleteProcessApi,
    approveProcessApi,
    approveMultiProcessApi,
    getCommentPagingApi,
    deleteCommentApi,
    addCommentApi,
    editCommentApi,
    getUserCorePagingApi
  }
}
