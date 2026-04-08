import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataIncoterm,
  IFPagingApi
} from '@src/domain/models/IIncoterm'

export const useIncoterm = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.incoterm)

  const getIncotermPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }

  const getIncotermByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getListIncotermApi = (id: string) => {
    return dispatch(store.getlistApi(id))
  }

  const addIncotermApi = (params: IFDataIncoterm) => {
    return dispatch(store.addApi(params))
  }

  const editIncotermApi = (params: IFDataIncoterm) => {
    return dispatch(store.editApi(params))
  }

  const deleteIncotermApi = (id: string) => {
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
    getIncotermPagingApi,
    getIncotermByIdApi,
    getListIncotermApi,
    addIncotermApi,
    editIncotermApi,
    deleteIncotermApi
  }
}
