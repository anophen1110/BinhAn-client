import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/taxdeclarationobject'
import { IFopPagingRequest } from '@src/domain/models/IModel'


export const useTaxdeclarationobject = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.taxdeclarationobject)

  const getTaxdeclarationobjectPagingApi = (params: IFopPagingRequest) => {
    return dispatch(store.getPagingApi(params))
  }

  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getTaxdeclarationobjectPagingApi
  }
}
