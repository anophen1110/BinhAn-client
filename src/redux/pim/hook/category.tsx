import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as categoryStore from '../store/category'

import {
  IFListboxCategoryApi
} from '@src/domain/models/ICategory'

export const useCategory = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.category)

  const getOptionCategoryApi = (params: IFListboxCategoryApi) => {
    return dispatch(categoryStore.getOptionApi(params))
  }


  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getOptionCategoryApi
  }
}
