import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'


export const useTargetSetupSet = () => {
  const dispatch = useAppDispatch()
  const {
    checkInit
  } = useAppSelector((state: RootState) => state.targetSetup)

  const getPagingApi = (params: any) => {
    return dispatch(store.getPagingApi(params))
  }
  
  const addApi = (params: any) => {
    return dispatch(store.addApi(params))
  }
  const editApi = (params: any) => {
    return dispatch(store.editApi(params))
  }
  const getListBoxApi = () => {
    return dispatch(store.getListBoxApi())
  }
  const getByIdApi = (params: any) => {
    return dispatch(store.getByIdApi(params))
  }
  const getByParentIdApi = (params: any) => {
    return dispatch(store.getByParentIdApi(params))
  }
  const sortApi = (params: any) => {
    return dispatch(store.sortApi(params))
  }
  const deleteDataApi = (params: any) => {
    return dispatch(store.deleteDataApi(params))
  }
  const getAllApi = () => {
    return dispatch(store.getAllApi())
  }
  
  return {
    checkInit,
    getPagingApi,
    addApi,
    getListBoxApi,
    getByIdApi,
    editApi,
    getByParentIdApi,
    sortApi,
    deleteDataApi,
    getAllApi
  }
}
