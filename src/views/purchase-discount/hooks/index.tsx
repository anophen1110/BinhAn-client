import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataPurchaseDiscount,
  IProcessRequest
} from '@src/domain/models/IPurchaseDiscount'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const usePurchaseDiscount = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.purchaseDiscount)

  const getPurchaseDiscountPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getPagingApi(params))
  }

  const getPurchaseDiscountDetailPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getDetailPagingApi(params))
  }

  const getPurchaseDiscountByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getAllPurchaseDiscountApi = (id: string) => {
    return dispatch(store.getAllApi(id))
  }

  const addPurchaseDiscountApi = (params: IFDataPurchaseDiscount) => {
    return dispatch(store.addApi(params))
  }

  const editPurchaseDiscountApi = (params: IFDataPurchaseDiscount) => {
    return dispatch(store.editApi(params))
  }

  const duplicateApi = (params: IFDataPurchaseDiscount) => {
    return dispatch(store.duplicateApi(params))
  }

  const processPurchaseDiscountApi = (params: IProcessRequest) => {
    return dispatch(store.processApi(params))
  }

  const deletePurchaseDiscountApi = (id: string) => {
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
    getPurchaseDiscountPagingApi,
    getPurchaseDiscountDetailPagingApi,
    getPurchaseDiscountByIdApi,
    addPurchaseDiscountApi,
    editPurchaseDiscountApi,
    duplicateApi,
    processPurchaseDiscountApi,
    getAllPurchaseDiscountApi,
    deletePurchaseDiscountApi,
    exportExcelApi
  }
}
