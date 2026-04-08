import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/product'

import {
  IFInventoryProductApi,
  IFInventoryWarehouseProductApi,
  IFPagingProductApi
} from '@src/domain/models/IProduct'

export const useProduct = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.product)

  const getProductPagingApi = (params: IFPagingProductApi) => {
    return dispatch(store.getPagingApi(params))
  }
  const getProductByIdApi = (params: string) => {
    return dispatch(store.getProductByIdApi(params))
  }
  const getProductInventoryApi = (params: IFInventoryWarehouseProductApi) => {
    return dispatch(store.getProductInventoryApi(params))
  }
  const getProductPagingCompareApi = (params: IFPagingProductApi) => {
    return dispatch(store.getPagingCompareApi(params))
  }
  const getInventoryByListIdApi = (params: IFInventoryProductApi) => { return dispatch(store.getInventoryByListIdApi(params)) }
  const getInventoryDetailByListIdApi = (params: IFInventoryProductApi) => { return dispatch(store.getInventoryDetailByListIdApi(params)) }
  const getInventoryByIdApi = (id: string) => { return dispatch(store.getInventoryByIdApi(id)) }
  const getInventoryByWarehouseApi = (params: string) => {
    return dispatch(store.getInventoryByWarehouseApi(params))
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getProductPagingApi,
    getProductPagingCompareApi,
    getProductByIdApi,
    getProductInventoryApi,
    getInventoryByIdApi,
    getInventoryDetailByListIdApi,
    getInventoryByListIdApi,
    getInventoryByWarehouseApi
  }
}
