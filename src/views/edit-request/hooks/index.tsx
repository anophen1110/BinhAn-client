import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataEditRequest,
  IFPagingApi
} from '@src/domain/models/IEditRequest'

export const useEditRequest = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.editRequest)

  const getEditRequestPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }

  const getEditRequestByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getAllEditRequestApi = () => {
    return dispatch(store.getAllApi())
  }

  const getListEditRequestApi = () => {
    return dispatch(store.getlistApi())
  }

  const addEditRequestApi = (params: IFDataEditRequest) => {
    return dispatch(store.addApi(params))
  }

  const editEditRequestApi = (params: IFDataEditRequest) => {
    return dispatch(store.editApi(params))
  }

  const deleteEditRequestApi = (id: string) => {
    return dispatch(store.deleteApi(id))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getEditRequestPagingApi,
    getEditRequestByIdApi,
    getListEditRequestApi,
    addEditRequestApi,
    editEditRequestApi,
    getAllEditRequestApi,
    deleteEditRequestApi
  }
}
