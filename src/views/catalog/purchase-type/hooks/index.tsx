import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as purchaseTypeStore from '../store'

import {
  IFListboxPurchaseTypeApi,
  IFDataPurchaseType,
  PurchaseTypeSort
} from '@src/domain/models/IPurchaseType'
import { IFPagingCategoryApi } from '@src/domain/models/ICategory'

export const usePurchaseType = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.purchaseType)

  const getPurchaseTypePagingApi = (params: IFPagingCategoryApi) => {
    return dispatch(purchaseTypeStore.getPagingApi(params))
  }

  // const getPurchaseTypeByIdApi = (id: string) => {
  //   return dispatch(purchaseTypeStore.getByIdApi(id))
  // }

  const getListPurchaseTypeApi = (params: IFListboxPurchaseTypeApi) => {
    return dispatch(purchaseTypeStore.getListBoxApi(params))
  }

  const addPurchaseTypeApi = (params: IFDataPurchaseType) => {
    return dispatch(purchaseTypeStore.addApi(params))
  }

  const editPurchaseTypeApi = (params: IFDataPurchaseType) => {
    return dispatch(purchaseTypeStore.editApi(params))
  }

  const deletePurchaseTypeApi = (id: string) => {
    return dispatch(purchaseTypeStore.deleteApi(id))
  }
  const updateDataSortApi = (params: PurchaseTypeSort) => {
    return dispatch(purchaseTypeStore.update_sort(params))
  }
  const getAllApi = () => {
    return dispatch(purchaseTypeStore.get_all())
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPurchaseTypePagingApi,
    getAllApi,
    getListPurchaseTypeApi,
    addPurchaseTypeApi,
    editPurchaseTypeApi,
    deletePurchaseTypeApi,
    updateDataSortApi
  }
}
