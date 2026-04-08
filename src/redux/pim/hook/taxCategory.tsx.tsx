import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as store from '../store/taxCategory'

import { ITaxCategoryGetOptionRequest } from '@src/domain/models/ITaxCategory'

export const useTaxCategory = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.taxCategory)

  const getOptionApi = (params: ITaxCategoryGetOptionRequest) => {
    return dispatch(store.getOptionApi(params))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getOptionApi
  }
}
