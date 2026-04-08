import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store'

import { IRequestInspection } from '@src/domain/models/IRequestInspection'

export const useRequestInspection = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.requestInspection)

  const addRequestInspectionApi = (params: IRequestInspection) => {
    return dispatch(store.addApi(params))
  }

  const editRequestInspectionApi = (params: IRequestInspection) => {
    return dispatch(store.editApi(params))
  }

  const deleteRequestInspectionApi = (id: string) => {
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
    addRequestInspectionApi,
    editRequestInspectionApi,
    deleteRequestInspectionApi
  }
}
