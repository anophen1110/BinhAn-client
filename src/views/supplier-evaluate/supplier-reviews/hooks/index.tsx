import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'


export const useSupplierReviews = () => {
  const dispatch = useAppDispatch()
  const {
    checkInit
  } = useAppSelector((state: RootState) => state.supplierReviews)

  const getPagingApi = (params: any) => {
    return dispatch(store.getPagingApi(params))
  }
  
  const addApi = (params: any) => {
    return dispatch(store.addApi(params))
  }
  const editApi = (params: any) => {
    return dispatch(store.editApi(params))
  }
  
  const deleteDataApi = (params: any) => {
    return dispatch(store.deleteDataApi(params))
  }
  const getApi = (params: any) => {
    return dispatch(store.getApi(params))
  }
  const exportDataApi = (params: any) => {
    return dispatch(store.export_download(params))
  }
  return {
    checkInit,
    getApi,
    getPagingApi,
    addApi,
    editApi,
    deleteDataApi,
    exportDataApi
  }
}
