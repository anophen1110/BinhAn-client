import {
  RootState,
  useAppDispatch,
  useAppSelector
} from '@store/configureStore'

import * as groupCategoryStore from '../store/groupCategory'

import {
  IFListboxGroupCategoryApi
} from '@src/domain/models/IGroupCategory'

export const useGroupCategory = () => {
  const dispatch = useAppDispatch()
  const {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected
  } = useAppSelector((state: RootState) => state.groupCategory)

  const getListGroupCategoryApi = (params: IFListboxGroupCategoryApi) => {
    return dispatch(groupCategoryStore.getListBoxApi(params))
  }
  return {
    successfully,
    checkInit,
    items,
    total,
    pageIndex,
    pageSize,
    selected,
    getListGroupCategoryApi
  }
}
