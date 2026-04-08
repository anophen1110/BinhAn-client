import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as stateProvinceStore from '../store'

import {
  IFListBoxStateProvinceApi,
  IFDataStateProvince
} from '@src/domain/models/IStateProvince'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useStateProvince = () => {
  const dispatch = useAppDispatch()
  const {
    checkInit
  } = useAppSelector((state: RootState) => state.stateProvinces)

  const getStateProvincePagingApi = (params: IFopPagingRequest) => {
    return dispatch(stateProvinceStore.getPagingApi(params))
  }
  const getListStateProvinceApi = (params: IFListBoxStateProvinceApi) => {
    return dispatch(stateProvinceStore.getListBoxApi(params))
  }

  const addStateProvinceApi = (params: IFDataStateProvince) => {
    return dispatch(stateProvinceStore.addApi(params))
  }
  const getStateProvinceByIdApi = (params: string) => {
    return dispatch(stateProvinceStore.getByIdApi(params))
  }

  const editStateProvinceApi = (params: IFDataStateProvince) => {
    return dispatch(stateProvinceStore.editApi(params))
  }

  const sortStateProvinceApi = (params: IFDataSort) => {
    return dispatch(stateProvinceStore.sortApi(params))
  }

  const deleteStateProvinceApi = (id: string) => {
    return dispatch(stateProvinceStore.deleteApi(id))
  }


  return {
    checkInit,
    getStateProvincePagingApi,
    getStateProvinceByIdApi,
    getListStateProvinceApi,
    addStateProvinceApi,
    sortStateProvinceApi,
    editStateProvinceApi,
    deleteStateProvinceApi
  }
}
