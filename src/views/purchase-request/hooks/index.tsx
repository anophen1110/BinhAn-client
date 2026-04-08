import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataPurchaseRequest, IFUpdateCancelRequest, IProcessRequest
} from '@src/domain/models/IPurchaseRequest'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { IPurchaseRequestDetailImportExcel } from '@src/domain/models/IPurchaseRequestDetail'

export const usePurchaseRequest = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.purchaseRequest)

  const getPurchaseRequestPagingApi = (params: IFPagingApiParams) => {
    return dispatch(store.getPagingApi(params))
  }

  const postPurchaseRequestDetailPagingApi = (params: IFPagingApiParams) => {
    return dispatch(store.postPagingDetailApi(params))
  }

  const getPurchaseRequestByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getListPurchaseRequestApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const getAllPurchaseRequestApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const addPurchaseRequestApi = (params: IFDataPurchaseRequest) => {
    return dispatch(store.addApi(params))
  }

  const exportExcelApi = (params: string) => {
    return dispatch(store.exportExcelApi(params))
  }
  const validateExcelApi = (params: IPurchaseRequestDetailImportExcel) => {
    return dispatch(store.validateExcelApi(params))
  }
  const duplicateApi = (params: IFDataPurchaseRequest) => {
    return dispatch(store.duplicateApi(params))
  }

  const editPurchaseRequestApi = (params: IFDataPurchaseRequest) => {
    return dispatch(store.editApi(params))
  }
  const processPurchaseRequestApi = (params: IProcessRequest) => {
    return dispatch(store.processApi(params))
  }
  const cancelPurchaseRequestApi = (params: IFUpdateCancelRequest) => {
    return dispatch(store.cancelApi(params))
  }
  const approvalPurchaseRequestApi = (params: IFDataPurchaseRequest) => {
    return dispatch(store.approvalApi(params))
  }
  const deletePurchaseRequestApi = (id: string) => {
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
    exportExcelApi,
    validateExcelApi,
    getPurchaseRequestPagingApi,
    postPurchaseRequestDetailPagingApi,
    getPurchaseRequestByIdApi,
    getListPurchaseRequestApi,
    addPurchaseRequestApi,
    editPurchaseRequestApi,
    processPurchaseRequestApi,
    getAllPurchaseRequestApi,
    deletePurchaseRequestApi,
    duplicateApi,
    approvalPurchaseRequestApi,
    cancelPurchaseRequestApi
  }
}
