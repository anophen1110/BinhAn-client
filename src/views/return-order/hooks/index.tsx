import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataReturnOrder,
  IProcessRequest
} from '@src/domain/models/IReturnOrder'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useReturnOrder = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.returnOrder)

  const getReturnOrderPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getPagingApi(params))
  }
  
  const getReturnOrderDetailPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getDetailPagingApi(params))
  }

  const getReturnOrderByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getListReturnOrderApi = (param: {$status: number}) => {
    return dispatch(store.getlistApi(param))
  }

  const getAllReturnOrderApi = (id: string) => {
    return dispatch(store.getAllApi(id))
  }

  const addReturnOrderApi = (params: IFDataReturnOrder) => {
    return dispatch(store.addApi(params))
  }

  const editReturnOrderApi = (params: IFDataReturnOrder) => {
    return dispatch(store.editApi(params))
  }

  const duplicateApi = (params: IFDataReturnOrder) => {
    return dispatch(store.duplicateApi(params))
  }

  const processReturnOrderApi = (params: IProcessRequest) => {
    return dispatch(store.processApi(params))
  }

  const deleteReturnOrderApi = (id: string) => {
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
    getReturnOrderPagingApi,
    getReturnOrderDetailPagingApi,
    getReturnOrderByIdApi,
    getListReturnOrderApi,
    addReturnOrderApi,
    editReturnOrderApi,
    duplicateApi,
    processReturnOrderApi,
    getAllReturnOrderApi,
    deleteReturnOrderApi,
    exportExcelApi
  }
}
