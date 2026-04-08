import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as bankStore from '../store'

import {
  IFOptionExchangeRateApi,
  IFDataExchangeRate,
  IFExchangeRateToApi
} from '@src/domain/models/IExchangeRate'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useExchangeRate = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.exchangeRate)

  const getExchangeRatePagingApi = (params: IFopPagingRequest) => {
    return dispatch(bankStore.getPagingApi(params))
  }

  // const getExchangeRateByIdApi = (id: string) => {
  //   return dispatch(bankStore.getByIdApi(id))
  // }

  const getListExchangeRateApi = (params: IFOptionExchangeRateApi) => {
    return dispatch(bankStore.getlistApi(params))
  }

  const getListExchangeRateToApi = (params: IFExchangeRateToApi) => {
    return dispatch(bankStore.getlistToApi(params))
  }
  const addExchangeRateApi = (params: IFDataExchangeRate) => {
    return dispatch(bankStore.addApi(params))
  }

  const editExchangeRateApi = (params: IFDataExchangeRate) => {
    return dispatch(bankStore.editApi(params))
  }

  const deleteExchangeRateApi = (id: string) => {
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
    getExchangeRatePagingApi,
    getListExchangeRateToApi,
    // getExchangeRateByIdApi,
    getListExchangeRateApi,
    addExchangeRateApi,
    editExchangeRateApi,
    deleteExchangeRateApi
  }
}
