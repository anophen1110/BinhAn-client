import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import { IFDataPaymentRequest, IProcessRequest, IFPagingApi } from '@src/domain/models/IPaymentRequest'
import { IIdRequest } from '@src/domain/models/IModel'


export const usePaymentRequest = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.paymentRequest)

  const getPaymentRequestPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }

  const getPaymentRequestDetailPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getDetailPagingApi(params))
  }

  const getPaymentRequestByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getListPaymentRequestApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const getAllPaymentRequestApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const addPaymentRequestApi = (params: IFDataPaymentRequest) => {
    return dispatch(store.addApi(params))
  }

  const editPaymentRequestApi = (params: IFDataPaymentRequest) => {
    return dispatch(store.editApi(params))
  }

  const confirmPaymentApi = (params: IIdRequest) => {
    return dispatch(store.confirmPaymentApi(params))
  }
  const processPaymentRequestApi = (params: IProcessRequest) => {
    return dispatch(store.processApi(params))
  }

  const deletePaymentRequestApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }
  const exportExcelApi = (id: string) => {
    return dispatch(store.exportExcelApi(id))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPaymentRequestPagingApi,
    getPaymentRequestDetailPagingApi,
    getPaymentRequestByIdApi,
    getListPaymentRequestApi,
    addPaymentRequestApi,
    editPaymentRequestApi,
    exportExcelApi,
    processPaymentRequestApi,
    getAllPaymentRequestApi,
    confirmPaymentApi,
    deletePaymentRequestApi
  }
}
