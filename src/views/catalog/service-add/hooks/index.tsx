import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as serviceAddStore from '../store'

import {
  IFListboxServiceAddApi,
  IFDataServiceAdd
} from '@src/domain/models/IServiceAdd'
import { IFPagingCategoryApi } from '@src/domain/models/ICategory'
import { IFSort } from '@src/domain/interfaces/ISort'

export const useServiceAdd = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.serviceAdd)

  const getServiceAddPagingApi = (params: IFPagingCategoryApi) => {
    return dispatch(serviceAddStore.getPagingApi(params))
  }

  const getListServiceAddApi = (params: IFListboxServiceAddApi) => {
    return dispatch(serviceAddStore.getListBoxApi(params))
  }

  const addServiceAddApi = (params: IFDataServiceAdd) => {
    return dispatch(serviceAddStore.addApi(params))
  }

  const editServiceAddApi = (params: IFDataServiceAdd) => {
    return dispatch(serviceAddStore.editApi(params))
  }
  
  const sortServiceAddApi = (params: IFSort) => {
    return dispatch(serviceAddStore.sortApi(params))
  }

  const deleteServiceAddApi = (id: string) => {
    return dispatch(serviceAddStore.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getServiceAddPagingApi,
    getListServiceAddApi,
    addServiceAddApi,
    editServiceAddApi,
    sortServiceAddApi,
    deleteServiceAddApi
  }
}
