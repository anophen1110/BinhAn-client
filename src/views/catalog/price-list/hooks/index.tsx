import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as PriceListStore from '../store'

import {
  IFDataPriceList,
  IFListboxPriceListApi,
  IFPagingApi
} from '@src/domain/models/IPriceList'

export const usePriceList = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.priceList)

  const getPriceListPagingApi = (params: IFPagingApi) => {
    return dispatch(PriceListStore.getPagingApi(params))
  }

  const getPriceListByIdApi = (id: string) => {
    return dispatch(PriceListStore.getByIdApi(id))
  }

  const getPriceListDetailByItemIdApi = (id: string) => {
    return dispatch(PriceListStore.getDetailByItemIdApi(id))
  }

  const getListPriceListApi = (params: IFListboxPriceListApi) => {
    return dispatch(PriceListStore.getlistApi(params))
  }

  const getCurrencyOptionApi = () => {
    return dispatch(PriceListStore.getCurrencyOption({}))
  }

  const getVendorOptionApi = () => {
    return dispatch(PriceListStore.getVendorOption())
  }

  const addPriceListApi = (params: IFDataPriceList) => {
    return dispatch(PriceListStore.addApi(params))
  }

  const editPriceListApi = (params: IFDataPriceList) => {
    return dispatch(PriceListStore.editApi(params))
  }

  const deletePriceListApi = (id: string) => {
    return dispatch(PriceListStore.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getPriceListPagingApi,
    getPriceListByIdApi,
    getListPriceListApi,
    addPriceListApi,
    editPriceListApi,
    deletePriceListApi,
    getCurrencyOptionApi,
    getVendorOptionApi,
    getPriceListDetailByItemIdApi
  }
}
