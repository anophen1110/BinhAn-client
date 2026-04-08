import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataRequestPurchase, IFPurchaseApi
} from '@src/domain/models/IRequestPurchase'

export const useSO = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.so)

  const editRequestPurchaseApi = (params: IFDataRequestPurchase) => {
    return dispatch(store.editRequestPurchaseApi(params))
  }
  const processRequestPurchaseApi = (params: IFDataRequestPurchase) => {
    return dispatch(store.processRequestPurchaseApi(params))
  }
  const approvalRequestPurchaseApi = (params: IFDataRequestPurchase) => {
    return dispatch(store.approvalRequestPurchaseApi(params))
  }

  const deleteRequestPurchaseApi = (id: string) => {
    return dispatch(store.deleteRequestPurchaseApi(id))
  }

  const puchaseRequestPurchaseApi = (params: IFPurchaseApi) => {
    return dispatch(store.puchaseRequestPurchaseApi(params))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    editRequestPurchaseApi,
    processRequestPurchaseApi,
    deleteRequestPurchaseApi,
    approvalRequestPurchaseApi,
    puchaseRequestPurchaseApi
  }
}
