import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as wardStore from '../store'

import {
  IFDataWard,
  IFListBoxWardApi
} from '@src/domain/models/IWard'
import { IFDataSort } from '@src/domain/models/ISort'
import { IFopPagingRequest } from '@src/domain/models/IModel'

export const useWard = () => {
  const dispatch = useAppDispatch()
  const {
    checkInit
  } = useAppSelector((state: RootState) => state.ward)

  const getWardPagingApi = (params: IFopPagingRequest) => {
    return dispatch(wardStore.getPagingApi(params))
  }

  const getWardByIdApi = (params: string) => {
    return dispatch(wardStore.getByIdApi(params))
  }

  const getListWardApi = (params: IFListBoxWardApi) => {
    return dispatch(wardStore.getListBoxApi(params))
  }

  const addWardApi = (params: IFDataWard) => {
    return dispatch(wardStore.addApi(params))
  }

  const editWardApi = (params: IFDataWard) => {
    return dispatch(wardStore.editApi(params))
  }

  const sortWardApi = (params: IFDataSort) => {
    return dispatch(wardStore.sortApi(params))
  }

  const deleteWardApi = (id: string) => {
    return dispatch(wardStore.deleteApi(id))
  }


  return {
    checkInit,
    getWardPagingApi,
    getListWardApi,
    addWardApi,
    getWardByIdApi,
    editWardApi,
    sortWardApi,
    deleteWardApi
  }
}
