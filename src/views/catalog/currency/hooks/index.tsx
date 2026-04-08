import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as bankStore from '../store'

import {
  IFOptionCurrencyApi,
  IFDataCurrency
} from '@src/domain/models/ICurrency'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useCurrency = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.currency)

  const getCurrencyPagingApi = (params: IFopPagingRequest) => {
    return dispatch(bankStore.getPagingApi(params))
  }

  // const getCurrencyByIdApi = (id: string) => {
  //   return dispatch(bankStore.getByIdApi(id))
  // }

  const getListCurrencyApi = (params: IFOptionCurrencyApi) => {
    return dispatch(bankStore.getlistApi(params))
  }

  const addCurrencyApi = (params: IFDataCurrency) => {
    return dispatch(bankStore.addApi(params))
  }

  const editCurrencyApi = (params: IFDataCurrency) => {
    return dispatch(bankStore.editApi(params))
  }

  const deleteCurrencyApi = (id: string) => {
    return dispatch(bankStore.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getCurrencyPagingApi,
    // getCurrencyByIdApi,
    getListCurrencyApi,
    addCurrencyApi,
    editCurrencyApi,
    deleteCurrencyApi
  }
}
