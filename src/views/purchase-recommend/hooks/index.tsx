import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as PurchaserecommendStore from '../store'
import { IFDataPurchaserecommend } from '@src/domain/models/IPurchaseRecommends'


export const usePurchaserecommend = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.purchaserecommend)


  const getPurchaserecommendByIdApi = (id: string) => {
    return dispatch(PurchaserecommendStore.getByIdApi(id))
  }

  const addPurchaserecommendApi = (params: IFDataPurchaserecommend) => {
    return dispatch(PurchaserecommendStore.addApi(params))
  }

  const editPurchaserecommendApi = (params: IFDataPurchaserecommend) => {
    return dispatch(PurchaserecommendStore.editApi(params))
  }

  const deletePurchaserecommendApi = (id: string) => {
    return dispatch(PurchaserecommendStore.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPurchaserecommendByIdApi,
    addPurchaserecommendApi,
    editPurchaserecommendApi,
    deletePurchaserecommendApi
  }
}
