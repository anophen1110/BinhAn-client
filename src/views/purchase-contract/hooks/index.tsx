import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataPurchaseContract,
  IProcessRequest
} from '@src/domain/models/IPurchaseContract'
import { IFPagingApiParams } from '@src/domain/models/IPaging'
import { IFDataMedia, IFMediaApi, IFPagingMediaApi } from '@src/domain/models/IMedia'
import { IPurchaseContractDetailImportExcel } from '@src/domain/models/IPurchaseContractDetail'
import { IGetItemRq } from '@src/domain/models/IPurchaseOrder'

export const usePurchaseContract = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    mediaInit
  } = useAppSelector((state: RootState) => state.purchaseContract)

  const getPurchaseContractPagingApi = (params: IFPagingApiParams) => {
    return dispatch(store.getPagingApi(params))
  }

  const getPurchaseContractByIdApi = (id: IGetItemRq) => {
    return dispatch(store.getByIdApi(id))
  }

  const getPOByContractDetailIdApi = (id: string) => {
    return dispatch(store.getPOByContractDetailIdApi(id))
  }

  const getListPurchaseContractApi = (status: number | null) => {
    return dispatch(store.getlistApi(status))
  }

  const getAllPurchaseContractApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const addPurchaseContractApi = (params: IFDataPurchaseContract) => {
    return dispatch(store.addApi(params))
  }

  const editPurchaseContractApi = (params: IFDataPurchaseContract) => {
    return dispatch(store.editApi(params))
  }

  const editAPartPurchaseContractApi = (params: IFDataPurchaseContract) => {
    return dispatch(store.editAPartApi(params))
  }

  const liquidationContractApi = (params: any) => {
    return dispatch(store.liquidationApi(params))
  }
  const processPurchaseContractApi = (params: IProcessRequest) => {
    return dispatch(store.processApi(params))
  }
  const deletePurchaseContractApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }
  const validateExcelApi = (params: IPurchaseContractDetailImportExcel) => {
    return dispatch(store.validateExcelApi(params))
  }
  
  const getPagingPurchaseContractMediaApi = (params: IFPagingMediaApi) => { return dispatch(store.getPagingProductMediaApi(params)) }
  const addPurchaseContractMediaApi = (params: IFMediaApi) => { return dispatch(store.addPurchaseContractMediaApi(params)) }
  const editPurchaseContractMediaApi = (params: IFDataMedia) => { return dispatch(store.editPurchaseContractMediaApi(params)) }
  const deletePurchaseContractMediaApi = (id: string) => { return dispatch(store.deletePurchaseContractMediaApi(id)) }

  return {
    successfully,
    checkInit,
    mediaInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPurchaseContractPagingApi,
    getPOByContractDetailIdApi,
    processPurchaseContractApi,
    getPurchaseContractByIdApi,
    getListPurchaseContractApi,
    addPurchaseContractApi,
    editPurchaseContractApi,
    editAPartPurchaseContractApi,
    getAllPurchaseContractApi,
    deletePurchaseContractApi,
    getPagingPurchaseContractMediaApi,
    deletePurchaseContractMediaApi,
    editPurchaseContractMediaApi,
    liquidationContractApi,
    addPurchaseContractMediaApi,
    validateExcelApi
  }
}
