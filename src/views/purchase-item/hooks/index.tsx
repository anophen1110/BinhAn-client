import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataPurchaseItem,
  IFEditMultiPRD
} from '@src/domain/models/IPurchaseRequestDetail'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const usePurchaseRequestDetail = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.purchaseRequestDetail)

  const getPurchaseRequestDetailPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getPagingApi(params))
  }

  const getPurchaseOrderReferenceApi = (params: string) => {
    return dispatch(store.getPurchaseOrderReferenceApi(params))
  }

  const editMultiApi = (params: IFEditMultiPRD) => {
    return dispatch(store.editMultiApi(params))
  }
  const approvalPurchaseRequestDetailApi = (params: IFDataPurchaseItem) => {
    return dispatch(store.approvalApi(params))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPurchaseRequestDetailPagingApi,
    getPurchaseOrderReferenceApi,
    editMultiApi,
    approvalPurchaseRequestDetailApi
  }
}
