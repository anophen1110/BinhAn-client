import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as countryStore from '../store'

import {
  IFListBoxCountryApi,
  IFDataCountry
} from '@src/domain/models/ICountry'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useCountry = () => {
  const dispatch:any = useAppDispatch()
  const {
    checkInit
  } = useAppSelector((state: RootState) => state.countries)

  const getCountryPagingApi = (params: IFopPagingRequest) => {
    return dispatch(countryStore.getPagingApi(params))
  }

  const getCountryByIdApi = (params: string) => {
    return dispatch(countryStore.getByIdApi(params))
  }

  const getListCountryApi = (params: IFListBoxCountryApi) => {
    return dispatch(countryStore.getListBoxApi(params))
  }

  const addCountryApi = (params: IFDataCountry) => {
    return dispatch(countryStore.addApi(params))
  }

  const editCountryApi = (params: IFDataCountry) => {
    return dispatch(countryStore.editApi(params))
  }

  const sortCountryApi = (params: IFDataSort) => {
    return dispatch(countryStore.sortApi(params))
  }

  const deleteCountryApi = (id: string) => {
    return dispatch(countryStore.deleteApi(id))
  }


  return {
    checkInit,
    sortCountryApi,
    getCountryByIdApi,
    getCountryPagingApi,
    getListCountryApi,
    addCountryApi,
    editCountryApi,
    deleteCountryApi
  }
}
