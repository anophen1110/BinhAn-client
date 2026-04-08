import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import {
  IFDataKeyword,
  IFPagingApi
} from '@src/domain/models/IKeyword'

export const useKeyword = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.keyword)

  const getKeywordPagingApi = (params: IFPagingApi) => {
    return dispatch(store.getPagingApi(params))
  }

  const getKeywordByIdApi = (id: string) => {
    return dispatch(store.getByIdApi(id))
  }

  const getListKeywordApi = () => {
    return dispatch(store.getlistApi())
  }

  const addKeywordApi = (params: IFDataKeyword) => {
    return dispatch(store.addApi(params))
  }

  const editKeywordApi = (params: IFDataKeyword) => {
    return dispatch(store.editApi(params))
  }

  const deleteKeywordApi = (id: string) => {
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
    getKeywordPagingApi,
    getKeywordByIdApi,
    getListKeywordApi,
    addKeywordApi,
    editKeywordApi,
    deleteKeywordApi
  }
}
