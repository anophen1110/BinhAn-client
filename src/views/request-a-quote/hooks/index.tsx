import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import { IFCbxApi, IFDataRequestQuote, IFDataRequestQuoteUpdateDetail, IFPagingApi, IFPagingDetailApi, IFUpdateStatus } from '@src/domain/models/IRequestAQuote'

export const useRequestQuote = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.requestQuote)

  const getRequestQuotePagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }
  const getlistRequestQuoteApi = (params: IFCbxApi) => {
    return dispatch(store.getlistApi(params))
  }
  const getByIdApi = (params: string) => {
    return dispatch(store.getByIdApi(params))
  }
  const addRequestQuoteApi = (params: IFDataRequestQuote) => {
    return dispatch(store.addApi(params))
  }
  const editRequestQuoteApi = (params: IFDataRequestQuote) => {
    return dispatch(store.editApi(params))
  }
  const deleteRequestQuoteApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }
  const updateStatusApi = (params: IFUpdateStatus) => {
    return dispatch(store.updateStatusApi(params))
  }
  const getPagingDetailApi = (params: IFPagingDetailApi) => {
    return dispatch(store.getPagingDetailApi(params))
  }
  const editDetailApi = (params: IFDataRequestQuoteUpdateDetail) => {
    return dispatch(store.editDetailApi(params))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getRequestQuotePagingApi,
    getlistRequestQuoteApi,
    getByIdApi,
    addRequestQuoteApi,
    editRequestQuoteApi,
    deleteRequestQuoteApi,
    updateStatusApi,
    getPagingDetailApi,
    editDetailApi
  }
}
