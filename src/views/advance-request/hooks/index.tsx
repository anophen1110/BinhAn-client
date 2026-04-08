import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import { IFStatus, IFopPagingRequest, IUpdateAmountPaymentRequest, IUpdateStatusRequest } from '@src/domain/models/IModel'
import { IFPagingApi, IFAdvanceRequest, IProcessRequest } from '@src/domain/models/IAdvanceRequest'

export const useAdvanceRequest = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.advanceRequest)

  const getAdvanceRequestPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }

  const getAdvanceRequestDetailPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getDetailPagingApi(params))
  }

  const getAdvanceRequestByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getListAdvanceRequestApi = (status: IFStatus) => {
    return dispatch(store.getlistApi(status))
  }
  const exportExcelApi = (id: string) => {
    return dispatch(store.exportExcelApi(id))
  }
  const addAdvanceRequestApi = (params: IFAdvanceRequest) => {
    return dispatch(store.addApi(params))
  }

  const editAdvanceRequestApi = (params: IFAdvanceRequest) => {
    return dispatch(store.editApi(params))
  }

  const approvalAdvanceRequestApi = (params: IProcessRequest) => {
    return dispatch(store.approvalApi(params))
  }

  const updatestatusAdvanceRequestApi = (params: IUpdateStatusRequest) => {
    return dispatch(store.updatestatusApi(params))
  }

  const updateAmountPaymentAdvanceRequestApi = (params: IUpdateAmountPaymentRequest) => {
    return dispatch(store.updateAmountPaymentApi(params))
  }


  const deleteAdvanceRequestApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getAdvanceRequestPagingApi,
    getAdvanceRequestDetailPagingApi,
    getAdvanceRequestByIdApi,
    getListAdvanceRequestApi,
    addAdvanceRequestApi,
    editAdvanceRequestApi,
    exportExcelApi,
    approvalAdvanceRequestApi,
    deleteAdvanceRequestApi,
    updatestatusAdvanceRequestApi,
    updateAmountPaymentAdvanceRequestApi
  }
}
